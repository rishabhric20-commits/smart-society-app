import React, { useState, useEffect } from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import { useAuth } from '../../context/AuthContext';
import { Visitor, VisitorType } from '../../types';
import { QrCode, Plus, UserCheck, Shield, Clock, CheckCircle2, XCircle, Share2, Copy, Check, Car } from 'lucide-react';

export const VisitorsView: React.FC = () => {
  const { currentUser } = useAuth();
  const [visitors, setVisitors] = useState<Visitor[]>([]);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [visitorType, setVisitorType] = useState<VisitorType>('GUEST');
  const [expectedDate, setExpectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [expectedTime, setExpectedTime] = useState('06:30 PM');
  const [vehicleNo, setVehicleNo] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [copiedToken, setCopiedToken] = useState('');
  const [selectedQRVisitor, setSelectedQRVisitor] = useState<Visitor | null>(null);

  const fetchVisitors = async () => {
    try {
      const res = await fetch(`/api/visitors?residentId=${currentUser.id}`);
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
  }, [currentUser]);

  const handleCreatePass = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;

    setSubmitting(true);
    try {
      const res = await fetch('/api/visitors', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          phone,
          visitorType,
          residentId: currentUser.id,
          residentName: currentUser.name,
          tower: currentUser.tower || 'Tower A',
          flatNo: currentUser.flatNo || 'A-101',
          expectedDate,
          expectedTime,
          vehicleNo: vehicleNo || undefined
        })
      });

      if (res.ok) {
        const data = await res.json();
        setName('');
        setPhone('');
        setVehicleNo('');
        setShowCreateModal(false);
        setSelectedQRVisitor(data.visitor);
        fetchVisitors();
      }
    } catch (e) {
      console.error(e);
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyPass = (token: string) => {
    navigator.clipboard.writeText(token);
    setCopiedToken(token);
    setTimeout(() => setCopiedToken(''), 3000);
  };

  return (
    <div className="space-y-6">
      
      {/* Header Banner */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Gate Visitor & Delivery Pre-Approval</h2>
          <p className="text-xs text-slate-500 mt-1">
            Generate digital QR entry passes for guests, Swiggy/Zomato deliveries, cab drivers, or home service workers.
          </p>
        </div>

        <button
          onClick={() => setShowCreateModal(true)}
          className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-sm transition-all flex items-center justify-center space-x-2 shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>New Visitor Pass</span>
        </button>
      </div>

      {/* Active Expected Visitors Cards */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold text-slate-900">Today's Active Gate Passes</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {visitors.map((v) => (
            <div key={v.id} className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-3 hover:border-slate-300 transition-all">
              
              <div className="flex items-start justify-between border-b border-slate-100 pb-3">
                <div>
                  <span className="text-[10px] font-bold uppercase px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded-full">
                    {v.visitorType}
                  </span>
                  <h4 className="text-base font-bold text-slate-900 mt-1">{v.name}</h4>
                  <span className="text-xs text-slate-500">{v.phone}</span>
                </div>

                <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full uppercase ${
                  v.status === 'CHECKED_IN' ? 'bg-emerald-100 text-emerald-800' :
                  v.status === 'CHECKED_OUT' ? 'bg-slate-100 text-slate-600' : 'bg-purple-100 text-purple-800'
                }`}>
                  {v.status}
                </span>
              </div>

              <div className="space-y-1.5 text-xs text-slate-600 bg-slate-50 p-3 rounded-xl">
                <div className="flex justify-between">
                  <span>Expected Date & Time</span>
                  <span className="font-semibold text-slate-900">{v.expectedDate} @ {v.expectedTime}</span>
                </div>
                {v.vehicleNo && (
                  <div className="flex justify-between">
                    <span>Vehicle Plate</span>
                    <span className="font-mono font-semibold text-slate-900">{v.vehicleNo}</span>
                  </div>
                )}
                {v.entryTime && (
                  <div className="flex justify-between text-emerald-700">
                    <span>Gate Entry Recorded</span>
                    <span className="font-bold">{new Date(v.entryTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  </div>
                )}
              </div>

              {/* QR Pass Code Action */}
              <div className="pt-2 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setSelectedQRVisitor(v)}
                  className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-lg flex items-center space-x-1.5 shadow-xs"
                >
                  <QrCode className="w-3.5 h-3.5 text-emerald-400" />
                  <span>View QR Code</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleCopyPass(v.qrCodeToken)}
                  className="p-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs"
                  title="Copy Pass Code"
                >
                  {copiedToken === v.qrCodeToken ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

            </div>
          ))}
        </div>
      </div>

      {/* Create Visitor Pass Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl overflow-hidden border border-slate-100 animate-in fade-in zoom-in-95">
            <div className="bg-slate-900 text-white p-4 flex items-center justify-between">
              <h3 className="font-bold text-base">Generate Gate Entry QR Pass</h3>
              <button onClick={() => setShowCreateModal(false)} className="p-1 rounded-lg hover:bg-slate-800 text-slate-400">
                &times;
              </button>
            </div>

            <form onSubmit={handleCreatePass} className="p-6 space-y-4">
              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">Visitor Category</label>
                <div className="grid grid-cols-4 gap-2">
                  {(['GUEST', 'DELIVERY', 'CAB', 'SERVICE'] as VisitorType[]).map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setVisitorType(type)}
                      className={`p-2 rounded-lg border text-xs font-bold text-center transition-all ${
                        visitorType === type
                          ? 'bg-emerald-50 border-emerald-600 text-emerald-900 ring-1 ring-emerald-500'
                          : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">Visitor / Driver Full Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Rahul Sharma or Swiggy Agent"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">Mobile Phone Number</label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g. +91 98123 45678"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-hidden"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">Expected Date</label>
                  <input
                    type="date"
                    required
                    value={expectedDate}
                    onChange={(e) => setExpectedDate(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">Expected Time</label>
                  <input
                    type="text"
                    required
                    value={expectedTime}
                    onChange={(e) => setExpectedTime(e.target.value)}
                    placeholder="e.g. 06:30 PM"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-hidden"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">Vehicle Plate No (Optional)</label>
                <input
                  type="text"
                  value={vehicleNo}
                  onChange={(e) => setVehicleNo(e.target.value)}
                  placeholder="e.g. KA-01-MJ-4321"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-hidden font-mono"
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
                  {submitting ? 'Generating Pass...' : 'Generate Pass'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Display Generated QR Code Pass Modal */}
      {selectedQRVisitor && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full shadow-2xl p-6 text-center space-y-4 border border-slate-100 animate-in fade-in zoom-in-95">
            <div className="space-y-1">
              <span className="text-[10px] font-bold uppercase px-2.5 py-0.5 bg-emerald-100 text-emerald-800 rounded-full">
                {selectedQRVisitor.visitorType} PASS
              </span>
              <h3 className="text-lg font-extrabold text-slate-900">{selectedQRVisitor.name}</h3>
              <p className="text-xs text-slate-500">Destination: {selectedQRVisitor.flatNo} ({selectedQRVisitor.residentName})</p>
            </div>

            {/* Rendered QR Code Canvas */}
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl inline-block shadow-inner">
              <QRCodeCanvas
                value={selectedQRVisitor.qrCodeToken}
                size={180}
                bgColor={"#f8fafc"}
                fgColor={"#0f172a"}
                level={"H"}
              />
            </div>

            <div className="bg-slate-100 p-2.5 rounded-xl font-mono text-xs text-slate-800 break-all font-bold">
              {selectedQRVisitor.qrCodeToken}
            </div>

            <p className="text-[11px] text-slate-400">Share this QR code or token code with the visitor for gate verification.</p>

            <button
              type="button"
              onClick={() => setSelectedQRVisitor(null)}
              className="w-full py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl shadow-xs"
            >
              Close
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
