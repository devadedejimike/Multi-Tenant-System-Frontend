import { Link } from 'react-router-dom';
import { BookOpen, CreditCard, Wallet, Receipt, Megaphone } from 'lucide-react';
import { useApi } from '../../hooks/useApi';
import { reportApi, dueApi, paymentApi, announcementApi } from '../../lib/services';
import { useAuth } from '../../context/AuthContext';
import type { ReportSummary, Due, Payment, Announcement } from '../../lib/types';
import { StatCard } from '../../components/ui/StatCard';
import { Card, CardHeader, CardBody } from '../../components/ui/Card';
import { PageHeader } from '../../components/ui/Feedback';
import { Button } from '../../components/ui/Button';
import { PaymentStatusBadge } from '../../components/ui/StatusBadges';
import { formatCurrency, formatDate, relativeTime } from '../../lib/utils';

export function StudentDashboard() {
  const { user } = useAuth();
  const { data: summary } = useApi<ReportSummary>(() => reportApi.summary(), []);
  const { data: dues } = useApi<Due[]>(() => dueApi.list(), []);
  const { data: payments } = useApi<Payment[]>(() => paymentApi.list(), []);
  const { data: announcements } = useApi<Announcement[]>(() => announcementApi.list(), []);

  const pendingDues = (dues || []).filter((d) => {
    const paid = (payments || []).some((p) => p.due === d._id || (typeof p.due === 'object' && p.due._id === d._id) && p.status !== 'rejected');
    return !paid;
  });

  return (
    <div>
      <PageHeader title="Dashboard" subtitle={user ? `Welcome back, ${user.firstName}` : 'Welcome back'} />
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Available Dues" value={dues?.length ?? 0} icon={<BookOpen className="h-5 w-5" />} tone="blue" />
        <StatCard label="Payments Made" value={summary?.totalPayments ?? 0} icon={<CreditCard className="h-5 w-5" />} tone="teal" />
        <StatCard label="Total Paid" value={summary?.totalRevenue ?? 0} icon={<Wallet className="h-5 w-5" />} tone="green" isCurrency />
        <StatCard label="Pending" value={summary?.pendingPayments ?? 0} icon={<Receipt className="h-5 w-5" />} tone="amber" />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader title="Outstanding Dues" subtitle="Dues you still need to pay" action={<Link to="/student/dues"><Button variant="outline" size="sm">View all</Button></Link>} />
          <CardBody className="p-0">
            <div className="divide-y divide-gray-50">
              {pendingDues.slice(0, 5).map((d) => (
                <div key={d._id} className="flex items-center justify-between px-5 py-3">
                  <div><p className="text-sm font-medium text-gray-900">{d.title}</p><p className="text-xs text-gray-500">{d.session} · Due {formatDate(d.deadline)}</p></div>
                  <span className="text-sm font-semibold text-gray-900">{formatCurrency(d.amount)}</span>
                </div>
              ))}
              {pendingDues.length === 0 && <p className="px-5 py-8 text-center text-sm text-gray-400">All dues paid!</p>}
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardHeader title="Recent Payments" subtitle="Your latest transactions" action={<Link to="/student/payments"><Button variant="outline" size="sm">View all</Button></Link>} />
          <CardBody className="p-0">
            <div className="divide-y divide-gray-50">
              {(payments || []).slice(0, 5).map((p) => (
                <div key={p._id} className="flex items-center justify-between px-5 py-3">
                  <div><p className="text-sm font-medium text-gray-900">{p.receiptNumber}</p><p className="text-xs text-gray-500">{formatDate(p.paymentDate)}</p></div>
                  <div className="flex items-center gap-3"><span className="text-sm font-semibold text-gray-900">{formatCurrency(p.amount)}</span><PaymentStatusBadge status={p.status} /></div>
                </div>
              ))}
              {(!payments || payments.length === 0) && <p className="px-5 py-8 text-center text-sm text-gray-400">No payments yet</p>}
            </div>
          </CardBody>
        </Card>
      </div>

      <div className="mt-6">
        <Card>
          <CardHeader title="Latest Announcements" subtitle="From your department" action={<Link to="/student/announcements"><Button variant="outline" size="sm">View all</Button></Link>} />
          <CardBody>
            <div className="space-y-4">
              {(announcements || []).slice(0, 3).map((a) => (
                <div key={a._id} className="flex gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600"><Megaphone className="h-4 w-4" /></div>
                  <div><p className="text-sm font-medium text-gray-900">{a.title}</p><p className="text-sm text-gray-600 mt-0.5 line-clamp-2">{a.message}</p><p className="text-xs text-gray-400 mt-1">{relativeTime(a.createdAt)}</p></div>
                </div>
              ))}
              {(!announcements || announcements.length === 0) && <p className="text-center text-sm text-gray-400 py-4">No announcements</p>}
            </div>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
