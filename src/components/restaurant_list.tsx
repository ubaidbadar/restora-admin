import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router';
import type RestaurantRow from '../types/restaurant_row';
import dateLabel from '../utils/date_label';
import Status from './status';
export default function RestaurantList({ rows, empty }: { rows: RestaurantRow[]; empty: string }) {
  if (!rows.length) return <p className="empty">{empty}</p>;
  return (
    <ul className="divide-y divide-border">
      {rows.map((row) => (
        <li key={row.id}>
          <Link className="flex items-center gap-3 px-5 py-4 hover:bg-sunken" to={'/restaurants/' + row.id}>
            <div className="min-w-0 flex-1">
              <strong className="break-words">{row.name}</strong>
              <p className="text-sm text-muted">Joined {dateLabel(row.createdAt)}</p>
            </div>
            <Status value={row.status} />
            <ChevronRight className="text-muted" size={17} />
          </Link>
        </li>
      ))}
    </ul>
  );
}
