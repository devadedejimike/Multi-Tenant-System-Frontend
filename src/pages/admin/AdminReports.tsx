import { FileBarChart, Download, TrendingUp, Wallet, CreditCard, GraduationCap } from 'lucide-react';
import { reportApi } from '../../lib/services';
import type { ReportSummary, RevenuePoint, OutstandingDue } from '../../lib/types';
import { useApi } from '../../hooks/useApi';
import { PageHeader } from '../../components/ui/Feedback';
import { Card, CardHeader, CardBody } from '../../components/ui/Card';
import { StatCard } from '../../components/ui/StatCard';
import { RevenueAreaChart } from '../../components/charts/DashboardCharts';
import { Button } from '../../components/ui/Button';
import { formatCurrency, formatDate, downloadFile } from '../../lib/utils';

export function AdminReports() {
  const { data: summary } = useApi<ReportSummary>(() => reportApi.summary(), []);
  const { data: revenue } = useApi<RevenuePoint[]>(() => reportApi.revenue(), []);
  const { data: outstanding } = useApi<OutstandingDue[]>(() => reportApi.outstandingDues(), []);

  const exportReport = () => {
    const data = { summary, revenue, outstanding, generatedAt: new Date().toISOString() };
    downloadFile('departmental-report.json', JSON.stringify(data, null, 2), 'application/json');
  };

  return (
    <section>
      <PageHeader title="Reports" subtitle="Platform-wide analytics and downloadable reports" action={<Button variant="outline" leftIcon={<Download className="h-4 w-4" />} onClick={exportReport}>Export JSON</Button>} />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 mb-6">
        <StatCard label="Total Revenue" value={summary?.totalRevenue ?? 0} icon={<Wallet className="h-5 w-5" />} tone="green" isCurrency />
        <StatCard label="Total Payments" value={summary?.totalPayments ?? 0} icon={<CreditCard className="h-5 w-5" />} tone="blue" />
        <StatCard label="Verified" value={summary?.verifiedPayments ?? 0} icon={<TrendingUp className="h-5 w-5" />} tone="teal" />
        <StatCard label="Outstanding" value={summary?.outstandingDues ?? 0} icon={<GraduationCap className="h-5 w-5" />} tone="rose" isCurrency />
      </div>

      <Card className="mb-6"><CardHeader title="Revenue Trend" subtitle="Last 6 months" /><CardBody>{revenue && <RevenueAreaChart data={revenue} />}</CardBody></Card>

      <Card>
        <CardHeader title="Outstanding Dues" subtitle="Students with unpaid departmental dues" />
        <CardBody className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="bg-gray-50 border-b border-gray-100 text-left">
                <th className="px-5 py-3 font-semibold text-gray-600">Student</th>
                <th className="px-5 py-3 font-semibold text-gray-600">Matric No.</th>
                <th className="px-5 py-3 font-semibold text-gray-600">Due</th>
                <th className="px-5 py-3 font-semibold text-gray-600">Session</th>
                <th className="px-5 py-3 font-semibold text-gray-600">Amount</th>
              </tr></thead>
              <tbody className="divide-y divide-gray-50">
                {(outstanding || []).map((o, i) => (
                  <tr key={i} className="hover:bg-gray-50">
                    <td className="px-5 py-3 font-medium text-gray-900">{o.student.firstName} {o.student.lastName}</td>
                    <td className="px-5 py-3 text-gray-600">{o.student.matricNumber}</td>
                    <td className="px-5 py-3 text-gray-600">{o.due.title}</td>
                    <td className="px-5 py-3 text-gray-600">{o.due.session}</td>
                    <td className="px-5 py-3 font-medium text-gray-900">{formatCurrency(o.amount)}</td>
                  </tr>
                ))}
                {(!outstanding || outstanding.length === 0) && <tr><td colSpan={5} className="px-5 py-8 text-center text-gray-400">No outstanding dues</td></tr>}
              </tbody>
            </table>
          </div>
        </CardBody>
      </Card>
    </section>
  );
}

void FileBarChart; void formatDate;
