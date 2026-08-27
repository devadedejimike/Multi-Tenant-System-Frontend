import { useState } from 'react';
import toast from 'react-hot-toast';
import { UserCircle, Save, Lock } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { authApi } from '../../lib/services';
import { PageHeader } from '../../components/ui/Feedback';
import { Card, CardHeader, CardBody } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Avatar } from '../../components/ui/Avatar';
import { RoleBadge } from '../../components/ui/StatusBadges';
import { getId } from '../../lib/utils';

export function ProfilePage() {
  const { user, refresh } = useAuth();
  const [firstName, setFirstName] = useState(user?.firstName || '');
  const [lastName, setLastName] = useState(user?.lastName || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [saving, setSaving] = useState(false);
  const [oldPwd, setOldPwd] = useState('');
  const [newPwd, setNewPwd] = useState('');
  const [changingPwd, setChangingPwd] = useState(false);

  const saveProfile = async () => {
    setSaving(true);
    try { await authApi.updateProfile({ firstName, lastName, phone }); toast.success('Profile updated'); refresh(); }
    catch (err) { const axiosErr = err as { response?: { data?: { error?: string } } }; toast.error(axiosErr.response?.data?.error || 'Update failed'); }
    finally { setSaving(false); }
  };

  const changePwd = async () => {
    if (newPwd.length < 8) { toast.error('New password must be at least 8 characters'); return; }
    setChangingPwd(true);
    try { await authApi.changePassword(oldPwd, newPwd); toast.success('Password changed'); setOldPwd(''); setNewPwd(''); }
    catch (err) { const axiosErr = err as { response?: { data?: { error?: string } } }; toast.error(axiosErr.response?.data?.error || 'Password change failed'); }
    finally { setChangingPwd(false); }
  };

  if (!user) return null;
  const deptId = getId(user.department);

  return (
    <section>
      <PageHeader title="Profile" subtitle="Manage your account and password" />
      <div className="grid gap-6 lg:grid-cols-3">
        <Card>
          <CardHeader title="Account" />
          <CardBody>
            <div className="flex flex-col items-center text-center">
              <Avatar name={`${user.firstName} ${user.lastName}`} first={user.firstName} last={user.lastName} size="lg" className="mb-3" />
              <p className="text-base font-semibold text-gray-900">{user.firstName} {user.lastName}</p>
              <p className="text-sm text-gray-500">{user.email}</p>
              <div className="mt-2"><RoleBadge role={user.role} /></div>
              {deptId && <p className="mt-2 text-xs text-gray-400">Department ID: {deptId}</p>}
            </div>
          </CardBody>
        </Card>
        <Card className="lg:col-span-2">
          <CardHeader title="Edit Profile" />
          <CardBody>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <Input label="First Name" value={firstName} onChange={(e) => setFirstName(e.target.value)} leftIcon={<UserCircle className="h-4 w-4" />} />
                <Input label="Last Name" value={lastName} onChange={(e) => setLastName(e.target.value)} leftIcon={<UserCircle className="h-4 w-4" />} />
              </div>
              <Input label="Email" value={user.email} disabled />
              <Input label="Phone" value={phone} onChange={(e) => setPhone(e.target.value)} />
              <Button leftIcon={<Save className="h-4 w-4" />} onClick={saveProfile} loading={saving}>Save Changes</Button>
            </div>
          </CardBody>
        </Card>
      </div>
      <Card className="mt-6">
        <CardHeader title="Change Password" subtitle="Update your password" />
        <CardBody>
          <div className="grid gap-4 sm:grid-cols-2 max-w-lg">
            <Input label="Current Password" type="password" value={oldPwd} onChange={(e) => setOldPwd(e.target.value)} leftIcon={<Lock className="h-4 w-4" />} />
            <Input label="New Password" type="password" value={newPwd} onChange={(e) => setNewPwd(e.target.value)} leftIcon={<Lock className="h-4 w-4" />} />
            <div className="sm:col-span-2"><Button onClick={changePwd} loading={changingPwd}>Change Password</Button></div>
          </div>
        </CardBody>
      </Card>
    </section>
  );
}
