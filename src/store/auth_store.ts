import createStore from './create_store';
import type AdminMe from '../types/admin_me';
interface AuthState {
  me: AdminMe | null | undefined;
  message?: string;
  setMe: (me: AdminMe | null, message?: string) => void;
}
const useAuthStore = createStore<AuthState>((set) => ({
  me: undefined,
  setMe: (me, message) => set({ me, message }),
}));
export default useAuthStore;
