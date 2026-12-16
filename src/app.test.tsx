// @vitest-environment jsdom
import { afterEach, describe, it, expect, vi } from 'vitest';
import { cleanup, render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import App from './app';
import api from './config/api';
import authApi from './config/auth_api';
import useAuthStore from './store/auth_store';
import type AdminRole from './types/admin_role';

function open(path: string, role: AdminRole | null = 'owner') {
  useAuthStore.getState().setMe(role ? { id: 'account', email: 'user@example.test', role } : null);
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );
}
afterEach(() => {
  cleanup();
  api.defaults.baseURL = '/api/v1/platform';
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});
describe('Platform access', () => {
  it.each([
    ['support', '/team'],
    ['analyst', '/activity'],
    ['analyst', '/team'],
    ['support', '/activity'],
  ] as const)('denies %s at %s without a request', (role, path) => {
    const read = vi.spyOn(api, 'get');
    open(path, role);
    expect(screen.getByText('Owner access required')).toBeTruthy();
    expect(screen.queryByText('Platform team')).toBeNull();
    expect(screen.queryByText('Access activity')).toBeNull();
    expect(read).not.toHaveBeenCalled();
  });
  it('requires platform authorization after password sign-in', async () => {
    const login = vi.spyOn(authApi, 'post').mockResolvedValue({ data: {} });
    vi.spyOn(api, 'get').mockRejectedValue(new Error('Platform access denied'));
    open('/', null);
    fireEvent.change(await screen.findByLabelText(/Work email/), { target: { value: 'employee@example.test' } });
    fireEvent.change(screen.getByLabelText(/^Password/), { target: { value: 'fixture' } });
    fireEvent.click(screen.getByText('Sign in'));
    expect((await screen.findByRole('alert')).textContent).toContain('Platform access denied');
    expect(login).toHaveBeenCalledWith('/sign-in/email', { email: 'employee@example.test', password: 'fixture' });
    expect(screen.queryByRole('navigation')).toBeNull();
  });
  it.each([401, 403])('removes platform data after HTTP %i', async (status) => {
    api.defaults.baseURL = 'http://localhost/api/v1/platform';
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => Response.json({ message: 'Denied' }, { status })),
    );
    open('/system');
    await screen.findByText('Sign in');
    expect(screen.queryByRole('navigation')).toBeNull();
  });
});
describe('Platform data', () => {
  it('replaces loading with retry, then a real empty result', async () => {
    let fail!: (error: Error) => void;
    vi.spyOn(api, 'get')
      .mockImplementationOnce(
        () =>
          new Promise((_, reject) => {
            fail = reject;
          }),
      )
      .mockResolvedValueOnce({ data: [] });
    open('/activity');
    expect(await screen.findByRole('status')).toBeTruthy();
    await waitFor(() => expect(fail).toBeDefined());
    fail(new Error('Offline'));
    await screen.findByText('Offline');
    expect(screen.queryByRole('status')).toBeNull();
    fireEvent.click(screen.getByText('Try again'));
    await screen.findByText('No recorded changes.');
  });
  it('saves the returned team member without fetching the list again', async () => {
    const get = vi.spyOn(api, 'get').mockResolvedValue({ data: [] });
    const change = { email: 'new@example.test', role: 'support', enabled: true };
    const put = vi.spyOn(api, 'put').mockResolvedValue({ data: { ...change, userId: 'staff' } });
    open('/team');
    fireEvent.change(await screen.findByLabelText(/Verified Restora email/), {
      target: { value: 'New@example.test' },
    });
    fireEvent.click(screen.getByText('Grant access'));
    await screen.findByText('Revoke');
    expect(put).toHaveBeenCalledWith('/team', change);
    expect(get).toHaveBeenCalledTimes(1);
  });
  it('debounces search and resets the directory page', async () => {
    const get = vi.spyOn(api, 'get').mockResolvedValue({ data: { rows: [], count: 32, pageSize: 30, page: 1 } });
    open('/restaurants');
    fireEvent.click(await screen.findByText('Next'));
    await waitFor(() => expect(get).toHaveBeenCalledTimes(2));
    const search = screen.getByRole('searchbox');
    fireEvent.change(search, { target: { value: 'ca' } });
    fireEvent.change(search, { target: { value: 'cafe' } });
    await waitFor(() => expect(get).toHaveBeenCalledTimes(3));
    expect(get).toHaveBeenLastCalledWith(
      '/restaurants',
      expect.objectContaining({ params: { page: 1, q: 'cafe' } }),
    );
  });
});
