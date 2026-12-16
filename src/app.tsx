import { lazy, Suspense } from 'react';
import Skeleton from './ui/skeleton';
import { Activity, Building2, Globe2, MessageCircle, Users, Shield } from 'lucide-react';
import { matchRoutes, useLocation } from 'react-router';
import AppLayout from './hoc/app_layout';
import useAuthStore from './store/auth_store';
import BrandLoader from './ui/brand_loader';
import Overview from './pages/overview_page';
import Restaurants from './pages/restaurants_page';
import Integrations from './pages/integrations_page';
import resolveRouteAccess from './utils/resolve_route_access';

const Login = lazy(() => import('./pages/login_page'));
const Restaurant = lazy(() => import('./pages/restaurant_page'));
const ActivityPage = lazy(() => import('./pages/activity_page'));
const System = lazy(() => import('./pages/system_page'));
const Team = lazy(() => import('./pages/team_page'));
const routes = [
  { path: '/', label: 'Overview', Icon: Activity, Page: Overview },
  { path: '/restaurants', label: 'Restaurants', Icon: Building2, Page: Restaurants },
  { path: '/restaurants/:id', label: 'Restaurant details', Icon: Building2, Page: Restaurant, hidden: true },
  { path: '/integrations', label: 'WhatsApp health', Icon: MessageCircle, Page: Integrations },
  { path: '/team', label: 'Platform team', Icon: Users, Page: Team, handle: { ownerOnly: true } },
  { path: '/activity', label: 'Access activity', Icon: Shield, Page: ActivityPage, handle: { ownerOnly: true } },
  { path: '/system', label: 'System health', Icon: Globe2, Page: System },
];
export default function App() {
  const { me, message } = useAuthStore();
  const location = useLocation();
  const match = matchRoutes(routes, location)?.[0];
  if (me === undefined)
    return (
      <div className="grid min-h-dvh place-items-center">
        <BrandLoader />
      </div>
    );
  if (!me)
    return (
      <Suspense fallback={<BrandLoader />}>
        <Login message={message} />
      </Suspense>
    );
  const links = routes.filter((route) => !route.hidden && resolveRouteAccess(me, route.handle));
  const Page = match?.route.Page;
  return (
    <AppLayout key={me.id} me={me} links={links}>
      {!Page ? (
        <h1>Page not found</h1>
      ) : !resolveRouteAccess(me, match.route.handle) ? (
        <h1>Owner access required</h1>
      ) : (
        <Suspense fallback={<Skeleton className="h-48" />}>
          <Page key={location.pathname} id={match.params.id ?? ''} />
        </Suspense>
      )}
    </AppLayout>
  );
}
