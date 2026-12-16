export default function dateLabel(value?: string, time = false) {
  if (!value || Number.isNaN(Date.parse(value))) return '—';
  return new Date(value).toLocaleString('en-PK', { dateStyle: 'medium', timeStyle: time ? 'medium' : undefined });
}
