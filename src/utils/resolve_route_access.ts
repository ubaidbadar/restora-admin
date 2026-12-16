import type AdminMe from '../types/admin_me';
export default function resolveRouteAccess(me: AdminMe, handle?: { ownerOnly: boolean }) {
  if (handle?.ownerOnly) return me.role === 'owner';
  return ['owner', 'support', 'analyst'].includes(me.role);
}
