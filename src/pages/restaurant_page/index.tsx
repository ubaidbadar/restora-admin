import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router';
import useGet from '../../hooks/useGet';
import type RestaurantDetail from '../../types/restaurant_detail';
import Panel from '../../components/panel';
import Result from '../../components/result';
import Status from '../../components/status';
import Button from '../../ui/button';
import dateLabel from '../../utils/date_label';

export default function Restaurant({ id }: { id: string }) {
  const request = useGet<RestaurantDetail>('/restaurants/' + encodeURIComponent(id));
  return (
    <>
      <Button as={Link} to="/restaurants" variant="ghost" className="self-start" icon={ArrowLeft}>
        All restaurants
      </Button>
      <Result request={request} cards={4}>
        {(data) => {
          const { restaurant, branches, connections, recentOrders } = data;
          const names = new Map(branches.map((b) => [b.id, b.name]));
          return (
            <>
              <header>
                <h1 className="wrap-anywhere">{restaurant.name}</h1>
                <p className="mt-2 text-sm text-muted">
                  Joined {dateLabel(restaurant.createdAt)} · <Status value={restaurant.status} />
                </p>
              </header>
              <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                {Object.entries({
                  Orders: data.orderCount,
                  Customers: data.customerCount,
                  'Team members': data.staffCount,
                  Branches: branches.length,
                }).map(([name, value]) => (
                  <article key={name} className="metric">
                    {name}
                    <strong>{value.toLocaleString('en-PK')}</strong>
                  </article>
                ))}
              </div>
              <div className="grid gap-5 md:grid-cols-2">
                <Panel title="Branches">
                  {branches.length ? (
                    branches.map((b) => (
                      <div className="row" key={b.id}>
                        <div>
                          <strong>{b.name}</strong>
                          <p className="text-muted">{b.city || 'No city recorded'}</p>
                        </div>
                        <Status value={b.isActive ? 'active' : 'inactive'} />
                      </div>
                    ))
                  ) : (
                    <p className="empty">No branches.</p>
                  )}
                </Panel>
                <Panel title="WhatsApp connections">
                  {connections.length ? (
                    connections.map((c) => (
                      <div className="row" key={c.id}>
                        <div>
                          <strong>{c.number || 'Number pending'}</strong>
                          <p className="text-muted">{names.get(c.branchId) || 'Branch unavailable'}</p>
                        </div>
                        <Status value={c.status} />
                      </div>
                    ))
                  ) : (
                    <p className="empty">No linked WhatsApp numbers.</p>
                  )}
                </Panel>
              </div>
              <Panel title="Recent orders">
                {recentOrders.length ? (
                  <div className="overflow-x-auto">
                    <table>
                      <thead>
                        <tr>
                          {['Order', 'Branch', 'Type', 'Status', 'Payment', 'Total', 'Created'].map((label) => (
                            <th key={label}>{label}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {recentOrders.map((o) => (
                          <tr key={o.id}>
                            <td>#{o.dailyToken}</td>
                            <td>{names.get(o.branchId) || '—'}</td>
                            <td>{o.type.replaceAll('_', ' ')}</td>
                            <td>
                              <Status value={o.status} />
                            </td>
                            <td>
                              <Status value={o.paymentStatus} />
                            </td>
                            <td className="whitespace-nowrap">
                              Rs {o.total.toLocaleString('en-PK', { maximumFractionDigits: 2 })}
                            </td>
                            <td>{dateLabel(o.createdAt, true)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <p className="empty">No orders yet.</p>
                )}
              </Panel>
            </>
          );
        }}
      </Result>
    </>
  );
}
