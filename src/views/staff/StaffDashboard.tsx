import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Complaint } from '../../types';
import { Wrench, CheckCircle2, Clock, AlertTriangle, MessageSquare } from 'lucide-react';

export const StaffDashboard: React.FC = () => {
  const { currentUser } = useAuth();
  const [tasks, setTasks] = useState<Complaint[]>([]);
  const [resolutionNotes, setResolutionNotes] = useState<{ [key: string]: string }>({});

  const fetchStaffTasks = async () => {
    try {
      const res = await fetch('/api/complaints');
      if (res.ok) {
        const data = await res.json();
        setTasks(data);
      }
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    fetchStaffTasks();
  }, [currentUser]);

  const handleUpdateTaskStatus = async (taskId: string, newStatus: string) => {
    const note = resolutionNotes[taskId] || 'Work completed successfully.';
    try {
      const res = await fetch(`/api/complaints/${taskId}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status: newStatus,
          note,
          updatedBy: currentUser.name
        })
      });

      if (res.ok) {
        fetchStaffTasks();
      }
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Staff Banner */}
      <div className="bg-gradient-to-r from-blue-950 via-slate-900 to-slate-900 text-white rounded-2xl p-6 shadow-lg flex items-center justify-between">
        <div>
          <span className="text-xs font-semibold text-blue-400 uppercase tracking-wider block">Maintenance Personnel Terminal</span>
          <h1 className="text-2xl font-extrabold tracking-tight">Assigned Service Tickets</h1>
          <p className="text-xs text-slate-300 mt-1">
            Logged in as {currentUser.name}. Inspect reported plumbing, electrical, or cleaning issues and update work status.
          </p>
        </div>
        <div className="p-3 bg-blue-500/20 text-blue-400 rounded-2xl border border-blue-500/30">
          <Wrench className="w-8 h-8" />
        </div>
      </div>

      {/* Task Cards List */}
      <div className="space-y-4">
        {tasks.map((task) => (
          <div key={task.id} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <div className="flex items-center space-x-3">
                <span className="text-xs font-mono font-bold px-2 py-0.5 bg-slate-100 text-slate-700 rounded-md">
                  #{task.id}
                </span>
                <span className="text-xs font-bold text-slate-900">
                  {task.tower} ({task.flatNo}) • {task.residentName}
                </span>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-800 font-semibold">
                  Category: {task.category}
                </span>
              </div>

              <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full uppercase ${
                task.status === 'RESOLVED' ? 'bg-emerald-100 text-emerald-800' :
                task.status === 'IN_PROGRESS' ? 'bg-blue-100 text-blue-800' : 'bg-amber-100 text-amber-800'
              }`}>
                {task.status}
              </span>
            </div>

            <div className="space-y-1">
              <h3 className="text-base font-bold text-slate-900">{task.title}</h3>
              <p className="text-xs text-slate-600">{task.description}</p>
            </div>

            {/* Resolution Form or Status Updater */}
            {task.status !== 'RESOLVED' && task.status !== 'CLOSED' && (
              <div className="pt-3 border-t border-slate-100 space-y-2">
                <label className="text-xs font-semibold text-slate-700 block">Work Resolution Notes</label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    placeholder="e.g. Replaced leaking valve and tested pressure..."
                    value={resolutionNotes[task.id] || ''}
                    onChange={(e) => setResolutionNotes({ ...resolutionNotes, [task.id]: e.target.value })}
                    className="flex-1 px-3 py-1.5 border border-slate-300 rounded-lg text-xs"
                  />

                  {task.status === 'ASSIGNED' && (
                    <button
                      type="button"
                      onClick={() => handleUpdateTaskStatus(task.id, 'IN_PROGRESS')}
                      className="px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg text-xs"
                    >
                      Start Repair Work
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => handleUpdateTaskStatus(task.id, 'RESOLVED')}
                    className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg text-xs shadow-2xs inline-flex items-center space-x-1"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Mark Work Completed</span>
                  </button>
                </div>
              </div>
            )}

          </div>
        ))}
      </div>

    </div>
  );
};
