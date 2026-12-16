import { Search } from 'lucide-react';
import useGet from '../../hooks/useGet';
import type Directory from '../../types/restaurant_list';
import PageHeader from '../../components/page_header';
import Panel from '../../components/panel';
import Result from '../../components/result';
import RestaurantList from '../../components/restaurant_list';
import Button from '../../ui/button';
import Input from '../../ui/input';

export default function Restaurants() {
  const request = useGet<Directory>('/restaurants', { page: 1 });
  const { get, options } = request;
  return (
    <>
      <PageHeader title="Restaurants" refresh={get} busy={request.refreshing} />
      <Input
        icon={Search}
        type="search"
        aria-label="Search restaurants"
        placeholder="Search restaurant names"
        maxLength={80}
        value={options.params.q ?? ''}
        onChange={(event) => get({ params: { q: event.target.value || undefined, page: 1 } }, 400)}
      />
      <Panel title="Restaurant directory">
        <Result request={request}>
          {({ rows, count, page, pageSize }) => (
            <>
              <RestaurantList
                rows={rows}
                empty={options.params.q ? 'No matching restaurants.' : 'No restaurants yet.'}
              />
              <div className="row">
                <span className="text-muted">
                  {count} total · Page {page} of {Math.max(1, Math.ceil(count / pageSize))}
                </span>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    disabled={page <= 1}
                    onClick={() => get({ params: { page: page - 1 } })}
                  >
                    Previous
                  </Button>
                  <Button
                    variant="outline"
                    disabled={page * pageSize >= count}
                    onClick={() => get({ params: { page: page + 1 } })}
                  >
                    Next
                  </Button>
                </div>
              </div>
            </>
          )}
        </Result>
      </Panel>
    </>
  );
}
