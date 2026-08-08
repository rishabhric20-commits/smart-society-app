import React, { useState, useEffect } from 'react';
import { Complaint } from '../../types';
import { Wrench, UserPlus, CheckCircle2, Clock, AlertCircle } from 'lucide-react';

export const AdminComplaintsView: React.FC = () => {
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [selectedStaff, setSelectedStaff] = useState('usr_staff_1');

  const fetchComplaints = async () => {
    try {
      const res = await fetch('/api/complaints');
      if (res.ok) {
        const data = await res.json();
        setComplaints(data);
      }
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    fetchComplaints();
  }, []);

  const handleAssignStaff = async (complaintId: string) => {
    try {
      const res = await fetch(`/api/complaints/${complaintId}/assign`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          staffId: 'usr_staff_1',
          staffName: 'Vikram Sharma (Electrician & Plumber)',
          adminName: 'Rishabh Yadav (Admin)'
        })
      });
      if (res.ok) {
        fetchComplaints();
      }
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
        <h2 className="text-xl font-bold text-slate-900">All Society Complaint Tickets</h2>
        <p className="text-xs text-slate-500 mt-1">
          Review resident service complaints, assign electrician/plumber staff members, and track SLA completion times.
        </p>
      </div>

      {/* Complaints List */}
      <div className="space-y-4">
        {complaints.map((cmp) => (
          <div key={cmp.id} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-3">
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <div className="flex items-center space-x-3">
                <span className="text-xs font-mono font-bold px-2 py-0.5 bg-slate-100 text-slate-700 rounded-md">
                  #{cmp.id}
                </span>
                <span className="text-xs font-bold text-slate-900">
                  {cmp.residentName} ({cmp.flatNo})
                </span>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 font-semibold">
                  Category: {cmp.category}
                </span>
              </div>

              <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full uppercase ${
                cmp.status === 'RESOLVED' ? 'bg-emerald-100 text-emerald-800' :
                cmp.status === 'ASSIGNED' ? 'bg-purple-100 text-purple-800' : 'bg-amber-100 text-amber-800'
              }`}>
                {cmp.status}
              </span>
            </div>

            <div className="space-y-1">
              <h3 className="text-sm font-bold text-slate-900">{cmp.title}</h3>
              <p className="text-xs text-slate-600">{cmp.description}</p>
            </div>

            {/* Staff Assignment Control */}
            <div className="pt-2 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <div>
                <span className="text-slate-400 block">Assigned Staff:</span>
                <span className="font-bold text-slate-900">{cmp.assignedStaffName || 'Not Assigned Yet'}</span>
              </div>

              {cmp.status === 'OPEN' && (
                <button
                  type="button"
                  onClick={() => handleAssignStaff(cmp.id)}
                  className="px-3.5 py-2 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl shadow-xs flex items-center space-x-1.5"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>Assign to Vikram Sharma (Staff)</span>
                </button>
              )}
            </div>

          </div>
        ))}
      </div>

    </div>
  );
};
