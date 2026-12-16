import { useState } from 'react';
import { z } from 'zod';
import { useQueryClient } from '@tanstack/react-query';
import api from '../../config/api';
import useGet from '../../hooks/useGet';
import type TeamMember from '../../types/team_member';
import Panel from '../../components/panel';
import Result from '../../components/result';
import Status from '../../components/status';
import Form from '../../ui/form';
import Input from '../../ui/input';
import Select from '../../ui/select';
import Button from '../../ui/button';
import ConfirmModal from '../../ui/confirm_modal/modal';
import getAxiosMessage from '../../utils/get_axios_message';

const schema = z.object({
  email: z.string().trim().toLowerCase().pipe(z.email().max(254)),
  role: z.enum(['support', 'analyst']),
});
export default function Team() {
  const request = useGet<TeamMember[]>('/team');
  const client = useQueryClient();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  async function save(change: Pick<TeamMember, 'email' | 'role' | 'enabled'>) {
    setSaving(true);
    setNotice('');
    setError('');
    try {
      await client.cancelQueries({ queryKey: ['/team'] });
      const { data: saved } = await api.put<TeamMember>('/team', change);
      request.update((list = []) =>
        list.some((m) => m.userId === saved.userId)
          ? list.map((m) => (m.userId === saved.userId ? saved : m))
          : [...list, saved],
      );
      client.removeQueries({ queryKey: ['/activity'], type: 'inactive' });
      setNotice(`Access ${saved.enabled ? 'enabled' : 'revoked'} for ${saved.email}.`);
    } finally {
      setSaving(false);
    }
  }
  return (
    <>
      <h1>Platform team</h1>
      <Result request={request}>
        {(members) => (
          <>
            <Panel title="Grant or update access">
              <Form
                schema={schema}
                defaultValues={{ role: 'support', email: '' }}
                noValidate
                className="grid items-start gap-4 p-5 xl:grid-cols-[1fr_1fr_auto]"
                onSubmit={async ({ data, onReset }) => {
                  await save({ ...schema.parse(data), enabled: true });
                  onReset();
                }}
                component={({ register, errors, loading, error }) => (
                  <>
                    <Input
                      label="Verified Restora email"
                      type="email"
                      required
                      {...register('email')}
                      error={errors.email?.message?.toString()}
                    />
                    <Select
                      label="Access level"
                      required
                      {...register('role')}
                      options={[
                        { label: 'Support · read-only', value: 'support' },
                        { label: 'Analyst · read-only', value: 'analyst' },
                      ]}
                    />
                    <Button className="xl:mt-6" disabled={saving || loading || request.refreshing} type="submit">
                      {loading ? 'Saving…' : 'Grant access'}
                    </Button>
                    {error && (
                      <p role="alert" className="col-span-full text-danger-700">
                        {error}
                      </p>
                    )}
                  </>
                )}
              />
            </Panel>
            {notice && (
              <p role="status" className="wrap-anywhere text-success-700">
                {notice}
              </p>
            )}
            {error && (
              <p role="alert" className="text-danger-700">
                {error}
              </p>
            )}
            <Panel title="Team members">
              {members.length ? (
                members.map((m) => {
                  const action = m.enabled ? 'Revoke' : 'Restore';
                  return (
                    <div className="row" key={m.userId}>
                      <div>
                        <strong>{m.email}</strong>
                        <p className="capitalize">{m.role}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <Status value={m.enabled ? 'active' : 'inactive'} />
                        <ConfirmModal
                          title={action + ' platform access?'}
                          description={m.email + ' · ' + m.role}
                          confirmText={action}
                          confirmVariant={m.enabled ? 'danger' : 'primary'}
                          onConfirm={() =>
                            void save({ email: m.email, role: m.role, enabled: !m.enabled }).catch((e) =>
                              setError(getAxiosMessage(e)),
                            )
                          }
                          component={({ open }) => (
                            <Button
                              variant={m.enabled ? 'danger' : 'secondary'}
                              disabled={saving || request.refreshing || !m.email.includes('@')}
                              onClick={open}
                            >
                              {action}
                            </Button>
                          )}
                        />
                      </div>
                    </div>
                  );
                })
              ) : (
                <p className="empty">No team members yet.</p>
              )}
            </Panel>
          </>
        )}
      </Result>
    </>
  );
}
