import type { ReactNode } from 'react';
import Button from '../ui/button';
import Skeleton from '../ui/skeleton';
import getAxiosMessage from '../utils/get_axios_message';
interface Props<T> {
  request: { data?: T; error: unknown; get: () => void };
  children: (data: T) => ReactNode;
  cards?: number;
}
export default function Result<T>({ request, children, cards }: Props<T>) {
  if (request.error)
    return (
      <div
        role="alert"
        className="flex flex-wrap items-center justify-between gap-3 rounded-card bg-danger-50 p-4 text-sm text-danger-700"
      >
        {getAxiosMessage(request.error)}
        <Button variant="danger" onClick={() => request.get()}>
          Try again
        </Button>
      </div>
    );
  if (request.data === undefined)
    return (
      <div role="status" aria-label="Loading data" className={cards ? 'stats' : 'space-y-3 p-5'}>
        {Array.from({ length: cards ?? 4 }, (_, i) => (
          <Skeleton key={i} className={cards ? 'h-32' : 'h-10'} />
        ))}
      </div>
    );
  return children(request.data);
}
