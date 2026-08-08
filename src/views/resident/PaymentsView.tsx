import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { MaintenanceBill, PaymentTransaction } from '../../types';
import { CreditCard, CheckCircle2, AlertCircle, Clock, Download, Printer, ShieldCheck } from 'lucide-react';

interface PaymentsViewProps {
  onPayBill: (bill: MaintenanceBill) => void;
}

export const PaymentsView: React.FC<PaymentsViewProps> = ({ onPayBill }) => {
  const { currentUser } = useAuth();
  const [bills, setBills] = useState<MaintenanceBill[]>([]);
  const [history, setHistory] = useState<PaymentTransaction[]>([]);

  const fetchPaymentData = async () => {
    try {
      const [resBills, resHist] = await Promise.all([
        fetch(`/api/bills?residentId=${currentUser.id}`).then(r => r.json()),
        fetch('/api/payments/history').then(r => r.json())
      ]);
      setBills(resBills);
      setHistory(resHist);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    fetchPaymentData();
  }, [currentUser]);

  return (
    <div className="space-y-6">
      
      {/* Header Banner */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Society Maintenance Bills & Ledger</h2>
          <p className="text-xs text-slate-500 mt-1">
            View monthly maintenance dues, late fee surcharges, pay via UPI/Card, and download official payment receipts.
          </p>
        </div>
        <div className="flex items-center space-x-2 text-xs font-semibold px-3 py-1.5 bg-emerald-50 text-emerald-800 rounded-xl border border-emerald-200 shrink-0">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>Razorpay Verified Gateway</span>
        </div>
      </div>

      {/* Active Monthly Bill Section */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold text-slate-900">Current Pending Bills</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {bills.map((bill) => {
            const isPaid = bill.status === 'PAID';
            return (
              <div
                key={bill.id}
                className={`bg-white rounded-2xl p-5 border shadow-xs transition-all space-y-4 ${
                  isPaid ? 'border-slate-200 opacity-90' : 'border-amber-300 ring-2 ring-amber-400/20'
                }`}
              >
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div>
                    <span className="text-xs text-slate-400 font-semibold block uppercase">Billing Cycle</span>
                    <h4 className="text-base font-bold text-slate-900">{bill.month}</h4>
                  </div>
                  <span className={`text-xs font-bold px-3 py-1 rounded-full uppercase ${
                    isPaid ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                  }`}>
                    {bill.status}
                  </span>
                </div>

                {/* Line Item Breakdown */}
                <div className="space-y-1.5 text-xs text-slate-600 bg-slate-50 p-3 rounded-xl">
                  <div className="flex justify-between">
                    <span>Base Maintenance Fee</span>
                    <span className="font-medium text-slate-800">₹{bill.baseAmount.toLocaleString('en-IN')}</span>
                  </div>
                  {bill.lateFee > 0 && (
                    <div className="flex justify-between text-amber-700 font-semibold">
                      <span>Late Fee Surcharge</span>
                      <span>+ ₹{bill.lateFee}</span>
                    </div>
                  )}
                  <div className="flex justify-between font-bold text-slate-900 pt-1.5 border-t border-slate-200 text-sm">
                    <span>Total Bill</span>
                    <span className="text-emerald-600">₹{bill.totalAmount.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs pt-1">
                  <span className="text-slate-500">Due Date: <strong>{bill.dueDate}</strong></span>
                  {isPaid ? (
                    <span className="text-emerald-700 font-bold flex items-center space-x-1">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Paid on {bill.paidAt}</span>
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onPayBill(bill)}
                      className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-xs transition-all flex items-center space-x-1.5"
                    >
                      <CreditCard className="w-4 h-4" />
                      <span>Pay ₹{bill.totalAmount.toLocaleString('en-IN')}</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Payment History Log Table */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">
        <h3 className="text-sm font-bold text-slate-900">Payment History & Tax Receipts</h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-600">
            <thead className="bg-slate-50 text-slate-700 uppercase font-semibold border-b border-slate-200">
              <tr>
                <th className="p-3">Receipt No</th>
                <th className="p-3">Resident & Flat</th>
                <th className="p-3">Amount</th>
                <th className="p-3">Payment Method</th>
                <th className="p-3">Date</th>
                <th className="p-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {history.map((txn) => (
                <tr key={txn.id} className="hover:bg-slate-50/80">
                  <td className="p-3 font-mono font-bold text-slate-900">{txn.receiptNumber}</td>
                  <td className="p-3 font-medium text-slate-800">{txn.residentName} ({txn.flatNo})</td>
                  <td className="p-3 font-bold text-emerald-600">₹{txn.amount.toLocaleString('en-IN')}</td>
                  <td className="p-3">{txn.method}</td>
                  <td className="p-3 text-slate-500">{txn.paidAt}</td>
                  <td className="p-3 text-right">
                    <button
                      onClick={() => window.print()}
                      className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold rounded-lg border border-slate-200 inline-flex items-center space-x-1"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      <span>Print</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
