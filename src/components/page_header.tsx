import { RefreshCw } from 'lucide-react';
import Button from '../ui/button';
export default function PageHeader({
  title,
  refresh,
  busy,
}: {
  title: string;
  refresh: () => void;
  busy: boolean;
}) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-3">
      <h1>{title}</h1>
      <Button variant="secondary" icon={RefreshCw} disabled={busy} onClick={() => refresh()}>
        {busy ? 'Refreshing…' : 'Refresh'}
      </Button>
    </header>
  );
}
