import ErrorBoundary from './ui/error_boundary';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import axios from 'axios';
import App from './app';
import api from './config/api';
import useAuthStore from './store/auth_store';
import type AdminMe from './types/admin_me';
import getAxiosMessage from './utils/get_axios_message';
import './index.css';

const { setMe } = useAuthStore.getState();
api
  .get<AdminMe>('/me')
  .then(({ data }) => setMe(data))
  .catch((error) =>
    setMe(null, axios.isAxiosError(error) && error.response?.status === 401 ? undefined : getAxiosMessage(error)),
  );
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <ErrorBoundary>
        <App />
      </ErrorBoundary>
    </BrowserRouter>
  </StrictMode>,
);
