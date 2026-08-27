import type { PaymentStatus } from '../../lib/types';
import { Badge } from './Badge';

export function PaymentStatusBadge({ status }: { status: PaymentStatus }) {
  if (status === 'verified') return <Badge tone="green">Verified</Badge>;
  if (status === 'pending') return <Badge tone="amber">Pending</Badge>;
  return <Badge tone="rose">Rejected</Badge>;
}

export function DepartmentStatusBadge({ status }: { status: 'active' | 'inactive' }) {
  return status === 'active' ? <Badge tone="green">Active</Badge> : <Badge tone="gray">Inactive</Badge>;
}

export function DueStatusBadge({ status }: { status: 'active' | 'inactive' }) {
  return status === 'active' ? <Badge tone="blue">Active</Badge> : <Badge tone="gray">Inactive</Badge>;
}

export function UserStatusBadge({ isActive }: { isActive: boolean }) {
  return isActive ? <Badge tone="green">Active</Badge> : <Badge tone="rose">Deactivated</Badge>;
}

export function RoleBadge({ role }: { role: string }) {
  if (role === 'super_admin') return <Badge tone="indigo">Super Admin</Badge>;
  if (role === 'executive') return <Badge tone="blue">Executive</Badge>;
  return <Badge tone="teal">Student</Badge>;
}
