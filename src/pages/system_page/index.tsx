import useGet from '../../hooks/useGet';
import type PlatformHealth from '../../types/platform_health';
import PageHeader from '../../components/page_header';
import Panel from '../../components/panel';
import Result from '../../components/result';
import Status from '../../components/status';
import dateLabel from '../../utils/date_label';
export default function System() {
  const request = useGet<PlatformHealth>('/health');
  return (
    <>
      <PageHeader title="System health" refresh={request.get} busy={request.refreshing} />
      <Result request={request}>
        {(data) => (
          <Panel
            title="Backend checks"
            aside={<span className="text-sm text-muted">Checked {dateLabel(data.checkedAt, true)}</span>}
          >
            <div className="row">
              MongoDB connection
              <Status value={data.database} />
            </div>
            <div className="row">
              WhatsApp signup configuration
              <Status value={data.whatsappSignup} />
            </div>
          </Panel>
        )}
      </Result>
      <p className="text-sm text-muted">
        These checks cover the database connection and Meta settings. Message delivery requires a separate test.
      </p>
    </>
  );
}
