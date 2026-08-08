import React, { useState } from 'react';
import { FileSpreadsheet, Download, Printer, ShieldCheck, CheckCircle2 } from 'lucide-react';

export const AdminReportsView: React.FC = () => {
  const [exported, setExported] = useState(false);

  const handleExportCSV = () => {
    setExported(true);
    setTimeout(() => setExported(false), 3000);
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Society Audit Reports & Governance Logs</h2>
          <p className="text-xs text-slate-500 mt-1">
            Generate and export maintenance collection audits, vendor payment ledgers, gate entry security logs, and SLA reports.
          </p>
        </div>

        <button
          onClick={handleExportCSV}
          className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl shadow-md transition-all flex items-center justify-center space-x-2 shrink-0"
        >
          <Download className="w-4 h-4 text-emerald-400" />
          <span>{exported ? 'Exported CSV Data!' : 'Export All Audit Logs (.CSV)'}</span>
        </button>
      </div>

      {/* Audit Report Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-3">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
              <FileSpreadsheet className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-base">Annual Maintenance Dues Report</h3>
              <p className="text-xs text-slate-500">Comprehensive breakdown of paid vs pending flat dues</p>
            </div>
          </div>
          <p className="text-xs text-slate-600">
            Total Collection for 2026: <strong>₹57,60,000</strong> across 56 flats with 96.2% on-time payment rate.
          </p>
          <button
            onClick={() => window.print()}
            className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-lg border border-slate-200 inline-flex items-center space-x-1"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print Annual Ledger</span>
          </button>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-3">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-purple-50 text-purple-600 rounded-xl">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-base">Gate Visitor Security Audit</h3>
              <p className="text-xs text-slate-500">Daily QR entry/exit verification logs</p>
            </div>
          </div>
          <p className="text-xs text-slate-600">
            Recorded <strong>1,420 visitor entries</strong> in August with 100% pre-approval / resident notification compliance.
          </p>
          <button
            onClick={() => window.print()}
            className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-lg border border-slate-200 inline-flex items-center space-x-1"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print Security Log</span>
          </button>
        </div>

      </div>

    </div>
  );
};
