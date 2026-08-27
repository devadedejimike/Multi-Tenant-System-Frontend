import { useState } from 'react';
import toast from 'react-hot-toast';
import { Megaphone, Plus, Pencil, Trash2 } from 'lucide-react';
import { announcementApi } from '../../lib/services';
import { useAuth } from '../../context/AuthContext';
import type { Announcement } from '../../lib/types';
import { useApi } from '../../hooks/useApi';
import { useSearch } from '../../hooks/useSearch';
import { PageHeader, ConfirmDialog, EmptyState } from '../../components/ui/Feedback';
import { Card } from '../../components/ui/Card';
import { SearchInput } from '../../components/ui/DataTable';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { Input, Textarea } from '../../components/ui/Input';
import { relativeTime, getId } from '../../lib/utils';

interface FormState { title: string; message: string; }

export function ExecAnnouncements() {
  const { user } = useAuth();
  const deptId = getId(user?.department);
  const { data, loading, refetch } = useApi<Announcement[]>(() => announcementApi.list(), []);
  const search = useSearch<Announcement>(data, (a, q) => a.title.toLowerCase().includes(q) || a.message.toLowerCase().includes(q));
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Announcement | null>(null);
  const [form, setForm] = useState<FormState>({ title: '', message: '' });
  const [saving, setSaving] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  const openCreate = () => { setEditing(null); setForm({ title: '', message: '' }); setModalOpen(true); };
  const openEdit = (a: Announcement) => { setEditing(a); setForm({ title: a.title, message: a.message }); setModalOpen(true); };

  const save = async () => {
    setSaving(true);
    try {
      if (editing) { await announcementApi.update(editing._id, form); toast.success('Announcement updated'); }
      else { await announcementApi.create({ ...form, departmentId: deptId }); toast.success('Announcement posted'); }
      setModalOpen(false); refetch();
    } catch (err) { const axiosErr = err as { response?: { data?: { error?: string } } }; toast.error(axiosErr.response?.data?.error || 'Save failed'); }
    finally { setSaving(false); }
  };

  const confirmDelete = async () => {
    if (!deleteId) return;
    setDeleting(true);
    try { await announcementApi.remove(deleteId); toast.success('Announcement deleted'); setDeleteId(null); refetch(); }
    catch (err) { const axiosErr = err as { response?: { data?: { error?: string } } }; toast.error(axiosErr.response?.data?.error || 'Delete failed'); }
    finally { setDeleting(false); }
  };

  return (
    <section>
      <PageHeader title="Announcements" subtitle="Post and manage departmental announcements" action={<Button leftIcon={<Plus className="h-4 w-4" />} onClick={openCreate}>New Announcement</Button>} />
      <Card className="p-4 mb-4"><SearchInput value={search.query} onChange={(v) => { search.setQuery(v); search.setPage(1); }} placeholder="Search announcements..." /></Card>
      {(data || []).length === 0 && !loading ? (
        <EmptyState icon={<Megaphone className="h-6 w-6" />} title="No announcements" description="Post your first departmental announcement." action={<Button onClick={openCreate}>New Announcement</Button>} />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {search.rows.map((a) => (
            <Card key={a._id} className="p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2"><Megaphone className="h-5 w-5 text-blue-600" /><h3 className="text-sm font-semibold text-gray-900">{a.title}</h3></div>
                <div className="flex items-center gap-1">
                  <button onClick={() => openEdit(a)} className="rounded-lg p-1 text-gray-400 hover:bg-blue-50 hover:text-blue-600"><Pencil className="h-4 w-4" /></button>
                  <button onClick={() => setDeleteId(a._id)} className="rounded-lg p-1 text-gray-400 hover:bg-rose-50 hover:text-rose-600"><Trash2 className="h-4 w-4" /></button>
                </div>
              </div>
              <p className="mt-3 text-sm text-gray-600 leading-relaxed">{a.message}</p>
              <p className="mt-4 text-xs text-gray-400">{relativeTime(a.createdAt)}</p>
            </Card>
          ))}
        </div>
      )}
      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Announcement' : 'New Announcement'}
        footer={<><Button variant="outline" onClick={() => setModalOpen(false)}>Cancel</Button><Button onClick={save} loading={saving}>{editing ? 'Save Changes' : 'Post'}</Button></>}>
        <div className="space-y-4">
          <Input label="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="e.g. Welcome to the new session" />
          <Textarea label="Message" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Write your announcement..." className="min-h-[120px]" />
        </div>
      </Modal>
      <ConfirmDialog open={!!deleteId} title="Delete Announcement" message="This will permanently remove the announcement." onConfirm={confirmDelete} onCancel={() => setDeleteId(null)} loading={deleting} confirmLabel="Delete" />
    </section>
  );
}
