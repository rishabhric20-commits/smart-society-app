import React, { useState, useEffect } from 'react';
import { Visitor } from '../../types';
import { Shield, QrCode, LogIn, LogOut, Search, Car, UserCheck, AlertTriangle, Plus } from 'lucide-react';

interface SecurityDashboardProps {
  onOpenScanner: () => void;
}

export const SecurityDashboard: React.FC<SecurityDashboardProps> = ({ onOpenScanner }) => {
  const [visitors, setVisitors] = useState<Visitor[]>([]);
  const [searchPlate, setSearchPlate] = useState('');
  const [showDeliveryModal, setShowDeliveryModal] = useState(false);

  // Delivery form states
  const [deliveryAgent, setDeliveryAgent] = useState('');
  const [deliveryCompany, setDeliveryCompany] = useState('Swiggy');
  const [targetFlat, setTargetFlat] = useState('A-101');
  const [submitting, setSubmitting] = useState(false);

  const fetchVisitors = async () => {
    try {
      const res = await fetch('/api/visitors');
      if (res.ok) {
        const data = await res.json();
        setVisitors(data);
      }
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    fetchVisitors();
  }, []);

  const handleCheckOut = async (visitorId: string) => {
    try {
      const res = await fetch(`/api/visitors/${visitorId}/check-out`, { method: 'POST' });
      if (res.ok) {
        fetchVisitors();
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleLogUnexpectedDelivery = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!deliveryAgent.trim()) return;

    setSubmitting(true);
    try {
      const res = await fetch('/api/visitors', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: `${deliveryCompany} - ${deliveryAgent}`,
          phone: '+91 97777 88888',
          visitorType: 'DELIVERY',
          residentId: 'usr_resident_1',
          residentName: 'Rishabh',
          tower: 'Tower A',
          flatNo: targetFlat,
          expectedDate: new Date().toISOString().split('T')[0],
          expectedTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        })
      });

      if (res.ok) {
        setDeliveryAgent('');
        setShowDeliveryModal(false);
        fetchVisitors();
      }
    } catch (e) {
      console.error(e);
    } finally {
      setSubmitting(false);
    }
  };

  const filteredVisitors = visitors.filter(
    v => (v.vehicleNo && v.vehicleNo.toLowerCase().includes(searchPlate.toLowerCase())) ||
         v.name.toLowerCase().includes(searchPlate.toLowerCase()) ||
         v.flatNo.toLowerCase().includes(searchPlate.toLowerCase())
  );

  return (
    <div className="space-y-6">
      
      {/* Security Gate Banner */}
      <div className="bg-gradient-to-r from-amber-950 via-slate-900 to-slate-900 text-white rounded-2xl p-6 shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold text-amber-400 uppercase tracking-wider block">Gate 1 Main Entrance Guard Terminal</span>
          <h1 className="text-2xl font-extrabold tracking-tight">Security & Vehicle Verification</h1>
          <p className="text-xs text-slate-300 mt-1 max-w-xl">
            Scan resident visitor QR passes, log incoming delivery agents, and verify authorized vehicle license plates.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 shrink-0">
          <button
            onClick={onOpenScanner}
            className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl shadow-md transition-all flex items-center space-x-2"
          >
            <QrCode className="w-4 h-4" />
            <span>Scan Visitor QR Pass</span>
          </button>
          <button
            onClick={() => setShowDeliveryModal(true)}
            className="px-4 py-2.5 bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold rounded-xl shadow-md transition-all flex items-center space-x-2"
          >
            <Plus className="w-4 h-4" />
            <span>Log Delivery Entry</span>
          </button>
        </div>
      </div>

      {/* Vehicle / Visitor Search Bar */}
      <div className="relative">
        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
        <input
          type="text"
          placeholder="Search by Vehicle Plate (e.g. KA-01-MJ-4321), Flat No (e.g. A-101), or Visitor Name..."
          value={searchPlate}
          onChange={(e) => setSearchPlate(e.target.value)}
          className="w-full pl-9 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-hidden shadow-2xs"
        />
      </div>

      {/* Live Gate Feed Table */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h3 className="font-bold text-slate-900 text-base">Live Gate Entry / Exit Feed</h3>
          <span className="text-xs font-semibold px-2.5 py-0.5 bg-emerald-100 text-emerald-800 rounded-full">
            {visitors.filter(v => v.status === 'CHECKED_IN').length} Active Inside Premises
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-600">
            <thead className="bg-slate-50 text-slate-700 uppercase font-semibold border-b border-slate-200">
              <tr>
                <th className="p-3">Visitor & Category</th>
                <th className="p-3">Destination Flat</th>
                <th className="p-3">Vehicle Plate</th>
                <th className="p-3">Entry Time</th>
                <th className="p-3">Status</th>
                <th className="p-3 text-right">Gate Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredVisitors.map((vis) => (
                <tr key={vis.id} className="hover:bg-slate-50/80">
                  <td className="p-3 font-bold text-slate-900">
                    {vis.name}
                    <span className="text-[10px] font-normal text-slate-500 block">{vis.phone} • {vis.visitorType}</span>
                  </td>
                  <td className="p-3 font-medium text-slate-800">{vis.residentName} ({vis.flatNo})</td>
                  <td className="p-3 font-mono text-slate-800 font-semibold">{vis.vehicleNo || 'Walk-in'}</td>
                  <td className="p-3 text-slate-500">
                    {vis.entryTime ? new Date(vis.entryTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '-'}
                  </td>
                  <td className="p-3">
                    <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase ${
                      vis.status === 'CHECKED_IN' ? 'bg-emerald-100 text-emerald-800' :
                      vis.status === 'CHECKED_OUT' ? 'bg-slate-100 text-slate-600' : 'bg-purple-100 text-purple-800'
                    }`}>
                      {vis.status}
                    </span>
                  </td>
                  <td className="p-3 text-right">
                    {vis.status === 'CHECKED_IN' ? (
                      <button
                        type="button"
                        onClick={() => handleCheckOut(vis.id)}
                        className="px-2.5 py-1 bg-slate-800 hover:bg-slate-900 text-white font-bold rounded-lg text-xs shadow-2xs inline-flex items-center space-x-1"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                        <span>Record Exit</span>
                      </button>
                    ) : vis.status === 'EXPECTED' ? (
                      <button
                        type="button"
                        onClick={onOpenScanner}
                        className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg text-xs shadow-2xs inline-flex items-center space-x-1"
                      >
                        <LogIn className="w-3.5 h-3.5" />
                        <span>Scan & Check In</span>
                      </button>
                    ) : (
                      <span className="text-slate-400 font-semibold text-[11px]">Completed</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Unexpected Delivery Entry Modal */}
      {showDeliveryModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl overflow-hidden border border-slate-100 animate-in fade-in zoom-in-95">
            <div className="bg-slate-900 text-white p-4 flex items-center justify-between">
              <h3 className="font-bold text-base">Log Delivery Agent Entry</h3>
              <button onClick={() => setShowDeliveryModal(false)} className="p-1 rounded-lg hover:bg-slate-800 text-slate-400">
                &times;
              </button>
            </div>

            <form onSubmit={handleLogUnexpectedDelivery} className="p-6 space-y-4">
              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">Delivery Partner Service</label>
                <select
                  value={deliveryCompany}
                  onChange={(e) => setDeliveryCompany(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs"
                >
                  <option value="Swiggy">Swiggy Food</option>
                  <option value="Zomato">Zomato Food</option>
                  <option value="Blinkit">Blinkit Grocery</option>
                  <option value="Amazon">Amazon Parcel</option>
                  <option value="Flipkart">Flipkart Parcel</option>
                  <option value="Uber">Uber Cab</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">Agent Name</label>
                <input
                  type="text"
                  required
                  value={deliveryAgent}
                  onChange={(e) => setDeliveryAgent(e.target.value)}
                  placeholder="e.g. Ramesh Kumar"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">Destination Flat</label>
                <select
                  value={targetFlat}
                  onChange={(e) => setTargetFlat(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs"
                >
                  <option value="A-101">A-101 (Rishabh)</option>
                  <option value="A-102">A-102 (Aman Verma)</option>
                  <option value="A-103">A-103 (Priya Sharma)</option>
                  <option value="B-201">B-201 (Sunil Mehta)</option>
                </select>
              </div>

              <div className="pt-2 flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setShowDeliveryModal(false)}
                  className="px-4 py-2 border border-slate-300 rounded-lg text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-5 py-2 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs rounded-lg shadow-sm"
                >
                  {submitting ? 'Logging...' : 'Notify Resident & Allow Entry'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
