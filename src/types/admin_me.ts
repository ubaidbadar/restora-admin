import type AdminRole from './admin_role';
export default interface AdminMe {
  id: string;
  email: string;
  role: AdminRole;
}
