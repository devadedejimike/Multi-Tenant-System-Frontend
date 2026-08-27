import { useState } from 'react';
import toast from 'react-hot-toast';
import { Users, Plus, Pencil, Trash2 } from 'lucide-react';
import { userApi, departmentApi } from '../../lib/services';
import type { SafeUser, Department } from '../../lib/types';
import { useApi } from '../../hooks/useApi';
import { useSearch } from '../../hooks/useSearch';
import { PageHeader, ConfirmDialog, EmptyState } from '../../components/ui/Feedback';
import { Card } from '../../components/ui/Card';
import { DataTable, SearchInput } from '../../components/ui/DataTable';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { Input, Select } from '../../components/ui/Input';
import { Avatar } from '../../components/ui/Avatar';
import { UserStatusBadge, RoleBadge } from '../../components/ui/StatusBadges';
import { formatDate, getId } from '../../lib/utils';

interface FormState { firstName: string; lastName: string; email: string; password: string; phone: string; departmentId: string; isActive: boolean; }
const empty: FormState = { firstName: '', lastName: '', email: '', password: '', phone: '', departmentId: '', isActive: true };

export function AdminExecutives() {
  const { data, loading, refetch } = useApi<SafeUser[]>(() => userApi.list({ role: 'executive' }), []);
  const { data: departments } = useApi<Department[]>(() => departmentApi.list(), []);
  const search = useSearch<SafeUser>(data, (u, q) => u.firstName.toLowerCase().includes(q) || u.lastName.toLowerCase().includes(q) || u.email.toLowerCase().includes(q));
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<SafeUser | null>(null);
  const [form, setForm] = useState<FormState>(empty);
  const [saving, setSaving] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  const deptName = (id: string | Department | null) => { if (!id) return '-'; if (typeof id === 'object') return id.name; const d = departments?.find((x) => x._id === id); return d?.name || '-'; };

  const openCreate = () => { setEditing(null); setForm(empty); setModalOpen(true); };
  // const openEdit = (u: SafeUser) => { setEditing(u); setForm({ firstName: u.firstName, lastName: u.lastName, email: u.email, password: '', phone: u.phone, departmentId: getId(u.department), isActive: u.isActive }); setModalOpen(true); };
  const openEdit = (u: SafeUser) => {
  console.log("Selected executive:", u);
  console.log("ID:", u._id);

  setEditing(u);

  setForm({
    firstName: u.firstName,
    lastName: u.lastName,
    email: u.email,
    password: '',
    phone: u.phone,
    departmentId: getId(u.department),
    isActive: u.isActive,
  });

  setModalOpen(true);
};

  const save = async () => {
    setSaving(true);
    try {
      if (editing) { await userApi.update(editing._id, { firstName: form.firstName, lastName: form.lastName, email: form.email, phone: form.phone, isActive: form.isActive, department: form.departmentId }); toast.success('Executive updated'); }
      else { await userApi.createExecutive(form); toast.success('Executive registered'); }
      setModalOpen(false); refetch();
    } catch (err) { const axiosErr = err as { response?: { data?: { error?: string } } }; toast.error(axiosErr.response?.data?.error || 'Save failed'); }
    finally { setSaving(false); }
  };

  const confirmDelete = async () => {
    if (!deleteId) return;
    setDeleting(true);
    try { await userApi.remove(deleteId); toast.success('Executive deleted'); setDeleteId(null); refetch(); }
    catch (err) { const axiosErr = err as { response?: { data?: { error?: string } } }; toast.error(axiosErr.response?.data?.error || 'Delete failed'); }
    finally { setDeleting(false); }
  };

  return (
    <section>
      <PageHeader title="Executives" subtitle="Register and manage department executives" action={<Button leftIcon={<Plus className="h-4 w-4" />} onClick={openCreate}>Register Executive</Button>} />
      <Card className="p-4 mb-4"><SearchInput value={search.query} onChange={(v) => { search.setQuery(v); search.setPage(1); }} placeholder="Search executives..." /></Card>
      <DataTable<SafeUser>
        columns={[
          { key: 'name', header: 'Name', render: (u) => <div className="flex items-center gap-3"><Avatar name={`${u.firstName} ${u.lastName}`} first={u.firstName} last={u.lastName} size="sm" /><div><p className="font-medium text-gray-900">{u.firstName} {u.lastName}</p><p className="text-xs text-gray-500">{u.email}</p></div></div> },
          { key: 'department', header: 'Department', render: (u) => <span className="text-gray-600">{deptName(u.department)}</span> },
          { key: 'matricNumber', header: 'Staff ID', render: (u) => <span className="text-gray-600">{u.matricNumber}</span> },
          { key: 'role', header: 'Role', render: (u) => <RoleBadge role={u.role} /> },
          { key: 'isActive', header: 'Status', render: (u) => <UserStatusBadge isActive={u.isActive} /> },
          { key: 'createdAt', header: 'Joined', render: (u) => formatDate(u.createdAt) },
          { key: 'actions', header: 'Actions', render: (u) => (
            <div className="flex items-center gap-1">
              <button onClick={() => openEdit(u)} className="rounded-lg p-1.5 text-gray-400 hover:bg-blue-50 hover:text-blue-600" title="Edit"><Pencil className="h-4 w-4" /></button>
              <button onClick={() => setDeleteId(u._id)} className="rounded-lg p-1.5 text-gray-400 hover:bg-rose-50 hover:text-rose-600" title="Delete"><Trash2 className="h-4 w-4" /></button>
            </div>
          ) },
        ]}
        rows={search.rows} loading={loading} total={search.total} page={search.page} pageSize={8} onPageChange={search.setPage} rowKey={(u) => u._id}
        empty={<EmptyState icon={<Users className="h-6 w-6" />} title="No executives found" description="Register a department executive to get started." action={<Button onClick={openCreate}>Register Executive</Button>} />}
      />
      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Executive' : 'Register Executive'}
        footer={<><Button variant="outline" onClick={() => setModalOpen(false)}>Cancel</Button><Button onClick={save} loading={saving}>{editing ? 'Save Changes' : 'Register'}</Button></>}>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <Input label="First Name" value={form.firstName} onChange={(e) => setForm({ ...form, firstName: e.target.value })} />
            <Input label="Last Name" value={form.lastName} onChange={(e) => setForm({ ...form, lastName: e.target.value })} />
          </div>
          <Input label="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <Input label="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          <Select label="Department" value={form.departmentId} onChange={(e) => setForm({ ...form, departmentId: e.target.value })}>
            <option value="">Select department</option>
            {(departments || []).map((d) => <option key={d._id} value={d._id}>{d.name}</option>)}
          </Select>
          {!editing && <Input label="Password" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="Min. 8 characters" />}
          <Select label="Status" value={form.isActive ? 'active' : 'inactive'} onChange={(e) => setForm({ ...form, isActive: e.target.value === 'active' })}><option value="active">Active</option><option value="inactive">Deactivated</option></Select>
        </div>
      </Modal>
      <ConfirmDialog open={!!deleteId} title="Delete Executive" message="This will permanently remove the executive account. This cannot be undone." onConfirm={confirmDelete} onCancel={() => setDeleteId(null)} loading={deleting} confirmLabel="Delete" />
    </section>
  );
}
