import type { Department, Payment } from './types';
import { formatCurrency, formatDate, getId, getName } from './utils';
import { downloadFile } from './utils';

export function buildReceiptHTML(payment: Payment, dept: Department): string {
  const student = typeof payment.student === 'object' ? payment.student : null;
  const due = typeof payment.due === 'object' ? payment.due : null;
  const verifier = payment.verifiedBy && typeof payment.verifiedBy === 'object' ? payment.verifiedBy : null;
  console.log(dept);
  return `<!DOCTYPE html>
<html><head><meta charset="utf-8"><title>Receipt ${payment.receiptNumber}</title>
<style>
  * { font-family: 'Segoe UI', Arial, sans-serif; }
  body { max-width: 600px; margin: 40px auto; padding: 20px; color: #1f2937; }
  .header { text-align: center; border-bottom: 3px solid #2563eb; padding-bottom: 16px; margin-bottom: 24px; }
  .header h1 { color: #2563eb; margin: 0 0 4px; font-size: 22px; }
  .header p { margin: 2px 0; color: #6b7280; font-size: 13px; }
  .receipt-title { text-align: center; font-size: 18px; font-weight: bold; margin: 16px 0; text-transform: uppercase; }
  .row { display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid #f3f4f6; font-size: 14px; }
  .label { color: #6b7280; } .value { font-weight: 600; }
  .status-badge { display: inline-block; padding: 4px 12px; border-radius: 12px; font-size: 12px; font-weight: 600; }
  .status-verified { background: #d1fae5; color: #065f46; }
  .status-pending { background: #fef3c7; color: #92400e; }
  .status-rejected { background: #fee2e2; color: #991b1b; }
  .total { background: #eff6ff; padding: 16px; border-radius: 8px; margin-top: 16px; text-align: center; }
  .total .amount { font-size: 28px; font-weight: bold; color: #2563eb; }
  .footer { margin-top: 32px; text-align: center; font-size: 12px; color: #9ca3af; border-top: 1px solid #e5e7eb; padding-top: 16px; }
  @media print { body { margin: 0; } }
</style></head><body>
  <div class="header">
    <h1>Adeseun Ogundoyin Polytechnic, Eruwa</h1>
    <p>${dept.faculty}</p>
    <p>${dept.name}</p>
  </div>
  <div class="receipt-title">Payment Receipt</div>
  <div class="row"><span class="label">Receipt No.</span><span class="value">${payment.receiptNumber}</span></div>
  <div class="row"><span class="label">Payment Reference</span><span class="value">${payment.paymentReference}</span></div>
  <div class="row"><span class="label">Student Name</span><span class="value">${student ? `${student.firstName} ${student.lastName}` : '-'}</span></div>
  <div class="row"><span class="label">Matric Number</span><span class="value">${student?.matricNumber || '-'}</span></div>
  <div class="row"><span class="label">Due Title</span><span class="value">${due?.title || '-'}</span></div>
  <div class="row"><span class="label">Session</span><span class="value">${due?.session || '-'}</span></div>
  <div class="row"><span class="label">Payment Method</span><span class="value">${payment.paymentMethod.replace('_', ' ').toUpperCase()}</span></div>
  <div class="row"><span class="label">Payment Date</span><span class="value">${formatDate(payment.paymentDate)}</span></div>
  <div class="row"><span class="label">Status</span><span><span class="status-badge status-${payment.status}">${payment.status.toUpperCase()}</span></span></div>
  ${verifier ? `<div class="row"><span class="label">Verified By</span><span class="value">${verifier.firstName} ${verifier.lastName}</span></div>` : ''}
  <div class="total"><p style="margin:0;color:#6b7280;font-size:13px;">Amount Paid</p><p class="amount">${formatCurrency(payment.amount)}</p></div>
  <div class="footer"><p>This is a computer-generated receipt from the Departmental Dues Management System.</p><p>Generated on ${formatDate(new Date().toISOString())}</p></div>
</body></html>`;
}

export function downloadReceipt(payment: Payment): void {
  const dept = typeof payment.department === 'object' ? payment.department : null;
  if (!dept) return;
  const html = buildReceiptHTML(payment, dept);
  downloadFile(`Receipt-${payment.receiptNumber}.html`, html);
}

// keep imports used
void getId; void getName;
