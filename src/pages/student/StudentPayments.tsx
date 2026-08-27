import { CreditCard, Download } from 'lucide-react';
import { paymentApi } from '../../lib/services';
import type { Payment } from '../../lib/types';
import { useApi } from '../../hooks/useApi';
import { useSearch } from '../../hooks/useSearch';
import { PageHeader, EmptyState } from '../../components/ui/Feedback';
import { Card } from '../../components/ui/Card';
import { DataTable, SearchInput } from '../../components/ui/DataTable';
import { Button } from '../../components/ui/Button';
import { PaymentStatusBadge } from '../../components/ui/StatusBadges';
import { formatCurrency, formatDate } from '../../lib/utils';
import { downloadReceipt } from '../../lib/receipt';

export function StudentPayments() {
  const { data, loading } = useApi<Payment[]>(() => paymentApi.list(), []);
  const search = useSearch<Payment>(data, (p, q) => p.receiptNumber.toLowerCase().includes(q) || p.paymentReference.toLowerCase().includes(q));

  const dueTitle = (p: Payment) => typeof p.due === 'object' ? p.due.title : '-';

  return (
    <section>
      <PageHeader title="Payment History" subtitle="Your complete payment records" />
      <Card className="p-4 mb-4"><SearchInput value={search.query} onChange={(v) => { search.setQuery(v); search.setPage(1); }} placeholder="Search by receipt or reference..." /></Card>
      <DataTable<Payment>
        columns={[
          { key: 'receiptNumber', header: 'Receipt No.' },
          { key: 'due', header: 'Due', render: (p) => <span className="text-gray-700">{dueTitle(p)}</span> },
          { key: 'amount', header: 'Amount', render: (p) => <span className="font-medium text-gray-900">{formatCurrency(p.amount)}</span> },
          { key: 'paymentMethod', header: 'Method', render: (p) => <span className="text-gray-600 capitalize">{p.paymentMethod.replace('_', ' ')}</span> },
          { key: 'status', header: 'Status', render: (p) => <PaymentStatusBadge status={p.status} /> },
          { key: 'paymentDate', header: 'Date', render: (p) => formatDate(p.paymentDate) },
          { key: 'actions', header: 'Receipt', render: (p) => p.status === 'verified' ? <Button size="sm" variant="ghost" leftIcon={<Download className="h-3.5 w-3.5" />} onClick={() => downloadReceipt(p)}>Download</Button> : <span className="text-xs text-gray-400">-</span> },
        ]}
        rows={search.rows} loading={loading} total={search.total} page={search.page} pageSize={8} onPageChange={search.setPage} rowKey={(p) => p._id}
        empty={<EmptyState icon={<CreditCard className="h-6 w-6" />} title="No payments yet" description="Your payment history will appear here once you start paying dues." />}
      />
    </section>
  );
}
