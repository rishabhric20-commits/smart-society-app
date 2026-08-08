import React, { useState, useEffect } from 'react';
import { SocietyExpense, ExpenseCategory } from '../../types';
import { DollarSign, Plus, Calendar, FileText, Tag, TrendingDown } from 'lucide-react';

export const AdminExpensesView: React.FC = () => {
  const [expenses, setExpenses] = useState<SocietyExpense[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<ExpenseCategory>('Electricity');
  const [amount, setAmount] = useState('');
  const [vendorName, setVendorName] = useState('');
  const [notes, setNotes] = useState('');

  const categories: ExpenseCategory[] = ['Electricity', 'Security', 'Cleaning', 'Repair', 'Staff Salary', 'Landscaping', 'Other'];

  const fetchExpenses = async () => {
    try {
      const res = await fetch('/api/expenses');
      if (res.ok) {
        const data = await res.json();
        setExpenses(data);
      }
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  const handleCreateExpense = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !amount) return;

    try {
      const res = await fetch('/api/expenses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          category,
          amount,
          vendorName,
          notes
        })
      });

      if (res.ok) {
        setTitle('');
        setAmount('');
        setVendorName('');
        setNotes('');
        setShowAddModal(false);
        fetchExpenses();
      }
    } catch (e) {
      console.error(e);
    }
  };

  const totalExpenseSum = expenses.reduce((sum, e) => sum + e.amount, 0);

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Society Expenditure & Vendor Outflow</h2>
          <p className="text-xs text-slate-500 mt-1">
            Log society operational expenditure for DISCOM electricity, Apex security salaries, elevator AMCs, and cleaning services.
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="px-4 py-2.5 bg-red-600 hover:bg-red-700 text-white text-xs font-bold rounded-xl shadow-md transition-all flex items-center justify-center space-x-2 shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Record New Expense</span>
        </button>
      </div>

      {/* Total Outflow Banner */}
      <div className="bg-gradient-to-r from-red-950 via-slate-900 to-slate-900 text-white p-5 rounded-2xl border border-red-900/50 shadow-md flex items-center justify-between">
        <div>
          <span className="text-xs text-red-300 font-semibold uppercase tracking-wider block">Total Monthly Outflow</span>
          <p className="text-3xl font-black text-white mt-1">₹{totalExpenseSum.toLocaleString('en-IN')}</p>
        </div>
        <div className="p-3 bg-red-500/20 text-red-400 rounded-xl border border-red-500/30">
          <TrendingDown className="w-8 h-8" />
        </div>
      </div>

      {/* Expense Entries Table */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-600">
            <thead className="bg-slate-50 text-slate-700 uppercase font-semibold border-b border-slate-200">
              <tr>
                <th className="p-3">Title & Details</th>
                <th className="p-3">Category</th>
                <th className="p-3">Vendor / Service Provider</th>
                <th className="p-3">Date</th>
                <th className="p-3 text-right">Amount Paid</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {expenses.map((exp) => (
                <tr key={exp.id} className="hover:bg-slate-50/80">
                  <td className="p-3">
                    <span className="font-bold text-slate-900 block">{exp.title}</span>
                    <span className="text-[11px] text-slate-500">{exp.notes}</span>
                  </td>
                  <td className="p-3">
                    <span className="text-[10px] font-bold px-2.5 py-0.5 bg-slate-100 text-slate-800 rounded-full">
                      {exp.category}
                    </span>
                  </td>
                  <td className="p-3 font-medium text-slate-800">{exp.vendorName || '-'}</td>
                  <td className="p-3 text-slate-500">{exp.date}</td>
                  <td className="p-3 text-right font-black text-red-600 text-sm">₹{exp.amount.toLocaleString('en-IN')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Expense Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl overflow-hidden border border-slate-100 animate-in fade-in zoom-in-95">
            <div className="bg-slate-900 text-white p-4 flex items-center justify-between">
              <h3 className="font-bold text-base">Record Society Expense Entry</h3>
              <button onClick={() => setShowAddModal(false)} className="p-1 rounded-lg hover:bg-slate-800 text-slate-400">
                &times;
              </button>
            </div>

            <form onSubmit={handleCreateExpense} className="p-6 space-y-4">
              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">Expense Title</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Elevator Cable Lubrication & Inspection"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as ExpenseCategory)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs"
                >
                  {categories.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">Amount Paid (₹)</label>
                <input
                  type="number"
                  required
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="e.g. 42000"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">Vendor / Agency Name</label>
                <input
                  type="text"
                  value={vendorName}
                  onChange={(e) => setVendorName(e.target.value)}
                  placeholder="e.g. Otis Elevator Corp"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">Notes & Description</label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Details of work completed..."
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs"
                />
              </div>

              <div className="pt-2 flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 border border-slate-300 rounded-lg text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-lg"
                >
                  Save Expense
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
