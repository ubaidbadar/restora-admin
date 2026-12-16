import useGet from '../../hooks/useGet';
import type AuditRecord from '../../types/audit_record';
import PageHeader from '../../components/page_header';
import Panel from '../../components/panel';
import Result from '../../components/result';
import dateLabel from '../../utils/date_label';
export default function ActivityPage() {
  const request = useGet<AuditRecord[]>('/activity');
  return (
    <>
      <PageHeader title="Access activity" refresh={request.get} busy={request.refreshing} />
      <Panel title="Latest 100 team changes">
        <Result request={request}>
          {(rows) =>
            rows.length ? (
              rows.map((row) => (
                <div className="row" key={row.id}>
                  <div>
                    <strong>{row.target}</strong>
                    <p>
                      {!row.after.enabled
                        ? 'Access revoked'
                        : row.before?.enabled
                          ? 'Access updated'
                          : row.before
                            ? 'Access restored'
                            : 'Access granted'}{' '}
                      · {row.after.role}
                    </p>
                    <p className="text-muted">By {row.actor}</p>
                  </div>
                  <time dateTime={row.at} className="text-muted">
                    {dateLabel(row.at, true)}
                  </time>
                </div>
              ))
            ) : (
              <p className="empty">No recorded changes.</p>
            )
          }
        </Result>
      </Panel>
    </>
  );
}
