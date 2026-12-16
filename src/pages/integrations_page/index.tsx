import { Link } from 'react-router';
import useGet from '../../hooks/useGet';
import type OverviewData from '../../types/overview_data';
import PageHeader from '../../components/page_header';
import Panel from '../../components/panel';
import Result from '../../components/result';
import Button from '../../ui/button';
export default function Integrations() {
  const request = useGet<OverviewData>('/overview');
  return (
    <>
      <PageHeader title="WhatsApp health" refresh={request.get} busy={request.refreshing} />
      <Panel title="WhatsApp Cloud API">
        <Result request={request}>
          {(data) => (
            <div className="row">
              <div>
                <strong className="text-2xl">{data.waConnected}</strong>
                <p className="text-muted">Connected WhatsApp numbers across all restaurants</p>
              </div>
              <Button as={Link} to="/restaurants">
                View restaurants
              </Button>
            </div>
          )}
        </Result>
      </Panel>
    </>
  );
}
