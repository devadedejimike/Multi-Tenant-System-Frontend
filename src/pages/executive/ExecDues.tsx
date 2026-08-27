import { useState } from 'react';
import toast from 'react-hot-toast';
import { BookOpen, Plus, Pencil, Trash2, Power } from 'lucide-react';
import { dueApi, sessionApi } from '../../lib/services';
import { useAuth } from '../../context/AuthContext';
import type { Due, AcademicSession } from '../../lib/types';
import { useApi } from '../../hooks/useApi';
import { useSearch } from '../../hooks/useSearch';
import { PageHeader, ConfirmDialog, EmptyState } from '../../components/ui/Feedback';
import { Card } from '../../components/ui/Card';
import { DataTable, SearchInput } from '../../components/ui/DataTable';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { Input, Textarea, Select } from '../../components/ui/Input';
import { DueStatusBadge } from '../../components/ui/StatusBadges';
import { formatCurrency, formatDate, getId } from '../../lib/utils';

interface FormState { title: string; description: string; amount: string; departmentId: string; session: string; deadline: string; status: 'active' | 'inactive'; }

export function ExecDues() {
  const { user } = useAuth();
  const deptId = getId(user?.department);
  const { data, loading, refetch } = useApi<Due[]>(() => dueApi.list(), []);
  const { data: sessions } = useApi<AcademicSession[]>(() => sessionApi.list(), []);
  const activeSession = sessions?.find((s) => s.isActive)?.name || '';
  const search = useSearch<Due>(data, (d, q) => d.title.toLowerCase().includes(q) || d.session.toLowerCase().includes(q));
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Due | null>(null);
  const [form, setForm] = useState<FormState>({ title: '', description: '', amount: '', departmentId: deptId, session: activeSession, deadline: '', status: 'active' });
  const [saving, setSaving] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  const openCreate = () => { setEditing(null); setForm({ title: '', description: '', amount: '', departmentId: deptId, session: activeSession, deadline: '', status: 'active' }); setModalOpen(true); };
  const openEdit = (d: Due) => { setEditing(d); setForm({ title: d.title, description: d.description, amount: String(d.amount), departmentId: getId(d.department), session: d.session, deadline: d.deadline ? d.deadline.split('T')[0] : '', status: d.status }); setModalOpen(true); };

  const save = async () => {
    setSaving(true);
    try {
      const payload = { title: form.title, description: form.description, amount: Number(form.amount), departmentId: form.departmentId, session: form.session, deadline: form.deadline };
      if (editing) { await dueApi.update(editing._id, payload); toast.success('Due updated'); }
      else { await dueApi.create(payload); toast.success('Due created'); }
      setModalOpen(false); refetch();
    } catch (err) { const axiosErr = err as { response?: { data?: { error?: string } } }; toast.error(axiosErr.response?.data?.error || 'Save failed'); }
    finally { setSaving(false); }
  };

  const confirmDelete = async () => {
    if (!deleteId) return;
    setDeleting(true);
    try { await dueApi.remove(deleteId); toast.success('Due deleted'); setDeleteId(null); refetch(); }
    catch (err) { const axiosErr = err as { response?: { data?: { error?: string } } }; toast.error(axiosErr.response?.data?.error || 'Delete failed'); }
    finally { setDeleting(false); }
  };

  const toggleStatus = async (d: Due) => {
    const newStatus = d.status === 'active' ? 'inactive' : 'active';
    try { await dueApi.update(d._id, { status: newStatus }); toast.success(`Due ${newStatus === 'active' ? 'activated' : 'deactivated'}`); refetch(); }
    catch (err) { const axiosErr = err as { response?: { data?: { error?: string } } }; toast.error(axiosErr.response?.data?.error || 'Update failed'); }
  };

  return (
    <section>
      <PageHeader title="Dues" subtitle="Create and manage departmental dues" action={<Button leftIcon={<Plus className="h-4 w-4" />} onClick={openCreate}>New Due</Button>} />
      <Card className="p-4 mb-4"><SearchInput value={search.query} onChange={(v) => { search.setQuery(v); search.setPage(1); }} placeholder="Search dues..." /></Card>
      <DataTable<Due>
        columns={[
          { key: 'title', header: 'Title', render: (d) => <div><p className="font-medium text-gray-900">{d.title}</p><p className="text-xs text-gray-500">{d.description.slice(0, 50)}</p></div> },
          { key: 'amount', header: 'Amount', render: (d) => <span className="font-medium text-gray-900">{formatCurrency(d.amount)}</span> },
          { key: 'session', header: 'Session' },
          { key: 'deadline', header: 'Deadline', render: (d) => formatDate(d.deadline) },
          { key: 'status', header: 'Status', render: (d) => <DueStatusBadge status={d.status} /> },
          { key: 'actions', header: 'Actions', render: (d) => (
            <div className="flex items-center gap-1">
              <button onClick={() => toggleStatus(d)} className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-700" title={d.status === 'active' ? 'Deactivate' : 'Activate'}><Power className="h-4 w-4" /></button>
              <button onClick={() => openEdit(d)} className="rounded-lg p-1.5 text-gray-400 hover:bg-blue-50 hover:text-blue-600" title="Edit"><Pencil className="h-4 w-4" /></button>
              <button onClick={() => setDeleteId(d._id)} className="rounded-lg p-1.5 text-gray-400 hover:bg-rose-50 hover:text-rose-600" title="Delete"><Trash2 className="h-4 w-4" /></button>
            </div>
          ) },
        ]}
        rows={search.rows} loading={loading} total={search.total} page={search.page} pageSize={8} onPageChange={search.setPage} rowKey={(d) => d._id}
        empty={<EmptyState icon={<BookOpen className="h-6 w-6" />} title="No dues found" description="Create your first departmental due to get started." action={<Button onClick={openCreate}>New Due</Button>} />}
      />
      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Due' : 'New Due'}
        footer={<><Button variant="outline" onClick={() => setModalOpen(false)}>Cancel</Button><Button onClick={save} loading={saving}>{editing ? 'Save Changes' : 'Create'}</Button></>}>
        <div className="space-y-4">
          <Input label="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="e.g. Departmental Dues" />
          <Textarea label="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <div className="grid grid-cols-2 gap-3">
            <Input label="Amount (NGN)" type="number" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} placeholder="5000" />
            <Input label="Deadline" type="date" value={form.deadline} onChange={(e) => setForm({ ...form, deadline: e.target.value })} />
          </div>
          <Select label="Session" value={form.session} onChange={(e) => setForm({ ...form, session: e.target.value })}>
            <option value="">Select session</option>
            {(sessions || []).map((s) => <option key={s._id} value={s.name}>{s.name}</option>)}
          </Select>
        </div>
      </Modal>
      <ConfirmDialog open={!!deleteId} title="Delete Due" message="This will permanently remove the due. This cannot be undone." onConfirm={confirmDelete} onCancel={() => setDeleteId(null)} loading={deleting} confirmLabel="Delete" />
    </section>
  );
}
