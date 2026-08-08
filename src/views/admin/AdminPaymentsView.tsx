import React, { useState, useEffect } from 'react';
import { MaintenanceBill } from '../../types';
import { CreditCard, BellRing, CheckCircle2, AlertTriangle, DollarSign } from 'lucide-react';

export const AdminPaymentsView: React.FC = () => {
  const [bills, setBills] = useState<MaintenanceBill[]>([]);
  const [reminderSent, setReminderSent] = useState<string | null>(null);

  const fetchBills = async () => {
    try {
      const res = await fetch('/api/bills');
      if (res.ok) {
        const data = await res.json();
        setBills(data);
      }
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    fetchBills();
  }, []);

  const handleSendReminder = (billId: string, residentName: string) => {
    setReminderSent(billId);
    setTimeout(() => setReminderSent(null), 3000);
  };

  const totalCollected = bills.filter(b => b.status === 'PAID').reduce((sum, b) => sum + b.totalAmount, 0);
  const totalPending = bills.filter(b => b.status === 'PENDING').reduce((sum, b) => sum + b.totalAmount, 0);

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Maintenance Dues & Collection Ledger</h2>
          <p className="text-xs text-slate-500 mt-1">
            Track society maintenance collections, pending bill dues, and dispatch automated payment reminders.
          </p>
        </div>

        <div className="flex items-center space-x-3 text-xs font-bold">
          <div className="px-3 py-1.5 bg-emerald-50 text-emerald-800 rounded-xl border border-emerald-200">
            Collected: ₹{totalCollected.toLocaleString('en-IN')}
          </div>
          <div className="px-3 py-1.5 bg-amber-50 text-amber-800 rounded-xl border border-amber-200">
            Pending: ₹{totalPending.toLocaleString('en-IN')}
          </div>
        </div>
      </div>

      {/* Ledger Table */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-600">
            <thead className="bg-slate-50 text-slate-700 uppercase font-semibold border-b border-slate-200">
              <tr>
                <th className="p-3">Billing Cycle</th>
                <th className="p-3">Flat & Resident</th>
                <th className="p-3">Base Maintenance</th>
                <th className="p-3">Late Fee</th>
                <th className="p-3">Total Payable</th>
                <th className="p-3">Status</th>
                <th className="p-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {bills.map((bill) => (
                <tr key={bill.id} className="hover:bg-slate-50/80">
                  <td className="p-3 font-bold text-slate-900">{bill.month}</td>
                  <td className="p-3 font-medium text-slate-800">{bill.residentName} ({bill.flatNo})</td>
                  <td className="p-3 font-medium text-slate-700">₹{bill.baseAmount.toLocaleString('en-IN')}</td>
                  <td className="p-3 font-semibold text-amber-600">₹{bill.lateFee}</td>
                  <td className="p-3 font-extrabold text-slate-900">₹{bill.totalAmount.toLocaleString('en-IN')}</td>
                  <td className="p-3">
                    <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase ${
                      bill.status === 'PAID' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                    }`}>
                      {bill.status}
                    </span>
                  </td>
                  <td className="p-3 text-right">
                    {bill.status === 'PENDING' ? (
                      <button
                        type="button"
                        onClick={() => handleSendReminder(bill.id, bill.residentName)}
                        className="px-2.5 py-1 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-lg text-xs transition-all inline-flex items-center space-x-1 shadow-2xs"
                      >
                        <BellRing className="w-3.5 h-3.5" />
                        <span>{reminderSent === bill.id ? 'Reminder Sent!' : 'Remind'}</span>
                      </button>
                    ) : (
                      <span className="text-emerald-700 font-bold text-[11px]">Paid • {bill.paymentMethod}</span>
                    )}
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
