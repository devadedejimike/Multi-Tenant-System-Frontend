import { GraduationCap } from 'lucide-react';
import { userApi, departmentApi } from '../../lib/services';
import type { SafeUser, Department } from '../../lib/types';
import { useApi } from '../../hooks/useApi';
import { useSearch } from '../../hooks/useSearch';
import { PageHeader, EmptyState } from '../../components/ui/Feedback';
import { Card } from '../../components/ui/Card';
import { DataTable, SearchInput } from '../../components/ui/DataTable';
import { Avatar } from '../../components/ui/Avatar';
import { UserStatusBadge } from '../../components/ui/StatusBadges';
import { formatDate, getId } from '../../lib/utils';
import { Select } from '../../components/ui/Input';

export function AdminStudents() {
  const { data, loading } = useApi<SafeUser[]>(() => userApi.list({ role: 'student' }), []);
  const { data: departments } = useApi<Department[]>(() => departmentApi.list(), []);
  const search = useSearch<SafeUser>(data, (u, q) => u.firstName.toLowerCase().includes(q) || u.lastName.toLowerCase().includes(q) || u.email.toLowerCase().includes(q) || u.matricNumber.toLowerCase().includes(q));

  const deptName = (id: string | Department | null) => { if (!id) return '-'; if (typeof id === 'object') return id.name; return departments?.find((x) => x._id === id)?.name || '-'; };

  return (
    <section>
      <PageHeader title="Students" subtitle="All registered students across departments" />
      <Card className="p-4 mb-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <SearchInput value={search.query} onChange={(v) => { search.setQuery(v); search.setPage(1); }} placeholder="Search students..." />
        </div>
      </Card>
      <DataTable<SafeUser>
        columns={[
          { key: 'name', header: 'Student', render: (u) => <div className="flex items-center gap-3"><Avatar name={`${u.firstName} ${u.lastName}`} first={u.firstName} last={u.lastName} size="sm" /><div><p className="font-medium text-gray-900">{u.firstName} {u.lastName}</p><p className="text-xs text-gray-500">{u.email}</p></div></div> },
          { key: 'matricNumber', header: 'Matric No.' },
          { key: 'department', header: 'Department', render: (u) => <span className="text-gray-600">{deptName(u.department)}</span> },
          { key: 'phone', header: 'Phone', render: (u) => <span className="text-gray-600">{u.phone || '-'}</span> },
          { key: 'isActive', header: 'Status', render: (u) => <UserStatusBadge isActive={u.isActive} /> },
          { key: 'createdAt', header: 'Joined', render: (u) => formatDate(u.createdAt) },
        ]}
        rows={search.rows} loading={loading} total={search.total} page={search.page} pageSize={8} onPageChange={search.setPage} rowKey={(u) => u._id}
        empty={<EmptyState icon={<GraduationCap className="h-6 w-6" />} title="No students found" description="Students will appear here once they register." />}
      />
    </section>
  );
}

void Select; void getId;
