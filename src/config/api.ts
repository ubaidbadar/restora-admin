import axios from 'axios';
import apiOrigin from '../constants/api_origin';
import useAuthStore from '../store/auth_store';
const api = axios.create({
  baseURL: apiOrigin + '/api/v1/platform',
  withCredentials: true,
  timeout: 20000,
  adapter: 'fetch',
  fetchOptions: { cache: 'no-store' },
});
api.interceptors.response.use(
  (response) => {
    if (
      !String(response.headers['content-type']).includes('application/json') ||
      !response.data ||
      typeof response.data !== 'object'
    )
      throw new Error('Expected JSON from the platform API. Check the API URL.');
    return response;
  },
  (error) => {
    if (
      axios.isAxiosError(error) &&
      [401, 403].includes(error.response?.status ?? 0) &&
      error.config?.url !== '/me' &&
      !error.config?.signal?.aborted
    ) {
      useAuthStore
        .getState()
        .setMe(
          null,
          error.response?.status === 401
            ? 'Your session expired. Sign in again.'
            : 'Platform access denied. Check your account permissions.',
        );
    }
    throw error;
  },
);
export default api;
