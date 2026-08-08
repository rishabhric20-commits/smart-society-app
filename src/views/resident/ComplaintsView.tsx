import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Complaint, ComplaintCategory } from '../../types';
import { Wrench, Plus, Clock, CheckCircle2, AlertCircle, X, Image as ImageIcon, MessageSquare, ChevronRight } from 'lucide-react';

export const ComplaintsView: React.FC = () => {
  const { currentUser } = useAuth();
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<ComplaintCategory>('Plumbing');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [photoUrl, setPhotoUrl] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [activeTab, setActiveTab] = useState<'ALL' | 'OPEN' | 'RESOLVED'>('ALL');

  const categories: ComplaintCategory[] = ['Plumbing', 'Electrical', 'Lift', 'Cleaning', 'Security', 'Water', 'Other'];

  const fetchComplaints = async () => {
    try {
      const res = await fetch(`/api/complaints?residentId=${currentUser.id}`);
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
  }, [currentUser]);

  const handleCreateComplaint = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;

    setSubmitting(true);
    try {
      const res = await fetch('/api/complaints', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          category: selectedCategory,
          description,
          photoUrl: photoUrl || undefined,
          residentId: currentUser.id,
          residentName: currentUser.name,
          tower: currentUser.tower || 'Tower A',
          flatNo: currentUser.flatNo || 'A-101'
        })
      });

      if (res.ok) {
        setTitle('');
        setDescription('');
        setPhotoUrl('');
        setShowCreateModal(false);
        fetchComplaints();
      }
    } catch (e) {
      console.error(e);
    } finally {
      setSubmitting(false);
    }
  };

  const handleConfirmResolution = async (id: string) => {
    try {
      const res = await fetch(`/api/complaints/${id}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status: 'CLOSED',
          note: 'Resident confirmed resolution satisfactorily.',
          updatedBy: currentUser.name
        })
      });
      if (res.ok) {
        fetchComplaints();
      }
    } catch (e) {
      console.error(e);
    }
  };

  const filteredComplaints = complaints.filter(c => {
    if (activeTab === 'OPEN') return c.status !== 'RESOLVED' && c.status !== 'CLOSED';
    if (activeTab === 'RESOLVED') return c.status === 'RESOLVED' || c.status === 'CLOSED';
    return true;
  });

  return (
    <div className="space-y-6">
      
      {/* Header & Quick Action */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Maintenance & Repair Tickets</h2>
          <p className="text-xs text-slate-500 mt-1">
            Log complaints for plumbing, electrical, lift, or cleaning issues. Track staff assignment & status history.
          </p>
        </div>

        <button
          onClick={() => setShowCreateModal(true)}
          className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-sm transition-all flex items-center justify-center space-x-2 shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>New Ticket</span>
        </button>
      </div>

      {/* Tabs Filter */}
      <div className="flex space-x-2 border-b border-slate-200 pb-2 text-xs font-semibold">
        <button
          onClick={() => setActiveTab('ALL')}
          className={`px-3 py-1.5 rounded-lg transition-colors ${
            activeTab === 'ALL' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          All Tickets ({complaints.length})
        </button>
        <button
          onClick={() => setActiveTab('OPEN')}
          className={`px-3 py-1.5 rounded-lg transition-colors ${
            activeTab === 'OPEN' ? 'bg-amber-600 text-white' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          In Progress ({complaints.filter(c => c.status !== 'RESOLVED' && c.status !== 'CLOSED').length})
        </button>
        <button
          onClick={() => setActiveTab('RESOLVED')}
          className={`px-3 py-1.5 rounded-lg transition-colors ${
            activeTab === 'RESOLVED' ? 'bg-emerald-600 text-white' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          Resolved / Closed ({complaints.filter(c => c.status === 'RESOLVED' || c.status === 'CLOSED').length})
        </button>
      </div>

      {/* Complaint Tickets List */}
      <div className="space-y-4">
        {filteredComplaints.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center text-slate-500 space-y-2">
            <Wrench className="w-10 h-10 text-slate-300 mx-auto" />
            <p className="text-sm font-semibold">No tickets found in this filter.</p>
          </div>
        ) : (
          filteredComplaints.map((cmp) => (
            <div key={cmp.id} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">
              
              {/* Ticket Top Bar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <div className="flex items-center space-x-3">
                  <span className="text-xs font-mono font-bold px-2 py-1 bg-slate-100 text-slate-700 rounded-md">
                    #{cmp.id}
                  </span>
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-800 border border-slate-200">
                    Category: {cmp.category}
                  </span>
                </div>

                <div className="flex items-center space-x-2">
                  <span className={`text-xs font-bold px-3 py-1 rounded-full uppercase ${
                    cmp.status === 'CLOSED' ? 'bg-slate-100 text-slate-600' :
                    cmp.status === 'RESOLVED' ? 'bg-emerald-100 text-emerald-800' :
                    cmp.status === 'IN_PROGRESS' ? 'bg-blue-100 text-blue-800' :
                    cmp.status === 'ASSIGNED' ? 'bg-purple-100 text-purple-800' : 'bg-amber-100 text-amber-800'
                  }`}>
                    Status: {cmp.status}
                  </span>
                </div>
              </div>

              {/* Title & Description */}
              <div className="space-y-2">
                <h3 className="text-base font-bold text-slate-900">{cmp.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{cmp.description}</p>
              </div>

              {/* Attached Photo Preview if any */}
              {cmp.photoUrl && (
                <div className="relative rounded-xl overflow-hidden max-w-xs border border-slate-200">
                  <img src={cmp.photoUrl} alt="Complaint Attachment" className="w-full h-36 object-cover" />
                  <span className="absolute bottom-2 left-2 bg-slate-900/80 text-white text-[10px] px-2 py-0.5 rounded-md backdrop-blur-xs flex items-center space-x-1">
                    <ImageIcon className="w-3 h-3" />
                    <span>Photo Attachment</span>
                  </span>
                </div>
              )}

              {/* Assigned Staff Banner */}
              {cmp.assignedStaffName && (
                <div className="p-3 bg-purple-50 rounded-xl border border-purple-200/80 flex items-center justify-between text-xs text-purple-900">
                  <div className="flex items-center space-x-2">
                    <Wrench className="w-4 h-4 text-purple-600" />
                    <span>Assigned Staff: <strong>{cmp.assignedStaffName}</strong></span>
                  </div>
                  <span className="text-[10px] font-semibold text-purple-700">In Progress</span>
                </div>
              )}

              {/* Status Workflow Progress Tracker */}
              <div className="pt-2 border-t border-slate-100">
                <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2">Ticket Status Workflow Timeline</p>
                
                <div className="flex items-center justify-between text-[11px] font-bold text-slate-600 overflow-x-auto pb-1">
                  {['OPEN', 'ASSIGNED', 'IN_PROGRESS', 'RESOLVED', 'CLOSED'].map((step, idx) => {
                    const isPassed = ['OPEN', 'ASSIGNED', 'IN_PROGRESS', 'RESOLVED', 'CLOSED'].indexOf(cmp.status) >= idx;
                    return (
                      <div key={step} className="flex items-center space-x-1 shrink-0">
                        <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                          isPassed ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-500'
                        }`}>
                          {idx + 1}
                        </span>
                        <span className={isPassed ? 'text-slate-900 font-bold' : 'text-slate-400'}>{step}</span>
                        {idx < 4 && <ChevronRight className="w-3 h-3 text-slate-300 mx-1" />}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Action if status is RESOLVED */}
              {cmp.status === 'RESOLVED' && (
                <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 flex items-center justify-between text-xs">
                  <span className="text-emerald-900 font-medium">Staff marked work complete. Please confirm resolution.</span>
                  <button
                    type="button"
                    onClick={() => handleConfirmResolution(cmp.id)}
                    className="px-3 py-1.5 bg-emerald-600 text-white rounded-lg font-bold hover:bg-emerald-700 shadow-2xs"
                  >
                    Confirm & Close Ticket
                  </button>
                </div>
              )}

            </div>
          ))
        )}
      </div>

      {/* Create Ticket Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl overflow-hidden border border-slate-100 animate-in fade-in zoom-in-95">
            <div className="bg-slate-900 text-white p-4 flex items-center justify-between">
              <h3 className="font-bold text-base">New Maintenance Complaint</h3>
              <button onClick={() => setShowCreateModal(false)} className="p-1 rounded-lg hover:bg-slate-800 text-slate-400">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateComplaint} className="p-6 space-y-4">
              
              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">Issue Category</label>
                <div className="grid grid-cols-3 gap-2">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={`p-2 rounded-lg border text-xs font-medium text-center transition-all ${
                        selectedCategory === cat
                          ? 'bg-emerald-50 border-emerald-600 text-emerald-900 font-bold ring-1 ring-emerald-500'
                          : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">Complaint Title</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Bathroom Flush Pipe Leakage"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">Detailed Description</label>
                <textarea
                  rows={3}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe the problem, exact location in flat, and preferred staff inspection time..."
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">Photo Image URL (Optional)</label>
                <input
                  type="url"
                  value={photoUrl}
                  onChange={(e) => setPhotoUrl(e.target.value)}
                  placeholder="Paste image link e.g. https://images.unsplash.com/..."
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-hidden"
                />
              </div>

              <div className="pt-2 flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 border border-slate-300 rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-lg shadow-sm disabled:opacity-50"
                >
                  {submitting ? 'Submitting...' : 'Submit Ticket'}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
};
