import { Link } from 'react-router-dom';
import { GraduationCap, BookOpen, CreditCard, Wallet, Clock } from 'lucide-react';
import { useApi } from '../../hooks/useApi';
import { reportApi } from '../../lib/services';
import { useAuth } from '../../context/AuthContext';
import type { ReportSummary, RevenuePoint } from '../../lib/types';
import { StatCard } from '../../components/ui/StatCard';
import { Card, CardHeader, CardBody } from '../../components/ui/Card';
import { RevenueAreaChart, PaymentsBarChart } from '../../components/charts/DashboardCharts';
import { PaymentStatusBadge } from '../../components/ui/StatusBadges';
import { Avatar } from '../../components/ui/Avatar';
import { PageHeader } from '../../components/ui/Feedback';
import { Button } from '../../components/ui/Button';
import { formatCurrency, getName } from '../../lib/utils';

export function ExecDashboard() {
  const { user } = useAuth();
  const { data: summary } = useApi<ReportSummary>(() => reportApi.summary(), []);
  const { data: revenue } = useApi<RevenuePoint[]>(() => reportApi.revenue(), []);

  return (
    <div>
      <PageHeader title="Dashboard" subtitle={user ? `Welcome back, ${user.firstName}` : 'Welcome back'} />
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-5">
        <StatCard label="Students" value={summary?.totalStudents ?? 0} icon={<GraduationCap className="h-5 w-5" />} tone="blue" />
        <StatCard label="Dues" value={summary?.totalDues ?? 0} icon={<BookOpen className="h-5 w-5" />} tone="indigo" />
        <StatCard label="Payments" value={summary?.totalPayments ?? 0} icon={<CreditCard className="h-5 w-5" />} tone="teal" />
        <StatCard label="Pending" value={summary?.pendingPayments ?? 0} icon={<Clock className="h-5 w-5" />} tone="amber" />
        <StatCard label="Revenue" value={summary?.totalRevenue ?? 0} icon={<Wallet className="h-5 w-5" />} tone="green" isCurrency />
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card><CardHeader title="Revenue Trend" subtitle="Your department - last 6 months" /><CardBody>{revenue && <RevenueAreaChart data={revenue} />}</CardBody></Card>
        <Card><CardHeader title="Payment Volume" subtitle="Monthly payment count" /><CardBody>{revenue && <PaymentsBarChart data={revenue} />}</CardBody></Card>
      </div>
      <div className="mt-6">
        <Card>
          <CardHeader title="Recent Payments" subtitle="Latest transactions in your department" action={<Link to="/exec/payments"><Button variant="outline" size="sm">View all</Button></Link>} />
          <CardBody className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead><tr className="bg-gray-50 border-b border-gray-100 text-left">
                  <th className="px-5 py-3 font-semibold text-gray-600">Student</th>
                  <th className="px-5 py-3 font-semibold text-gray-600">Receipt</th>
                  <th className="px-5 py-3 font-semibold text-gray-600">Amount</th>
                  <th className="px-5 py-3 font-semibold text-gray-600">Status</th>
                </tr></thead>
                <tbody className="divide-y divide-gray-50">
                  {(summary?.recentPayments || []).map((p) => (
                    <tr key={p._id} className="hover:bg-gray-50">
                      <td className="px-5 py-3"><div className="flex items-center gap-2"><Avatar name={getName(p.student as string)} size="sm" /><span className="text-gray-700">{getName(p.student as string)}</span></div></td>
                      <td className="px-5 py-3 text-gray-600">{p.receiptNumber}</td>
                      <td className="px-5 py-3 font-medium text-gray-900">{formatCurrency(p.amount)}</td>
                      <td className="px-5 py-3"><PaymentStatusBadge status={p.status} /></td>
                    </tr>
                  ))}
                  {(!summary?.recentPayments || summary.recentPayments.length === 0) && <tr><td colSpan={4} className="px-5 py-8 text-center text-gray-400">No payments yet</td></tr>}
                </tbody>
              </table>
            </div>
          </CardBody>
        </Card>
      </div>
      <div className="mt-6"><Card><CardHeader title="Quick Actions" /><CardBody>
        <div className="flex flex-wrap gap-3">
          <Link to="/exec/dues"><Button variant="outline" leftIcon={<BookOpen className="h-4 w-4" />}>Manage Dues</Button></Link>
          <Link to="/exec/payments"><Button variant="outline" leftIcon={<CreditCard className="h-4 w-4" />}>Verify Payments</Button></Link>
          <Link to="/exec/announcements"><Button variant="outline">Post Announcement</Button></Link>
          <Link to="/exec/reports"><Button variant="outline">View Reports</Button></Link>
        </div>
      </CardBody></Card></div>
    </div>
  );
}
