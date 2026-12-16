export default interface TeamMember {
  userId: string;
  email: string;
  role: 'support' | 'analyst';
  enabled: boolean;
  createdAt?: string;
}
