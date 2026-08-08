import React, { useState } from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import { Visitor } from '../types';
import { QrCode, Camera, CheckCircle2, XCircle, ShieldCheck, ArrowRight, X } from 'lucide-react';

interface QRScannerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onScanSuccess: (visitor: Visitor) => void;
}

export const QRScannerModal: React.FC<QRScannerModalProps> = ({ isOpen, onClose, onScanSuccess }) => {
  const [scannedToken, setScannedToken] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [verifiedVisitor, setVerifiedVisitor] = useState<Visitor | null>(null);

  if (!isOpen) return null;

  const handleScan = async (tokenToUse?: string) => {
    const token = tokenToUse || scannedToken;
    if (!token.trim()) return;

    setLoading(true);
    setErrorMsg('');
    setVerifiedVisitor(null);

    try {
      const res = await fetch('/api/visitors/scan-qr', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token: token.trim() })
      });
      const data = await res.json();

      if (res.ok && data.success) {
        setVerifiedVisitor(data.visitor);
      } else {
        setErrorMsg(data.message || 'Pass token not found or expired.');
      }
    } catch (e) {
      setErrorMsg('Error verifying pass. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleApproveEntry = async () => {
    if (!verifiedVisitor) return;
    try {
      const res = await fetch(`/api/visitors/${verifiedVisitor.id}/check-in`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ vehicleNo: verifiedVisitor.vehicleNo })
      });
      const data = await res.json();
      if (res.ok) {
        onScanSuccess(data.visitor);
        onClose();
      }
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl overflow-hidden border border-slate-100 animate-in fade-in zoom-in-95">
        
        {/* Header */}
        <div className="bg-slate-900 text-white p-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Camera className="w-5 h-5 text-emerald-400" />
            <h3 className="font-bold text-base">Gate Visitor Pass Scanner</h3>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          
          {/* Simulated Optical Camera Viewport */}
          <div className="relative bg-slate-950 rounded-xl p-6 text-center text-white border-2 border-dashed border-emerald-500/50 flex flex-col items-center justify-center min-h-[180px]">
            <div className="absolute inset-4 border border-emerald-400/30 rounded-lg pointer-events-none animate-pulse"></div>
            <QrCode className="w-12 h-12 text-emerald-400 mb-2" />
            <p className="text-xs text-slate-300 font-medium">Position QR Code within scanner bounds</p>
            <p className="text-[10px] text-slate-500 mt-1">Simulated Gate Camera Active</p>
          </div>

          {/* Quick Preset Pass Buttons for instant testing */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-600 block">Or Test Demo QR Tokens:</label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  setScannedToken('SMS_PASS_A101_RAHUL_98123');
                  handleScan('SMS_PASS_A101_RAHUL_98123');
                }}
                className="text-left px-3 py-2 bg-slate-50 hover:bg-slate-100 rounded-lg border border-slate-200 text-xs"
              >
                <span className="font-bold block text-slate-800">Rahul Sharma (Guest)</span>
                <span className="text-[10px] text-slate-500">Flat A-101 (Rishabh)</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setScannedToken('SMS_DEL_A101_SWIGGY');
                  handleScan('SMS_DEL_A101_SWIGGY');
                }}
                className="text-left px-3 py-2 bg-slate-50 hover:bg-slate-100 rounded-lg border border-slate-200 text-xs"
              >
                <span className="font-bold block text-slate-800">Swiggy Delivery</span>
                <span className="text-[10px] text-slate-500">Flat A-101 (Rishabh)</span>
              </button>
            </div>
          </div>

          {/* Manual Input */}
          <div className="flex space-x-2">
            <input
              type="text"
              value={scannedToken}
              onChange={(e) => setScannedToken(e.target.value)}
              placeholder="Paste or type QR Pass Token..."
              className="flex-1 px-3 py-2 rounded-lg border border-slate-300 text-sm focus:outline-hidden focus:ring-2 focus:ring-emerald-500"
            />
            <button
              type="button"
              onClick={() => handleScan()}
              disabled={loading}
              className="px-4 py-2 bg-emerald-600 text-white rounded-lg text-sm font-semibold hover:bg-emerald-700 disabled:opacity-50"
            >
              {loading ? 'Verifying...' : 'Verify'}
            </button>
          </div>

          {errorMsg && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg flex items-center space-x-2 text-xs text-red-700">
              <XCircle className="w-4 h-4 shrink-0 text-red-500" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Verified Pass Result Card */}
          {verifiedVisitor && (
            <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl space-y-3">
              <div className="flex items-center justify-between border-b border-emerald-200/60 pb-2">
                <div className="flex items-center space-x-2">
                  <ShieldCheck className="w-5 h-5 text-emerald-600" />
                  <span className="text-xs font-bold uppercase text-emerald-800">PASS VERIFIED & VALID</span>
                </div>
                <span className="text-xs font-semibold px-2 py-0.5 bg-emerald-200 text-emerald-900 rounded-full">
                  {verifiedVisitor.visitorType}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>
                  <span className="text-slate-500 block">Visitor Name</span>
                  <span className="font-bold text-slate-900">{verifiedVisitor.name}</span>
                </div>
                <div>
                  <span className="text-slate-500 block">Resident Destination</span>
                  <span className="font-bold text-slate-900">{verifiedVisitor.residentName} ({verifiedVisitor.flatNo})</span>
                </div>
                <div>
                  <span className="text-slate-500 block">Phone</span>
                  <span className="font-medium text-slate-800">{verifiedVisitor.phone}</span>
                </div>
                <div>
                  <span className="text-slate-500 block">Vehicle No</span>
                  <span className="font-medium text-slate-800">{verifiedVisitor.vehicleNo || 'Walk-in'}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleApproveEntry}
                className="w-full py-2.5 bg-emerald-600 text-white rounded-lg font-bold text-sm hover:bg-emerald-700 flex items-center justify-center space-x-2 shadow-md"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Approve Gate Entry & Check In</span>
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
