import { useState, type ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { NavLink, useNavigate } from 'react-router';
import Modal from '../../ui/modal';
import withOverlay from '../withOverlay';
import { Menu, LogOut, type LucideIcon } from 'lucide-react';
import BrandMark from '../../components/brand_mark';
import Button from '../../ui/button';
import useAuthStore from '../../store/auth_store';
import authApi from '../../config/auth_api';
import type AdminMe from '../../types/admin_me';
import getAxiosMessage from '../../utils/get_axios_message';

const MobileMenu = withOverlay(Modal);
interface Props {
  me: AdminMe;
  links: { label: string; path: string; Icon: LucideIcon }[];
  children: ReactNode;
}
export default function AppLayout({ me, links, children }: Props) {
  const [client] = useState(
    () =>
      new QueryClient({
        defaultOptions: { queries: { retry: false, networkMode: 'always', refetchOnWindowFocus: false } },
      }),
  );
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  async function signOut() {
    setBusy(true);
    try {
      const { data } = await authApi.post('/sign-out', {});
      if (!data?.success) throw new Error('Unable to confirm sign-out. Try again.');
      client.clear();
      useAuthStore.getState().setMe(null);
      navigate('/', { replace: true });
    } catch (err) {
      setError(getAxiosMessage(err));
      setBusy(false);
    }
  }
  function navigation(close?: () => void) {
    return (
      <nav className="flex flex-col gap-1" aria-label="Platform navigation">
        {links.map(({ label, Icon, path }) => (
          <NavLink
            key={path}
            to={path}
            onClick={close}
            className="flex min-h-control items-center gap-3 rounded-control px-3 text-sm font-medium hover:bg-sunken aria-[current=page]:bg-primary-soft aria-[current=page]:text-primary lg:hover:bg-on-primary/10 lg:aria-[current=page]:bg-on-primary/15 lg:aria-[current=page]:text-on-primary"
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>
    );
  }
  const account = (
    <div className="mt-auto border-t border-border pt-4 lg:border-on-primary/20">
      <p className="truncate text-sm" title={me.email}>
        {me.email}
      </p>
      <p className="mb-3 text-sm capitalize text-muted lg:text-sidebar-accent">{me.role}</p>
      <Button
        variant="ghost"
        className="lg:text-on-primary! lg:hover:bg-on-primary/10!"
        icon={LogOut}
        disabled={busy}
        onClick={signOut}
      >
        {busy ? 'Signing out…' : 'Sign out'}
      </Button>
      {error && <p role="alert">{error}</p>}
    </div>
  );
  return (
    <QueryClientProvider client={client}>
      <div className="min-h-dvh lg:grid lg:grid-cols-[16rem_minmax(0,1fr)]">
        <aside className="flex min-w-0 flex-col gap-4 bg-sidebar p-4 text-on-primary lg:sticky lg:top-0 lg:h-dvh lg:gap-8 lg:overflow-auto lg:py-7">
          <div className="flex items-center gap-3 px-1">
            <BrandMark className="text-on-primary" />
            <span className="rounded-small bg-on-primary/10 px-2 py-1 text-xs font-semibold">Admin</span>
            <MobileMenu
              title="Platform navigation"
              component={({ open }) => (
                <Button
                  className="ms-auto lg:hidden text-on-primary! hover:bg-on-primary/10!"
                  variant="ghost"
                  icon={Menu}
                  aria-label="Open menu"
                  onClick={open}
                />
              )}
            >
              {(close) => (
                <div className="flex flex-col gap-5 pb-5">
                  {navigation(close)}
                  {account}
                </div>
              )}
            </MobileMenu>
          </div>
          <div className="hidden flex-1 flex-col gap-6 lg:flex">
            {navigation()}
            {account}
          </div>
        </aside>
        <main className="mx-auto flex w-full min-w-0 max-w-7xl flex-col gap-5 p-4 sm:p-7 lg:p-9">{children}</main>
      </div>
    </QueryClientProvider>
  );
}
