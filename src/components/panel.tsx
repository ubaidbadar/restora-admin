import type { ReactNode } from 'react';
export default function Panel({
  title,
  children,
  aside,
}: {
  title: string;
  children: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <section className="min-w-0 rounded-card bg-surface shadow-card">
      <header className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-5 py-4">
        <h2 className="text-h4">{title}</h2>
        {aside}
      </header>
      {children}
    </section>
  );
}
