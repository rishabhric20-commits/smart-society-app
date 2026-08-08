import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { MaintenanceBill, Complaint, Visitor, Notice, FacilityBooking } from '../../types';
import {
  CreditCard, Wrench, QrCode, Bell, CalendarDays, ArrowRight,
  AlertCircle, CheckCircle2, Clock, Plus, ShieldCheck
} from 'lucide-react';

interface ResidentDashboardProps {
  setActiveTab: (tab: string) => void;
  onPayBill: (bill: MaintenanceBill) => void;
  onOpenQRPass: () => void;
}

export const ResidentDashboard: React.FC<ResidentDashboardProps> = ({ setActiveTab, onPayBill, onOpenQRPass }) => {
  const { currentUser } = useAuth();
  const [bills, setBills] = useState<MaintenanceBill[]>([]);
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [visitors, setVisitors] = useState<Visitor[]>([]);
  const [notices, setNotices] = useState<Notice[]>([]);
  const [bookings, setBookings] = useState<FacilityBooking[]>([]);

  useEffect(() => {
    fetchData();
  }, [currentUser]);

  const fetchData = async () => {
    try {
      const [resBills, resCmp, resVis, resNot] = await Promise.all([
        fetch(`/api/bills?residentId=${currentUser.id}`).then(r => r.json()),
        fetch(`/api/complaints?residentId=${currentUser.id}`).then(r => r.json()),
        fetch(`/api/visitors?residentId=${currentUser.id}`).then(r => r.json()),
        fetch('/api/notices').then(r => r.json())
      ]);

      setBills(resBills);
      setComplaints(resCmp);
      setVisitors(resVis);
      setNotices(resNot);
    } catch (e) {
      console.error(e);
    }
  };

  const pendingBill = bills.find(b => b.status === 'PENDING');
  const activeComplaints = complaints.filter(c => c.status !== 'CLOSED');
  const expectedVisitors = visitors.filter(v => v.status === 'EXPECTED' || v.status === 'CHECKED_IN');
  const pinnedNotices = notices.filter(n => n.isPinned);

  return (
    <div className="space-y-6">
      
      {/* Welcome Hero Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white rounded-2xl p-6 shadow-xl relative overflow-hidden border border-slate-800">
        <div className="relative z-10 max-w-2xl space-y-2">
          <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-amber-400">
            <span className="bg-amber-400/10 px-2.5 py-0.5 rounded-full border border-amber-400/20">Society Owner</span>
            <span>•</span>
            <span>{currentUser.tower} ({currentUser.flatNo})</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
            Welcome, Rishabh Yadav!
          </h1>
          <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
            Here is your apartment activity snapshot: pending maintenance bills, active service complaints, gate visitor passes, and society announcements.
          </p>

          <div className="pt-2 flex flex-wrap gap-2.5">
            <button
              onClick={() => setActiveTab('visitors')}
              className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-lg shadow-sm transition-all flex items-center space-x-1.5"
            >
              <QrCode className="w-4 h-4" />
              <span>Create Visitor Pass</span>
            </button>
            <button
              onClick={() => setActiveTab('complaints')}
              className="px-3.5 py-2 bg-slate-800/90 hover:bg-slate-700/90 text-slate-100 text-xs font-bold rounded-lg transition-all flex items-center space-x-1.5 border border-slate-700"
            >
              <Plus className="w-4 h-4 text-emerald-400" />
              <span>Log Complaint</span>
            </button>
          </div>
        </div>
      </div>

      {/* Top 4 Quick Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Maintenance Bill Card */}
        <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-xs flex flex-col justify-between hover:border-slate-300 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Maintenance Bill</span>
            <div className="p-2 rounded-lg bg-emerald-50 text-emerald-600">
              <CreditCard className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-2">
            {pendingBill ? (
              <div>
                <span className="text-2xl font-bold text-slate-900">₹{pendingBill.totalAmount.toLocaleString('en-IN')}</span>
                <span className="text-xs text-amber-600 font-medium block mt-0.5">Due: {pendingBill.dueDate}</span>
              </div>
            ) : (
              <div>
                <span className="text-lg font-bold text-emerald-600">All Paid</span>
                <span className="text-xs text-slate-400 block mt-0.5">No pending dues</span>
              </div>
            )}
          </div>
          <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between">
            <button
              onClick={() => pendingBill ? onPayBill(pendingBill) : setActiveTab('payments')}
              className="text-xs font-bold text-emerald-700 hover:text-emerald-800 flex items-center space-x-1"
            >
              <span>{pendingBill ? 'Pay Now' : 'View History'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Complaints Ticket Card */}
        <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-xs flex flex-col justify-between hover:border-slate-300 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Active Complaints</span>
            <div className="p-2 rounded-lg bg-amber-50 text-amber-600">
              <Wrench className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-2">
            <span className="text-2xl font-bold text-slate-900">{activeComplaints.length}</span>
            <span className="text-xs text-slate-500 block mt-0.5">Tickets in progress</span>
          </div>
          <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between">
            <button
              onClick={() => setActiveTab('complaints')}
              className="text-xs font-bold text-slate-700 hover:text-slate-900 flex items-center space-x-1"
            >
              <span>Track Tickets</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Visitors Expected Card */}
        <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-xs flex flex-col justify-between hover:border-slate-300 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Gate Visitors</span>
            <div className="p-2 rounded-lg bg-purple-50 text-purple-600">
              <QrCode className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-2">
            <span className="text-2xl font-bold text-slate-900">{expectedVisitors.length}</span>
            <span className="text-xs text-slate-500 block mt-0.5">Passes active today</span>
          </div>
          <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between">
            <button
              onClick={() => setActiveTab('visitors')}
              className="text-xs font-bold text-purple-700 hover:text-purple-800 flex items-center space-x-1"
            >
              <span>Manage Passes</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Notices Board Card */}
        <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-xs flex flex-col justify-between hover:border-slate-300 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Society Notices</span>
            <div className="p-2 rounded-lg bg-blue-50 text-blue-600">
              <Bell className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-2">
            <span className="text-2xl font-bold text-slate-900">{notices.length}</span>
            <span className="text-xs text-slate-500 block mt-0.5">{pinnedNotices.length} pinned notices</span>
          </div>
          <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between">
            <button
              onClick={() => setActiveTab('notices')}
              className="text-xs font-bold text-blue-700 hover:text-blue-800 flex items-center space-x-1"
            >
              <span>Read Notices</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>

      {/* Main Grid Section: Complaints + Notices + Visitors */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Active Complaints Status List */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center space-x-2">
              <Wrench className="w-5 h-5 text-emerald-600" />
              <h3 className="font-bold text-slate-900 text-base">Service & Repair Tickets</h3>
            </div>
            <button
              onClick={() => setActiveTab('complaints')}
              className="text-xs font-semibold text-emerald-600 hover:text-emerald-700"
            >
              View All ({complaints.length})
            </button>
          </div>

          <div className="space-y-3">
            {complaints.length === 0 ? (
              <p className="text-xs text-slate-500 py-4 text-center">No active complaints logged.</p>
            ) : (
              complaints.slice(0, 3).map((cmp) => (
                <div key={cmp.id} className="p-4 rounded-xl border border-slate-100 bg-slate-50/50 space-y-2">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="text-xs font-mono font-bold text-slate-500">#{cmp.id}</span>
                        <h4 className="text-sm font-bold text-slate-900">{cmp.title}</h4>
                      </div>
                      <p className="text-xs text-slate-600 mt-1">{cmp.description}</p>
                    </div>
                    <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full uppercase ${
                      cmp.status === 'RESOLVED' ? 'bg-emerald-100 text-emerald-800' :
                      cmp.status === 'IN_PROGRESS' ? 'bg-blue-100 text-blue-800' :
                      cmp.status === 'ASSIGNED' ? 'bg-purple-100 text-purple-800' : 'bg-amber-100 text-amber-800'
                    }`}>
                      {cmp.status}
                    </span>
                  </div>

                  {cmp.assignedStaffName && (
                    <div className="text-[11px] text-slate-500 bg-white p-2 rounded-lg border border-slate-200/80 flex items-center justify-between">
                      <span>Assigned Staff: <strong className="text-slate-800">{cmp.assignedStaffName}</strong></span>
                      <span className="text-emerald-600 font-semibold">Active Resolution</span>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>

        {/* Pinned Announcements */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center space-x-2">
              <Bell className="w-5 h-5 text-amber-500" />
              <h3 className="font-bold text-slate-900 text-base">Important Notices</h3>
            </div>
          </div>

          <div className="space-y-3">
            {notices.slice(0, 2).map((notice) => (
              <div key={notice.id} className="p-3.5 rounded-xl bg-amber-50/60 border border-amber-200/80 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase px-2 py-0.5 bg-amber-200 text-amber-900 rounded-full">
                    {notice.category}
                  </span>
                  <span className="text-[10px] text-slate-400">
                    {new Date(notice.createdAt).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' })}
                  </span>
                </div>
                <h4 className="text-xs font-bold text-slate-900 leading-snug">{notice.title}</h4>
                <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">{notice.content}</p>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
