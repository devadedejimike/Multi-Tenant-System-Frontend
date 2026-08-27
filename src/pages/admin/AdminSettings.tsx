import { useState } from 'react';
import toast from 'react-hot-toast';
import { Plus, Check, Trash2, Calendar } from 'lucide-react';
import { sessionApi } from '../../lib/services';
import { authApi } from '../../lib/services';
import type { AcademicSession } from '../../lib/types';
import { useApi } from '../../hooks/useApi';
import { useAuth } from '../../context/AuthContext';
import { PageHeader, ConfirmDialog } from '../../components/ui/Feedback';
import { Card, CardHeader, CardBody } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Badge } from '../../components/ui/Badge';
import { Avatar } from '../../components/ui/Avatar';
import { formatDate } from '../../lib/utils';

export function AdminSettings() {
  const { user } = useAuth();
  const { data: sessions, refetch } = useApi<AcademicSession[]>(() => sessionApi.list(), []);
  const [newSession, setNewSession] = useState('');
  const [adding, setAdding] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  const addSession = async () => {
    if (!newSession.trim()) return;
    setAdding(true);
    try { await sessionApi.create(newSession); toast.success('Session created'); setNewSession(''); refetch(); }
    catch (err) { const axiosErr = err as { response?: { data?: { error?: string } } }; toast.error(axiosErr.response?.data?.error || 'Create failed'); }
    finally { setAdding(false); }
  };

  const activate = async (id: string) => {
    try { await sessionApi.activate(id); toast.success('Session activated'); refetch(); }
    catch (err) { const axiosErr = err as { response?: { data?: { error?: string } } }; toast.error(axiosErr.response?.data?.error || 'Failed'); }
  };

  const confirmDelete = async () => {
    if (!deleteId) return;
    setDeleting(true);
    try { await sessionApi.remove(deleteId); toast.success('Session deleted'); setDeleteId(null); refetch(); }
    catch (err) { const axiosErr = err as { response?: { data?: { error?: string } } }; toast.error(axiosErr.response?.data?.error || 'Delete failed'); }
    finally { setDeleting(false); }
  };

  return (
    <section>
      <PageHeader title="Settings" subtitle="Manage academic sessions and your account" />

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader title="Academic Sessions" subtitle="Create and manage academic sessions" />
          <CardBody>
            <div className="flex gap-2 mb-4">
              <Input value={newSession} onChange={(e) => setNewSession(e.target.value)} placeholder="e.g. 2025/2026" />
              <Button leftIcon={<Plus className="h-4 w-4" />} onClick={addSession} loading={adding}>Add</Button>
            </div>
            <div className="space-y-2">
              {(sessions || []).map((s) => (
                <div key={s._id} className="flex items-center justify-between rounded-lg border border-gray-200 p-3">
                  <div className="flex items-center gap-3">
                    <Calendar className="h-4 w-4 text-gray-400" />
                    <div><p className="text-sm font-medium text-gray-900">{s.name}</p><p className="text-xs text-gray-400">{formatDate(s.createdAt)}</p></div>
                  </div>
                  <div className="flex items-center gap-2">
                    {s.isActive ? <Badge tone="green">Active</Badge> : (
                      <Button size="sm" variant="outline" leftIcon={<Check className="h-3.5 w-3.5" />} onClick={() => activate(s._id)}>Activate</Button>
                    )}
                    {!s.isActive && <button onClick={() => setDeleteId(s._id)} className="rounded-lg p-1.5 text-gray-400 hover:bg-rose-50 hover:text-rose-600"><Trash2 className="h-4 w-4" /></button>}
                  </div>
                </div>
              ))}
              {(!sessions || sessions.length === 0) && <p className="text-center text-sm text-gray-400 py-6">No sessions yet</p>}
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardHeader title="Account Information" subtitle="Your super admin profile" />
          <CardBody>
            {user && (
              <div className="flex items-center gap-4 mb-6">
                <Avatar name={`${user.firstName} ${user.lastName}`} first={user.firstName} last={user.lastName} size="lg" />
                <div><p className="text-base font-semibold text-gray-900">{user.firstName} {user.lastName}</p><p className="text-sm text-gray-500">{user.email}</p><Badge tone="indigo" className="mt-1">Super Admin</Badge></div>
              </div>
            )}
            <div className="space-y-3">
              <div className="flex justify-between border-b border-gray-100 pb-2"><span className="text-sm text-gray-500">Matric/Staff ID</span><span className="text-sm font-medium text-gray-900">{user?.matricNumber}</span></div>
              <div className="flex justify-between border-b border-gray-100 pb-2"><span className="text-sm text-gray-500">Phone</span><span className="text-sm font-medium text-gray-900">{user?.phone || '-'}</span></div>
              <div className="flex justify-between"><span className="text-sm text-gray-500">Joined</span><span className="text-sm font-medium text-gray-900">{formatDate(user?.createdAt || '')}</span></div>
            </div>
          </CardBody>
        </Card>
      </div>

      <ConfirmDialog open={!!deleteId} title="Delete Session" message="Are you sure you want to delete this academic session?" onConfirm={confirmDelete} onCancel={() => setDeleteId(null)} loading={deleting} confirmLabel="Delete" />
    </section>
  );
}

void authApi;
