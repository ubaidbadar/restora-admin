import { Building2, Globe2, ClipboardList, Users, MessageCircle } from 'lucide-react';
import { Link } from 'react-router';
import useGet from '../../hooks/useGet';
import type OverviewData from '../../types/overview_data';
import PageHeader from '../../components/page_header';
import Panel from '../../components/panel';
import Result from '../../components/result';
import RestaurantList from '../../components/restaurant_list';
import Button from '../../ui/button';

export default function Overview() {
  const request = useGet<OverviewData>('/overview');
  return (
    <>
      <PageHeader title="Overview" refresh={request.get} busy={request.refreshing} />
      <Result request={request} cards={5}>
        {(data) => (
          <>
            <div className="stats">
              {(
                [
                  ['Restaurants', Building2, data.restaurants],
                  ['Active branches', Globe2, data.branches],
                  ['Total orders', ClipboardList, data.orders],
                  ['Customers', Users, data.customers],
                  ['WhatsApp numbers', MessageCircle, data.waConnected],
                ] as const
              ).map(([name, Icon, count]) => (
                <article className="metric" key={name}>
                  <Icon size={20} className="text-primary" />
                  {name}
                  <strong>{count.toLocaleString('en-PK')}</strong>
                </article>
              ))}
            </div>
            <Panel
              title="Recently added restaurants"
              aside={
                <Button as={Link} variant="primaryLink" to="/restaurants">
                  View all
                </Button>
              }
            >
              <RestaurantList rows={data.latestRestaurants} empty="No restaurants yet." />
            </Panel>
          </>
        )}
      </Result>
    </>
  );
}
