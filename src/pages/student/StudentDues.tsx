import { useState } from 'react';
import toast from 'react-hot-toast';
import { BookOpen, CreditCard, CheckCircle } from 'lucide-react';
import { dueApi, paymentApi } from '../../lib/services';
import type { Due, Payment, PaymentMethod } from '../../lib/types';
import { useApi } from '../../hooks/useApi';
import { PageHeader, EmptyState } from '../../components/ui/Feedback';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { Select } from '../../components/ui/Input';
import { Badge } from '../../components/ui/Badge';
import { formatCurrency, formatDate } from '../../lib/utils';

export function StudentDues() {
  const { data: dues, loading } = useApi<Due[]>(() => dueApi.list(), []);
  const { data: payments, refetch } = useApi<Payment[]>(() => paymentApi.list(), []);
  const [payDue, setPayDue] = useState<Due | null>(null);
  const [method, setMethod] = useState<PaymentMethod>('bank_transfer');
  const [paying, setPaying] = useState(false);

  const isPaid = (dueId: string) => (payments || []).some((p) => {
    const pid = typeof p.due === 'object' ? p.due._id : p.due;
    return pid === dueId && p.status !== 'rejected';
  });

  const submitPayment = async () => {
    if (!payDue) return;
    setPaying(true);
    try { await paymentApi.create({ dueId: payDue._id, paymentMethod: method }); toast.success('Payment submitted! Awaiting verification.'); setPayDue(null); refetch(); }
    catch (err) { const axiosErr = err as { response?: { data?: { error?: string } } }; toast.error(axiosErr.response?.data?.error || 'Payment failed'); }
    finally { setPaying(false); }
  };

  return (
    <section>
      <PageHeader title="My Dues" subtitle="Departmental dues available to you" />
      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => <Card key={i} className="p-5"><div className="h-32 animate-pulse rounded bg-gray-200" /></Card>)}
        </div>
      ) : (dues || []).length === 0 ? (
        <EmptyState icon={<BookOpen className="h-6 w-6" />} title="No dues available" description="Your department has not assigned any dues yet." />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {(dues || []).map((d) => (
            <Card key={d._id} className="p-5 flex flex-col">
              <div className="flex items-start justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50 text-blue-600"><BookOpen className="h-5 w-5" /></div>
                {isPaid(d._id) ? <Badge tone="green"><CheckCircle className="h-3 w-3" /> Paid</Badge> : <Badge tone="amber">Unpaid</Badge>}
              </div>
              <h3 className="mt-4 text-base font-semibold text-gray-900">{d.title}</h3>
              <p className="mt-1 text-sm text-gray-600 flex-1">{d.description}</p>
              <div className="mt-4 flex items-center justify-between">
                <div><p className="text-lg font-bold text-gray-900">{formatCurrency(d.amount)}</p><p className="text-xs text-gray-400">{d.session} · Due {formatDate(d.deadline)}</p></div>
              </div>
              <Button className="mt-4 w-full" disabled={isPaid(d._id)} onClick={() => { setPayDue(d); setMethod('bank_transfer'); }} leftIcon={<CreditCard className="h-4 w-4" />}>
                {isPaid(d._id) ? 'Payment Submitted' : 'Pay Now'}
              </Button>
            </Card>
          ))}
        </div>
      )}
      <Modal open={!!payDue} onClose={() => setPayDue(null)} title="Simulate Payment" description={payDue ? `${payDue.title} - ${formatCurrency(payDue.amount)}` : ''} size="sm"
        footer={<><Button variant="outline" onClick={() => setPayDue(null)}>Cancel</Button><Button onClick={submitPayment} loading={paying}>Submit Payment</Button></>}>
        <div className="space-y-4">
          <Select label="Payment Method" value={method} onChange={(e) => setMethod(e.target.value as PaymentMethod)}>
            <option value="bank_transfer">Bank Transfer</option>
            <option value="card">Card Payment</option>
            <option value="cash">Cash</option>
            <option value="pos">POS</option>
          </Select>
          <p className="text-xs text-gray-500">This is a simulated payment. No real money is charged. Your payment will be pending until an executive verifies it.</p>
        </div>
      </Modal>
    </section>
  );
}
