import { Receipt as ReceiptIcon, Download, Eye } from 'lucide-react';
import { paymentApi } from '../../lib/services';
import type { Payment } from '../../lib/types';
import { useApi } from '../../hooks/useApi';
import { useSearch } from '../../hooks/useSearch';
import { useState } from 'react';
import { PageHeader, EmptyState } from '../../components/ui/Feedback';
import { Card } from '../../components/ui/Card';
import { DataTable, SearchInput } from '../../components/ui/DataTable';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { PaymentStatusBadge } from '../../components/ui/StatusBadges';
import { formatCurrency, formatDate, getName } from '../../lib/utils';
import { downloadReceipt, buildReceiptHTML } from '../../lib/receipt';

export function StudentReceipts() {
  const { data, loading } = useApi<Payment[]>(() => paymentApi.list({ status: 'verified' }), []);
  const search = useSearch<Payment>(data, (p, q) => p.receiptNumber.toLowerCase().includes(q) || p.paymentReference.toLowerCase().includes(q));
  const [view, setView] = useState<Payment | null>(null);

  const dueTitle = (p: Payment) => typeof p.due === 'object' ? p.due.title : '-';

  return (
    <section>
      <PageHeader title="Receipts" subtitle="Download your verified payment receipts" />
      <Card className="p-4 mb-4"><SearchInput value={search.query} onChange={(v) => { search.setQuery(v); search.setPage(1); }} placeholder="Search receipts..." /></Card>
      <DataTable<Payment>
        columns={[
          { key: 'receiptNumber', header: 'Receipt No.' },
          { key: 'due', header: 'Due', render: (p) => <span className="text-gray-700">{dueTitle(p)}</span> },
          { key: 'amount', header: 'Amount', render: (p) => <span className="font-medium text-gray-900">{formatCurrency(p.amount)}</span> },
          { key: 'paymentMethod', header: 'Method', render: (p) => <span className="text-gray-600 capitalize">{p.paymentMethod.replace('_', ' ')}</span> },
          { key: 'paymentDate', header: 'Date', render: (p) => formatDate(p.paymentDate) },
          { key: 'actions', header: 'Actions', render: (p) => (
            <div className="flex items-center gap-1">
              <button onClick={() => setView(p)} className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-700" title="Preview"><Eye className="h-4 w-4" /></button>
              <button onClick={() => downloadReceipt(p)} className="rounded-lg p-1.5 text-gray-400 hover:bg-blue-50 hover:text-blue-600" title="Download"><Download className="h-4 w-4" /></button>
            </div>
          ) },
        ]}
        rows={search.rows} loading={loading} total={search.total} page={search.page} pageSize={8} onPageChange={search.setPage} rowKey={(p) => p._id}
        empty={<EmptyState icon={<ReceiptIcon className="h-6 w-6" />} title="No receipts available" description="Your verified payment receipts will appear here." />}
      />
      <Modal open={!!view} onClose={() => setView(null)} title={`Receipt ${view?.receiptNumber || ''}`} size="md"
        footer={
          <>
            <Button variant="outline" onClick={() => setView(null)}>Close</Button>
            {view && <Button onClick={() => downloadReceipt(view)} leftIcon={<Download className="h-4 w-4" />}>Download</Button>}
          </>
        }>
        {view && (
          <div className="space-y-3">
            <div className="flex justify-between"><span className="text-gray-500">Student</span><span className="font-medium">{getName(view.student)}</span></div>
            <div className="flex justify-between"><span className="text-gray-500">Receipt No.</span><span className="font-medium">{view.receiptNumber}</span></div>
            <div className="flex justify-between"><span className="text-gray-500">Reference</span><span className="font-medium">{view.paymentReference}</span></div>
            <div className="flex justify-between"><span className="text-gray-500">Due</span><span className="font-medium">{dueTitle(view)}</span></div>
            <div className="flex justify-between"><span className="text-gray-500">Amount</span><span className="font-medium">{formatCurrency(view.amount)}</span></div>
            <div className="flex justify-between"><span className="text-gray-500">Method</span><span className="font-medium capitalize">{view.paymentMethod.replace('_', ' ')}</span></div>
            <div className="flex justify-between"><span className="text-gray-500">Date</span><span className="font-medium">{formatDate(view.paymentDate)}</span></div>
            <div className="flex justify-between"><span className="text-gray-500">Status</span><PaymentStatusBadge status={view.status} /></div>
          </div>
        )}
      </Modal>
    </section>
  );
}

void buildReceiptHTML;
