type AuditRecord = {
  id: string;
  action: string;
  at: string;
  actor: string;
  target: string;
  before?: { role?: string; enabled?: boolean };
  after: { role: string; enabled: boolean };
};

export default AuditRecord;
