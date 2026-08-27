import { useState } from 'react';
import toast from 'react-hot-toast';
import { Building2, Plus, Pencil, Trash2, Power } from 'lucide-react';
import { departmentApi } from '../../lib/services';
import type { Department } from '../../lib/types';
import { useApi } from '../../hooks/useApi';
import { useSearch } from '../../hooks/useSearch';
import { DashboardLayout } from '../../components/layouts/DashboardLayout';
import { PageHeader, ConfirmDialog, EmptyState } from '../../components/ui/Feedback';
import { Card } from '../../components/ui/Card';
import { DataTable, SearchInput } from '../../components/ui/DataTable';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { Input, Textarea, Select } from '../../components/ui/Input';
import { DepartmentStatusBadge } from '../../components/ui/StatusBadges';
import { Badge } from '../../components/ui/Badge';
import { formatDate } from '../../lib/utils';

interface FormState { name: string; code: string; faculty: string; description: string; logo: string; status: 'active' | 'inactive'; }
const empty: FormState = { name: '', code: '', faculty: '', description: '', logo: '', status: 'active' };

export function AdminDepartments() {
  const { data, loading, refetch } = useApi<Department[]>(() => departmentApi.list(), []);
  const search = useSearch<Department>(data, (d, q) => d.name.toLowerCase().includes(q) || d.code.toLowerCase().includes(q) || d.faculty.toLowerCase().includes(q));
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Department | null>(null);
  const [form, setForm] = useState<FormState>(empty);
  const [saving, setSaving] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  const openCreate = () => { setEditing(null); setForm(empty); setModalOpen(true); };
  const openEdit = (d: Department) => { setEditing(d); setForm({ name: d.name, code: d.code, faculty: d.faculty, description: d.description, logo: d.logo || '', status: d.status }); setModalOpen(true); };

  const save = async () => {
    setSaving(true);
    try {
      if (editing) { await departmentApi.update(editing._id, form); toast.success('Department updated'); }
      else { await departmentApi.create(form); toast.success('Department created'); }
      setModalOpen(false); refetch();
    } catch (err) { const axiosErr = err as { response?: { data?: { error?: string } } }; toast.error(axiosErr.response?.data?.error || 'Save failed'); }
    finally { setSaving(false); }
  };

  const confirmDelete = async () => {
    if (!deleteId) return;
    setDeleting(true);
    try { await departmentApi.remove(deleteId); toast.success('Department deleted'); setDeleteId(null); refetch(); }
    catch (err) { const axiosErr = err as { response?: { data?: { error?: string } } }; toast.error(axiosErr.response?.data?.error || 'Delete failed'); }
    finally { setDeleting(false); }
  };

  const toggleStatus = async (d: Department) => {
    const newStatus = d.status === 'active' ? 'inactive' : 'active';
    try { await departmentApi.update(d._id, { status: newStatus }); toast.success(`Department ${newStatus === 'active' ? 'activated' : 'deactivated'}`); refetch(); }
    catch (err) { const axiosErr = err as { response?: { data?: { error?: string } } }; toast.error(axiosErr.response?.data?.error || 'Update failed'); }
  };

  return (
    <section>
      <PageHeader title="Departments" subtitle="Create and manage academic departments (tenants)" action={<Button leftIcon={<Plus className="h-4 w-4" />} onClick={openCreate}>New Department</Button>} />
      <Card className="p-4 mb-4"><SearchInput value={search.query} onChange={(v) => { search.setQuery(v); search.setPage(1); }} placeholder="Search departments..." /></Card>
      <DataTable<Department>
        columns={[
          { key: 'name', header: 'Department', render: (d) => (
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600"><Building2 className="h-4 w-4" /></span>
              <div><p className="font-medium text-gray-900">{d.name}</p><p className="text-xs text-gray-500">{d.description.slice(0, 50)}...</p></div>
            </div>
          ) },
          { key: 'code', header: 'Code', render: (d) => <Badge tone="blue">{d.code}</Badge> },
          { key: 'faculty', header: 'Faculty' },
          { key: 'status', header: 'Status', render: (d) => <DepartmentStatusBadge status={d.status} /> },
          { key: 'createdAt', header: 'Created', render: (d) => formatDate(d.createdAt) },
          { key: 'actions', header: 'Actions', render: (d) => (
            <div className="flex items-center gap-1">
              <button onClick={() => toggleStatus(d)} className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-700" title={d.status === 'active' ? 'Deactivate' : 'Activate'}><Power className="h-4 w-4" /></button>
              <button onClick={() => openEdit(d)} className="rounded-lg p-1.5 text-gray-400 hover:bg-blue-50 hover:text-blue-600" title="Edit"><Pencil className="h-4 w-4" /></button>
              <button onClick={() => setDeleteId(d._id)} className="rounded-lg p-1.5 text-gray-400 hover:bg-rose-50 hover:text-rose-600" title="Delete"><Trash2 className="h-4 w-4" /></button>
            </div>
          ) },
        ]}
        rows={search.rows} loading={loading} total={search.total} page={search.page} pageSize={8} onPageChange={search.setPage} rowKey={(d) => d._id}
        empty={<EmptyState icon={<Building2 className="h-6 w-6" />} title="No departments found" description="Create your first department to get started." action={<Button onClick={openCreate}>New Department</Button>} />}
      />
      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Department' : 'New Department'}
        footer={<><Button variant="outline" onClick={() => setModalOpen(false)}>Cancel</Button><Button onClick={save} loading={saving}>{editing ? 'Save Changes' : 'Create'}</Button></>}>
        <div className="space-y-4">
          <Input label="Department Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Computer Science Department" />
          <div className="grid grid-cols-2 gap-3">
            <Input label="Code" value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} placeholder="e.g. CSC" />
            <Input label="Faculty" value={form.faculty} onChange={(e) => setForm({ ...form, faculty: e.target.value })} placeholder="e.g. Faculty of Science" />
          </div>
          <Textarea label="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <Select label="Status" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as 'active' | 'inactive' })}><option value="active">Active</option><option value="inactive">Inactive</option></Select>
        </div>
      </Modal>
      <ConfirmDialog open={!!deleteId} title="Delete Department" message="This will permanently remove the department and all associated dues, payments, and announcements. This cannot be undone." onConfirm={confirmDelete} onCancel={() => setDeleteId(null)} loading={deleting} confirmLabel="Delete" />
    </section>
  );
}
