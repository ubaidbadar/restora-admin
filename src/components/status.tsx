export default function Status({ value }: { value?: string }) {
  const label = value || 'unknown';
  const tone = ['active', 'connected', 'paid', 'completed', 'configured'].includes(label)
    ? 'bg-success-50 text-success-700'
    : ['unavailable', 'disconnected', 'failed', 'cancelled'].includes(label)
      ? 'bg-danger-50 text-danger-700'
      : ['number_pending', 'pending', 'unpaid', 'configuration_required'].includes(label)
        ? 'bg-warning-50 text-warning-700'
        : 'bg-sunken text-body';
  return (
    <span className={`inline-block rounded-pill px-2.5 py-1 text-xs font-medium first-letter:uppercase ${tone}`}>
      {label.replaceAll('_', ' ')}
    </span>
  );
}
