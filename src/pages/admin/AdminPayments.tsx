import { CreditCard, CheckCircle, XCircle, Eye } from 'lucide-react';
import { paymentApi } from '../../lib/services';
import type { Payment } from '../../lib/types';
import { useApi } from '../../hooks/useApi';
import { useSearch } from '../../hooks/useSearch';
import { PageHeader, EmptyState, ConfirmDialog } from '../../components/ui/Feedback';
import { Card } from '../../components/ui/Card';
import { DataTable, SearchInput } from '../../components/ui/DataTable';
import { Button } from '../../components/ui/Button';
import { PaymentStatusBadge } from '../../components/ui/StatusBadges';
import { Avatar } from '../../components/ui/Avatar';
import { formatCurrency, formatDate, getName, getId } from '../../lib/utils';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { Modal } from '../../components/ui/Modal';
import { Textarea } from '../../components/ui/Input';
import { downloadReceipt } from '../../lib/receipt';

export function AdminPayments() {
  const { data, loading, refetch } = useApi<Payment[]>(() => paymentApi.list(), []);
  const search = useSearch<Payment>(data, (p, q) => {
    const student = typeof p.student === 'object' ? `${p.student.firstName} ${p.student.lastName}` : '';
    return student.toLowerCase().includes(q) || p.receiptNumber.toLowerCase().includes(q) || p.paymentReference.toLowerCase().includes(q);
  });
  const [rejectId, setRejectId] = useState<string | null>(null);
  const [rejectNote, setRejectNote] = useState('');
  const [rejecting, setRejecting] = useState(false);
  const [viewPayment, setViewPayment] = useState<Payment | null>(null);

  const verify = async (id: string) => {
    try { await paymentApi.verify(id); toast.success('Payment verified'); refetch(); }
    catch (err) { const axiosErr = err as { response?: { data?: { error?: string } } }; toast.error(axiosErr.response?.data?.error || 'Verify failed'); }
  };

  const confirmReject = async () => {
    if (!rejectId) return;
    setRejecting(true);
    try { await paymentApi.reject(rejectId, rejectNote); toast.success('Payment rejected'); setRejectId(null); setRejectNote(''); refetch(); }
    catch (err) { const axiosErr = err as { response?: { data?: { error?: string } } }; toast.error(axiosErr.response?.data?.error || 'Reject failed'); }
    finally { setRejecting(false); }
  };

  return (
    <section>
      <PageHeader title="Payments" subtitle="All payments across every department" />
      <Card className="p-4 mb-4"><SearchInput value={search.query} onChange={(v) => { search.setQuery(v); search.setPage(1); }} placeholder="Search payments..." /></Card>
      <DataTable<Payment>
        columns={[
          { key: 'student', header: 'Student', render: (p) => {
            const s = typeof p.student === 'object' ? p.student : null;
            return <div className="flex items-center gap-3"><Avatar name={s ? `${s.firstName} ${s.lastName}` : '?'} first={s?.firstName} last={s?.lastName} size="sm" /><div><p className="font-medium text-gray-900">{s ? `${s.firstName} ${s.lastName}` : '-'}</p><p className="text-xs text-gray-500">{s?.matricNumber || '-'}</p></div></div>;
          } },
          { key: 'receiptNumber', header: 'Receipt' },
          { key: 'amount', header: 'Amount', render: (p) => <span className="font-medium text-gray-900">{formatCurrency(p.amount)}</span> },
          { key: 'paymentMethod', header: 'Method', render: (p) => <span className="text-gray-600 capitalize">{p.paymentMethod.replace('_', ' ')}</span> },
          { key: 'status', header: 'Status', render: (p) => <PaymentStatusBadge status={p.status} /> },
          { key: 'paymentDate', header: 'Date', render: (p) => formatDate(p.paymentDate) },
          { key: 'actions', header: 'Actions', render: (p) => (
            <div className="flex items-center gap-1">
              <button onClick={() => setViewPayment(p)} className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-700" title="View"><Eye className="h-4 w-4" /></button>
              {p.status === 'pending' && (
                <>
                  <button onClick={() => verify(p._id)} className="rounded-lg p-1.5 text-gray-400 hover:bg-emerald-50 hover:text-emerald-600" title="Verify"><CheckCircle className="h-4 w-4" /></button>
                  <button onClick={() => { setRejectId(p._id); setRejectNote(''); }} className="rounded-lg p-1.5 text-gray-400 hover:bg-rose-50 hover:text-rose-600" title="Reject"><XCircle className="h-4 w-4" /></button>
                </>
              )}
            </div>
          ) },
        ]}
        rows={search.rows} loading={loading} total={search.total} page={search.page} pageSize={8} onPageChange={search.setPage} rowKey={(p) => p._id}
        empty={<EmptyState icon={<CreditCard className="h-6 w-6" />} title="No payments found" description="Payments will appear here once students start paying dues." />}
      />

      <Modal open={!!viewPayment} onClose={() => setViewPayment(null)} title={`Payment ${viewPayment?.receiptNumber || ''}`} size="md"
        footer={<><Button variant="outline" onClick={() => setViewPayment(null)}>Close</Button>{viewPayment && <Button onClick={() => downloadReceipt(viewPayment)}>Download Receipt</Button>}</>}>
        {viewPayment && (
          <div className="space-y-3">
            <div className="flex justify-between"><span className="text-gray-500">Student</span><span className="font-medium">{getName(viewPayment.student)}</span></div>
            <div className="flex justify-between"><span className="text-gray-500">Receipt No.</span><span className="font-medium">{viewPayment.receiptNumber}</span></div>
            <div className="flex justify-between"><span className="text-gray-500">Reference</span><span className="font-medium">{viewPayment.paymentReference}</span></div>
            <div className="flex justify-between"><span className="text-gray-500">Amount</span><span className="font-medium">{formatCurrency(viewPayment.amount)}</span></div>
            <div className="flex justify-between"><span className="text-gray-500">Method</span><span className="font-medium capitalize">{viewPayment.paymentMethod.replace('_', ' ')}</span></div>
            <div className="flex justify-between"><span className="text-gray-500">Date</span><span className="font-medium">{formatDate(viewPayment.paymentDate)}</span></div>
            <div className="flex justify-between"><span className="text-gray-500">Status</span><PaymentStatusBadge status={viewPayment.status} /></div>
            {viewPayment.note && <div className="flex justify-between"><span className="text-gray-500">Note</span><span className="font-medium">{viewPayment.note}</span></div>}
          </div>
        )}
      </Modal>

      <Modal open={!!rejectId} onClose={() => setRejectId(null)} title="Reject Payment" size="sm"
        footer={<><Button variant="outline" onClick={() => setRejectId(null)}>Cancel</Button><Button variant="danger" onClick={confirmReject} loading={rejecting}>Reject</Button></>}>
        <Textarea label="Reason for rejection (optional)" value={rejectNote} onChange={(e) => setRejectNote(e.target.value)} placeholder="e.g. Invalid payment proof" />
      </Modal>
    </section>
  );
}

void getId; void ConfirmDialog;
