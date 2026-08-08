import React, { useState, useEffect } from 'react';
import { FinancialSummary, Complaint, Notice, SocietyExpense } from '../../types';
import {
  DollarSign, TrendingUp, TrendingDown, AlertCircle, Building,
  Wrench, Users, Bell, CreditCard, ArrowUpRight, ArrowDownRight, Plus, Database
} from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, PieChart, Pie, Cell } from 'recharts';

interface AdminDashboardProps {
  setActiveTab: (tab: string) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ setActiveTab }) => {
  const [financials, setFinancials] = useState<FinancialSummary>({
    monthlyCollection: 480000,
    monthlyExpenses: 320000,
    pendingMaintenance: 75000,
    netReserve: 160000
  });

  const [complaintsCount, setComplaintsCount] = useState(3);
  const [noticesCount, setNoticesCount] = useState(3);

  useEffect(() => {
    fetch('/api/expenses/summary')
      .then(r => r.json())
      .then(data => setFinancials(data))
      .catch(console.error);
  }, []);

  const monthlyData = [
    { month: 'Apr 2026', collection: 420000, expenses: 290000 },
    { month: 'May 2026', collection: 450000, expenses: 310000 },
    { month: 'Jun 2026', collection: 460000, expenses: 300000 },
    { month: 'Jul 2026', collection: 475000, expenses: 325000 },
    { month: 'Aug 2026', collection: financials.monthlyCollection, expenses: financials.monthlyExpenses }
  ];

  const categoryDistribution = [
    { name: 'Electricity', value: 125000 },
    { name: 'Security', value: 98000 },
    { name: 'Cleaning', value: 55000 },
    { name: 'Repairs', value: 42000 }
  ];

  const COLORS = ['#10b981', '#6366f1', '#f59e0b', '#ef4444'];

  return (
    <div className="space-y-6">
      
      {/* Admin Hero Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white rounded-2xl p-6 shadow-xl border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-[11px] font-extrabold text-amber-400 uppercase tracking-wider bg-amber-400/10 px-2.5 py-0.5 rounded-full border border-amber-400/20 inline-block">
              Society Owner & Administrative Head
            </span>
          </div>
          <h1 className="text-2xl font-black tracking-tight mt-2 text-white">Rishabh Yadav — Executive Governance Hub</h1>
          <p className="text-xs text-slate-300 mt-1 max-w-xl leading-relaxed">
            Real-time society accounting, maintenance collections, complaint dispatching, and security gate audit logs.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5 shrink-0">
          <button
            onClick={() => setActiveTab('vault')}
            className="px-3.5 py-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 text-xs font-black rounded-xl shadow-md transition-all flex items-center space-x-1.5"
          >
            <Database className="w-4 h-4" />
            <span>Open Confidential Vault</span>
          </button>
          <button
            onClick={() => setActiveTab('notices')}
            className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl shadow-sm transition-all flex items-center space-x-1.5"
          >
            <Bell className="w-4 h-4" />
            <span>Publish Notice</span>
          </button>
          <button
            onClick={() => setActiveTab('expenses')}
            className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700/80 text-xs font-bold rounded-xl shadow-sm transition-all flex items-center space-x-1.5"
          >
            <Plus className="w-4 h-4 text-emerald-400" />
            <span>Add Expense</span>
          </button>
        </div>
      </div>

      {/* 4 Financial Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Monthly Collection */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Monthly Collection</span>
            <span className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
              <TrendingUp className="w-4 h-4" />
            </span>
          </div>
          <p className="text-2xl font-black text-slate-900">₹{financials.monthlyCollection.toLocaleString('en-IN')}</p>
          <span className="text-[11px] text-emerald-600 font-bold flex items-center">
            <ArrowUpRight className="w-3.5 h-3.5 mr-0.5" /> +8.4% from last month
          </span>
        </div>

        {/* Monthly Expenses */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Monthly Expenses</span>
            <span className="p-2 bg-red-50 text-red-600 rounded-lg">
              <TrendingDown className="w-4 h-4" />
            </span>
          </div>
          <p className="text-2xl font-black text-slate-900">₹{financials.monthlyExpenses.toLocaleString('en-IN')}</p>
          <span className="text-[11px] text-slate-500 font-medium">Electricity, Security, Staff</span>
        </div>

        {/* Pending Maintenance */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Pending Dues</span>
            <span className="p-2 bg-amber-50 text-amber-600 rounded-lg">
              <AlertCircle className="w-4 h-4" />
            </span>
          </div>
          <p className="text-2xl font-black text-slate-900">₹{financials.pendingMaintenance.toLocaleString('en-IN')}</p>
          <button
            onClick={() => setActiveTab('payments')}
            className="text-[11px] text-amber-700 font-bold hover:underline"
          >
            Send Payment Reminders &rarr;
          </button>
        </div>

        {/* Net Reserve Fund */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Net Reserve Fund</span>
            <span className="p-2 bg-purple-50 text-purple-600 rounded-lg">
              <DollarSign className="w-4 h-4" />
            </span>
          </div>
          <p className="text-2xl font-black text-slate-900">₹{financials.netReserve.toLocaleString('en-IN')}</p>
          <span className="text-[11px] text-emerald-600 font-bold">Surplus Reserve</span>
        </div>

      </div>

      {/* Recharts Analytics Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Income vs Expenses Bar Chart */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-slate-900 text-base">Monthly Income vs Expenses</h3>
              <p className="text-xs text-slate-500">Financial comparison across recent 5 billing months</p>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: '11px' }} />
                <Bar dataKey="collection" name="Maintenance Income (₹)" fill="#10b981" radius={[4, 4, 0, 0]} />
                <Bar dataKey="expenses" name="Society Expenses (₹)" fill="#f43f5e" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Expense Category Pie Distribution */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">
          <div>
            <h3 className="font-bold text-slate-900 text-base">Expense Breakdown</h3>
            <p className="text-xs text-slate-500">Current month spending by category</p>
          </div>

          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={45}
                  outerRadius={70}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs">
            {categoryDistribution.map((item, idx) => (
              <div key={item.name} className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[idx % COLORS.length] }}></span>
                <span className="text-slate-600 truncate">{item.name}</span>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
