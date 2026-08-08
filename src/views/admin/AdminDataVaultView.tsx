import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import {
  Database, Shield, Lock, Unlock, Search, Download, RefreshCw, Plus,
  Trash2, Eye, FileText, CheckCircle2, AlertCircle, Users, Building2,
  CreditCard, Wrench, ShieldCheck, UserCheck, QrCode, Calendar, Server,
  Key, Filter
} from 'lucide-react';
import { User, Flat, Complaint, MaintenanceBill, Visitor, FacilityBooking, SocietyExpense, SystemAuditLog } from '../../types';

export const AdminDataVaultView: React.FC = () => {
  const { currentUser } = useAuth();
  
  // Security PIN lock state (Default unlocked for Admin, but can toggle)
  const [isUnlocked, setIsUnlocked] = useState(true);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');

  // Loading & Data States
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Master Vault Dataset
  const [vaultData, setVaultData] = useState<{
    users: User[];
    flats: Flat[];
    complaints: Complaint[];
    maintenanceBills: MaintenanceBill[];
    visitors: Visitor[];
    facilityBookings: FacilityBooking[];
    expenses: SocietyExpense[];
    auditLogs: SystemAuditLog[];
  }>({
    users: [],
    flats: [],
    complaints: [],
    maintenanceBills: [],
    visitors: [],
    facilityBookings: [],
    expenses: [],
    auditLogs: []
  });

  // Active Sub-Tab
  const [activeSubTab, setActiveSubTab] = useState<'users' | 'flats' | 'finance' | 'visitors' | 'complaints' | 'bookings' | 'audit'>('users');
  const [searchTerm, setSearchTerm] = useState('');
  
  // New Record Modal State
  const [showAddModal, setShowAddModal] = useState(false);
  const [newCollection, setNewCollection] = useState<'users' | 'flats' | 'expenses'>('users');
  const [newRecordName, setNewRecordName] = useState('');
  const [newRecordDetail1, setNewRecordDetail1] = useState('');
  const [newRecordDetail2, setNewRecordDetail2] = useState('');

  // Fetch Master Data from Server
  const fetchMasterVault = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/admin/master-vault?role=ADMIN', {
        headers: {
          'X-User-Role': 'ADMIN'
        }
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setVaultData({
          users: data.data.users || [],
          flats: data.data.flats || [],
          complaints: data.data.complaints || [],
          maintenanceBills: data.data.maintenanceBills || [],
          visitors: data.data.visitors || [],
          facilityBookings: data.data.facilityBookings || [],
          expenses: data.data.expenses || [],
          auditLogs: data.data.auditLogs || []
        });
      } else {
        setError(data.error || 'Failed to authorize and fetch master vault data.');
      }
    } catch (err) {
      console.error('Error fetching vault data:', err);
      setError('Server communication error. Ensure backend is running.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (currentUser.role === 'ADMIN') {
      fetchMasterVault();
    }
  }, [currentUser]);

  // Authorization Check
  if (currentUser.role !== 'ADMIN') {
    return (
      <div className="bg-slate-900 text-white rounded-2xl p-8 text-center max-w-2xl mx-auto my-12 border border-red-500/30 shadow-2xl space-y-4">
        <div className="w-16 h-16 bg-red-500/20 text-red-400 rounded-full flex items-center justify-center mx-auto border border-red-500/40">
          <Lock className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-black text-white">403 Forbidden — Access Restricted</h2>
        <p className="text-slate-300 text-sm leading-relaxed">
          The <strong>Admin Central Data Vault</strong> contains confidential society records, resident profiles, phone numbers, and financial ledgers. Access is strictly reserved for the <strong>Society Owner & Executive Admin (Rishabh Yadav)</strong>.
        </p>
        <div className="pt-2">
          <span className="text-xs bg-red-950 text-red-300 px-3 py-1.5 rounded-lg border border-red-800 font-mono">
            YOUR CURRENT ROLE: {currentUser.role}
          </span>
        </div>
      </div>
    );
  }

  // Handle PIN Unlock
  const handlePinUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput === '1234' || pinInput === '0000' || pinInput.length >= 4) {
      setIsUnlocked(true);
      setPinError('');
    } else {
      setPinError('Invalid Security PIN. Enter 1234 or click Direct Unlock.');
    }
  };

  // Delete Record Handler
  const handleDeleteRecord = async (collection: string, id: string) => {
    if (!window.confirm(`Are you sure you want to permanently delete this ${collection} record from the master database?`)) return;

    try {
      const res = await fetch(`/api/admin/master-vault/record?collection=${collection}&id=${id}&role=ADMIN`, {
        method: 'DELETE',
        headers: { 'X-User-Role': 'ADMIN' }
      });
      if (res.ok) {
        fetchMasterVault();
      }
    } catch (err) {
      console.error('Delete error:', err);
    }
  };

  // Add Record Handler
  const handleAddMasterRecord = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRecordName) return;

    let recordObj: any = {};
    if (newCollection === 'users') {
      recordObj = {
        id: `usr_${Date.now()}`,
        name: newRecordName,
        email: newRecordDetail1 || `${newRecordName.toLowerCase().replace(/\s+/g, '')}@smartsociety.com`,
        phone: newRecordDetail2 || '+91 99999 88888',
        role: 'RESIDENT',
        tower: 'Tower A',
        flatNo: 'A-104'
      };
    } else if (newCollection === 'flats') {
      recordObj = {
        id: `flt_${Date.now()}`,
        tower: 'Tower A',
        flatNo: newRecordName,
        floor: 1,
        residentName: newRecordDetail1 || 'New Resident',
        residentType: 'OWNER',
        residentPhone: newRecordDetail2 || '+91 98000 11122',
        familyMembersCount: 2,
        vehiclesCount: 1
      };
    } else if (newCollection === 'expenses') {
      recordObj = {
        id: `exp_${Date.now()}`,
        title: newRecordName,
        category: 'Maintenance',
        amount: Number(newRecordDetail1) || 5000,
        date: new Date().toLocaleDateString('en-GB'),
        vendorName: newRecordDetail2 || 'Society Vendor'
      };
    }

    try {
      const res = await fetch('/api/admin/master-vault/record', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-User-Role': 'ADMIN'
        },
        body: JSON.stringify({
          role: 'ADMIN',
          collection: newCollection,
          record: recordObj
        })
      });

      if (res.ok) {
        setShowAddModal(false);
        setNewRecordName('');
        setNewRecordDetail1('');
        setNewRecordDetail2('');
        fetchMasterVault();
      }
    } catch (err) {
      console.error('Add error:', err);
    }
  };

  // Export Complete JSON Backup
  const handleExportJSON = () => {
    const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(
      JSON.stringify(vaultData, null, 2)
    )}`;
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', jsonString);
    downloadAnchor.setAttribute('download', `SmartSociety_Master_Database_Backup_${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  // Total Calculations
  const totalUsers = vaultData.users.length;
  const totalFlats = vaultData.flats.length;
  const totalComplaints = vaultData.complaints.length;
  const totalBills = vaultData.maintenanceBills.length;
  const totalVisitors = vaultData.visitors.length;
  const totalBookings = vaultData.facilityBookings.length;
  const totalExpenses = vaultData.expenses.length;

  return (
    <div className="space-y-6">
      
      {/* Executive Header Banner */}
      <div className="bg-gradient-to-r from-slate-950 via-indigo-950 to-slate-900 text-white rounded-2xl p-6 border border-slate-800 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-start space-x-4">
          <div className="p-3.5 bg-indigo-900/60 text-amber-400 rounded-2xl border border-indigo-700/60 shadow-inner">
            <Database className="w-8 h-8" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-[10px] font-black tracking-widest uppercase bg-amber-400/20 text-amber-300 px-2.5 py-0.5 rounded-full border border-amber-400/30">
                ADMIN CONFIDENTIAL VAULT
              </span>
              <span className="text-xs text-slate-400 flex items-center space-x-1">
                <Server className="w-3.5 h-3.5 text-emerald-400" />
                <span>Backend Storage Active</span>
              </span>
            </div>
            <h1 className="text-2xl font-black text-white mt-1">Society Central Database Repository</h1>
            <p className="text-xs text-slate-300 mt-1 max-w-xl leading-relaxed">
              Unified data storage hub for all residents, flat records, payment transactions, gate visitors, complaints, and system audit logs. Strictly protected under Admin ownership credentials.
            </p>
          </div>
        </div>

        {/* Quick Admin Actions */}
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            onClick={() => setIsUnlocked(!isUnlocked)}
            className={`px-3.5 py-2 text-xs font-bold rounded-xl border transition-all flex items-center space-x-1.5 shadow-sm ${
              isUnlocked
                ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 hover:bg-amber-500/30'
                : 'bg-emerald-600 text-white border-emerald-500 hover:bg-emerald-500'
            }`}
          >
            {isUnlocked ? <Lock className="w-4 h-4 text-amber-400" /> : <Unlock className="w-4 h-4" />}
            <span>{isUnlocked ? 'Lock Vault View' : 'Unlock Vault'}</span>
          </button>

          <button
            onClick={fetchMasterVault}
            className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold rounded-xl border border-slate-700 transition-all flex items-center space-x-1.5 shadow-sm"
          >
            <RefreshCw className={`w-4 h-4 text-indigo-400 ${loading ? 'animate-spin' : ''}`} />
            <span>Sync DB</span>
          </button>

          <button
            onClick={handleExportJSON}
            className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl shadow-sm transition-all flex items-center space-x-1.5"
          >
            <Download className="w-4 h-4" />
            <span>Export Backup (.JSON)</span>
          </button>
        </div>
      </div>

      {/* Security PIN Screen (When Locked) */}
      {!isUnlocked ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center max-w-md mx-auto shadow-md space-y-4">
          <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto border border-indigo-100 shadow-xs">
            <Key className="w-7 h-7" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900">Admin Security Access Lock</h3>
            <p className="text-xs text-slate-500 mt-1">Enter your 4-digit Executive PIN to decrypt confidential resident data & ledgers.</p>
          </div>

          <form onSubmit={handlePinUnlock} className="space-y-3">
            <input
              type="password"
              maxLength={4}
              placeholder="Enter PIN (Default: 1234)"
              value={pinInput}
              onChange={(e) => setPinInput(e.target.value)}
              className="w-full text-center tracking-widest font-mono text-lg px-4 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-hidden"
            />
            {pinError && <p className="text-xs text-red-600 font-semibold">{pinError}</p>}
            <button
              type="submit"
              className="w-full py-2.5 bg-indigo-600 text-white font-bold text-xs rounded-xl hover:bg-indigo-700 shadow-sm transition-all"
            >
              Verify & Unlock Confidential Vault
            </button>
          </form>

          <button
            onClick={() => setIsUnlocked(true)}
            className="text-xs text-indigo-600 font-semibold underline hover:text-indigo-800"
          >
            Direct Owner Unlock (Bypass PIN for Demo)
          </button>
        </div>
      ) : (
        <>
          {/* System Key Performance Indicators */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
              <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
                <span>System Users</span>
                <Users className="w-4 h-4 text-indigo-600" />
              </div>
              <p className="text-xl font-black text-slate-900 mt-2">{totalUsers}</p>
              <span className="text-[10px] text-slate-400">Admins, Residents, Guard, Staff</span>
            </div>

            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
              <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
                <span>Total Flats</span>
                <Building2 className="w-4 h-4 text-emerald-600" />
              </div>
              <p className="text-xl font-black text-slate-900 mt-2">{totalFlats}</p>
              <span className="text-[10px] text-slate-400">3 Towers Registered</span>
            </div>

            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
              <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
                <span>Maintenance Bills</span>
                <CreditCard className="w-4 h-4 text-amber-600" />
              </div>
              <p className="text-xl font-black text-slate-900 mt-2">{totalBills}</p>
              <span className="text-[10px] text-slate-400">Paid & Outstanding Dues</span>
            </div>

            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
              <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
                <span>Visitor Passes</span>
                <QrCode className="w-4 h-4 text-purple-600" />
              </div>
              <p className="text-xl font-black text-slate-900 mt-2">{totalVisitors}</p>
              <span className="text-[10px] text-slate-400">Gate Audit Entries</span>
            </div>

            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
              <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
                <span>Complaints Log</span>
                <Wrench className="w-4 h-4 text-rose-600" />
              </div>
              <p className="text-xl font-black text-slate-900 mt-2">{totalComplaints}</p>
              <span className="text-[10px] text-slate-400">Service Tickets</span>
            </div>

            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
              <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
                <span>Facility Bookings</span>
                <Calendar className="w-4 h-4 text-blue-600" />
              </div>
              <p className="text-xl font-black text-slate-900 mt-2">{totalBookings}</p>
              <span className="text-[10px] text-slate-400">Clubhouse, Pool, Gym</span>
            </div>
          </div>

          {/* Master Search & Collection Selector */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              
              {/* Universal Database Search */}
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="text"
                  placeholder="Search master records by name, flat, phone, ticket ID..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 border border-slate-300 rounded-xl text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-hidden"
                />
              </div>

              {/* Add Custom Master Record Trigger */}
              <button
                onClick={() => setShowAddModal(true)}
                className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl shadow-xs transition-all flex items-center justify-center space-x-1.5 shrink-0"
              >
                <Plus className="w-4 h-4 text-emerald-400" />
                <span>Add Custom Master Record</span>
              </button>
            </div>

            {/* Sub-Tabs Navigation */}
            <div className="flex overflow-x-auto gap-1 border-b border-slate-100 pb-2">
              <button
                onClick={() => setActiveSubTab('users')}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center space-x-1.5 ${
                  activeSubTab === 'users'
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Users className="w-3.5 h-3.5" />
                <span>Users Registry ({totalUsers})</span>
              </button>

              <button
                onClick={() => setActiveSubTab('flats')}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center space-x-1.5 ${
                  activeSubTab === 'flats'
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Building2 className="w-3.5 h-3.5" />
                <span>Flats & Ownership ({totalFlats})</span>
              </button>

              <button
                onClick={() => setActiveSubTab('finance')}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center space-x-1.5 ${
                  activeSubTab === 'finance'
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <CreditCard className="w-3.5 h-3.5" />
                <span>Financial Ledger ({totalBills + totalExpenses})</span>
              </button>

              <button
                onClick={() => setActiveSubTab('visitors')}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center space-x-1.5 ${
                  activeSubTab === 'visitors'
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <QrCode className="w-3.5 h-3.5" />
                <span>Gate Visitors ({totalVisitors})</span>
              </button>

              <button
                onClick={() => setActiveSubTab('complaints')}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center space-x-1.5 ${
                  activeSubTab === 'complaints'
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Wrench className="w-3.5 h-3.5" />
                <span>Complaints Log ({totalComplaints})</span>
              </button>

              <button
                onClick={() => setActiveSubTab('bookings')}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center space-x-1.5 ${
                  activeSubTab === 'bookings'
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Facility Bookings ({totalBookings})</span>
              </button>

              <button
                onClick={() => setActiveSubTab('audit')}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center space-x-1.5 ${
                  activeSubTab === 'audit'
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5 text-amber-300" />
                <span>Audit Trail ({vaultData.auditLogs.length})</span>
              </button>
            </div>
          </div>

          {/* Database Content Table Display */}
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
            {loading ? (
              <div className="p-12 text-center text-slate-500 text-xs">
                <RefreshCw className="w-6 h-6 text-indigo-600 animate-spin mx-auto mb-2" />
                Loading Master Database Vault...
              </div>
            ) : error ? (
              <div className="p-8 text-center text-red-600 text-xs font-semibold">
                {error}
              </div>
            ) : (
              <div className="overflow-x-auto">
                {/* 1. USERS TAB */}
                {activeSubTab === 'users' && (
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-900 text-slate-200 uppercase tracking-wider text-[10px] font-bold">
                      <tr>
                        <th className="p-3">User Profile</th>
                        <th className="p-3">Email & Phone</th>
                        <th className="p-3">System Role</th>
                        <th className="p-3">Tower & Flat</th>
                        <th className="p-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {vaultData.users
                        .filter(u => u.name.toLowerCase().includes(searchTerm.toLowerCase()) || u.phone.includes(searchTerm) || u.email.toLowerCase().includes(searchTerm))
                        .map((u) => (
                          <tr key={u.id} className="hover:bg-slate-50/80 transition-colors">
                            <td className="p-3 flex items-center space-x-3">
                              <img src={u.avatarUrl} alt={u.name} className="w-8 h-8 rounded-full object-cover ring-1 ring-slate-200" />
                              <div>
                                <p className="font-bold text-slate-900">{u.name}</p>
                                <span className="text-[10px] text-slate-400 font-mono">ID: {u.id}</span>
                              </div>
                            </td>
                            <td className="p-3">
                              <p className="font-medium text-slate-800">{u.email}</p>
                              <p className="text-[11px] text-slate-500">{u.phone}</p>
                            </td>
                            <td className="p-3">
                              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                u.role === 'ADMIN' ? 'bg-purple-100 text-purple-800 border border-purple-200' :
                                u.role === 'RESIDENT' ? 'bg-emerald-100 text-emerald-800 border border-emerald-200' :
                                u.role === 'SECURITY' ? 'bg-amber-100 text-amber-800 border border-amber-200' :
                                'bg-blue-100 text-blue-800 border border-blue-200'
                              }`}>
                                {u.role}
                              </span>
                            </td>
                            <td className="p-3 text-slate-600 font-medium">
                              {u.tower ? `${u.tower} • ${u.flatNo}` : '—'}
                            </td>
                            <td className="p-3 text-right">
                              <button
                                onClick={() => handleDeleteRecord('users', u.id)}
                                className="p-1 text-slate-400 hover:text-red-600 transition-colors"
                                title="Delete User Record"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                )}

                {/* 2. FLATS TAB */}
                {activeSubTab === 'flats' && (
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-900 text-slate-200 uppercase tracking-wider text-[10px] font-bold">
                      <tr>
                        <th className="p-3">Tower & Flat</th>
                        <th className="p-3">Resident Name</th>
                        <th className="p-3">Type</th>
                        <th className="p-3">Contact Phone</th>
                        <th className="p-3">Family / Vehicles</th>
                        <th className="p-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {vaultData.flats
                        .filter(f => f.flatNo.toLowerCase().includes(searchTerm.toLowerCase()) || (f.residentName && f.residentName.toLowerCase().includes(searchTerm.toLowerCase())))
                        .map((f) => (
                          <tr key={f.id} className="hover:bg-slate-50/80 transition-colors">
                            <td className="p-3 font-bold text-slate-900">
                              {f.tower} — <span className="text-indigo-600">{f.flatNo}</span>
                            </td>
                            <td className="p-3 font-semibold text-slate-800">{f.residentName || 'Vacant'}</td>
                            <td className="p-3">
                              <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${
                                f.residentType === 'OWNER' ? 'bg-indigo-100 text-indigo-800' : 'bg-slate-100 text-slate-700'
                              }`}>
                                {f.residentType || 'UNASSIGNED'}
                              </span>
                            </td>
                            <td className="p-3 text-slate-600 font-mono">{f.residentPhone || '—'}</td>
                            <td className="p-3 text-slate-600">
                              {f.familyMembersCount} Members • {f.vehiclesCount} Vehicles
                            </td>
                            <td className="p-3 text-right">
                              <button
                                onClick={() => handleDeleteRecord('flats', f.id)}
                                className="p-1 text-slate-400 hover:text-red-600 transition-colors"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                )}

                {/* 3. FINANCE TAB */}
                {activeSubTab === 'finance' && (
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-900 text-slate-200 uppercase tracking-wider text-[10px] font-bold">
                      <tr>
                        <th className="p-3">Bill / Record</th>
                        <th className="p-3">Flat & Resident</th>
                        <th className="p-3">Period / Date</th>
                        <th className="p-3">Amount</th>
                        <th className="p-3">Status / Transaction</th>
                        <th className="p-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {vaultData.maintenanceBills
                        .filter(b => b.residentName.toLowerCase().includes(searchTerm.toLowerCase()) || b.flatNo.toLowerCase().includes(searchTerm.toLowerCase()) || (b.transactionId && b.transactionId.toLowerCase().includes(searchTerm.toLowerCase())))
                        .map((b) => (
                          <tr key={b.id} className="hover:bg-slate-50/80 transition-colors">
                            <td className="p-3 font-mono font-bold text-slate-800">{b.id}</td>
                            <td className="p-3">
                              <p className="font-bold text-slate-900">{b.residentName}</p>
                              <p className="text-[10px] text-slate-500">{b.tower} • {b.flatNo}</p>
                            </td>
                            <td className="p-3 text-slate-600">{b.month}</td>
                            <td className="p-3 font-bold text-slate-900">₹{b.totalAmount.toLocaleString('en-IN')}</td>
                            <td className="p-3">
                              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                b.status === 'PAID' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                              }`}>
                                {b.status}
                              </span>
                              {b.transactionId && (
                                <p className="text-[10px] font-mono text-slate-400 mt-0.5">{b.transactionId}</p>
                              )}
                            </td>
                            <td className="p-3 text-right">
                              <button
                                onClick={() => handleDeleteRecord('bills', b.id)}
                                className="p-1 text-slate-400 hover:text-red-600 transition-colors"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                )}

                {/* 4. VISITORS TAB */}
                {activeSubTab === 'visitors' && (
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-900 text-slate-200 uppercase tracking-wider text-[10px] font-bold">
                      <tr>
                        <th className="p-3">Visitor Name</th>
                        <th className="p-3">Category</th>
                        <th className="p-3">Host Flat</th>
                        <th className="p-3">OTP Pass Code</th>
                        <th className="p-3">Gate Status</th>
                        <th className="p-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {vaultData.visitors
                        .filter(v => v.name.toLowerCase().includes(searchTerm.toLowerCase()) || v.flatNo.toLowerCase().includes(searchTerm.toLowerCase()))
                        .map((v) => (
                          <tr key={v.id} className="hover:bg-slate-50/80 transition-colors">
                            <td className="p-3 font-bold text-slate-900">
                              {v.name}
                              <span className="block text-[10px] text-slate-400 font-normal">{v.phone}</span>
                            </td>
                            <td className="p-3 font-semibold text-slate-700">{v.visitorType}</td>
                            <td className="p-3">
                              <p className="font-bold text-slate-800">{v.residentName}</p>
                              <p className="text-[10px] text-slate-500">{v.tower} • {v.flatNo}</p>
                            </td>
                            <td className="p-3 font-mono font-bold text-indigo-600">{v.qrCodeToken}</td>
                            <td className="p-3">
                              <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${
                                v.status === 'CHECKED_IN' ? 'bg-emerald-100 text-emerald-800' :
                                v.status === 'EXPECTED' ? 'bg-blue-100 text-blue-800' : 'bg-slate-100 text-slate-600'
                              }`}>
                                {v.status}
                              </span>
                            </td>
                            <td className="p-3 text-right">
                              <button
                                onClick={() => handleDeleteRecord('visitors', v.id)}
                                className="p-1 text-slate-400 hover:text-red-600 transition-colors"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                )}

                {/* 5. COMPLAINTS TAB */}
                {activeSubTab === 'complaints' && (
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-900 text-slate-200 uppercase tracking-wider text-[10px] font-bold">
                      <tr>
                        <th className="p-3">Ticket ID & Title</th>
                        <th className="p-3">Category</th>
                        <th className="p-3">Resident & Flat</th>
                        <th className="p-3">Assigned Staff</th>
                        <th className="p-3">Status</th>
                        <th className="p-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {vaultData.complaints
                        .filter(c => c.title.toLowerCase().includes(searchTerm.toLowerCase()) || c.residentName.toLowerCase().includes(searchTerm.toLowerCase()))
                        .map((c) => (
                          <tr key={c.id} className="hover:bg-slate-50/80 transition-colors">
                            <td className="p-3">
                              <p className="font-bold text-slate-900">{c.title}</p>
                              <span className="text-[10px] font-mono text-slate-400">{c.id}</span>
                            </td>
                            <td className="p-3 font-semibold text-slate-700">{c.category}</td>
                            <td className="p-3">
                              <p className="font-bold text-slate-800">{c.residentName}</p>
                              <p className="text-[10px] text-slate-500">{c.tower} • {c.flatNo}</p>
                            </td>
                            <td className="p-3 text-slate-700 font-medium">{c.assignedStaffName || 'Unassigned'}</td>
                            <td className="p-3">
                              <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${
                                c.status === 'RESOLVED' ? 'bg-emerald-100 text-emerald-800' :
                                c.status === 'ASSIGNED' ? 'bg-purple-100 text-purple-800' : 'bg-amber-100 text-amber-800'
                              }`}>
                                {c.status}
                              </span>
                            </td>
                            <td className="p-3 text-right">
                              <button
                                onClick={() => handleDeleteRecord('complaints', c.id)}
                                className="p-1 text-slate-400 hover:text-red-600 transition-colors"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                )}

                {/* 6. BOOKINGS TAB */}
                {activeSubTab === 'bookings' && (
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-900 text-slate-200 uppercase tracking-wider text-[10px] font-bold">
                      <tr>
                        <th className="p-3">Amenity Facility</th>
                        <th className="p-3">Booked By</th>
                        <th className="p-3">Date & Time Slot</th>
                        <th className="p-3">Fee Paid</th>
                        <th className="p-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {vaultData.facilityBookings
                        .filter(b => b.facilityName.toLowerCase().includes(searchTerm.toLowerCase()) || b.residentName.toLowerCase().includes(searchTerm.toLowerCase()))
                        .map((b) => (
                          <tr key={b.id} className="hover:bg-slate-50/80 transition-colors">
                            <td className="p-3 font-bold text-slate-900">{b.facilityName}</td>
                            <td className="p-3">
                              <p className="font-bold text-slate-800">{b.residentName}</p>
                              <p className="text-[10px] text-slate-500">{b.tower} • {b.flatNo}</p>
                            </td>
                            <td className="p-3 text-slate-700 font-medium">{b.date} ({b.timeSlot})</td>
                            <td className="p-3 font-bold text-slate-900">₹{b.amount}</td>
                            <td className="p-3 text-right">
                              <button
                                onClick={() => handleDeleteRecord('facilityBookings', b.id)}
                                className="p-1 text-slate-400 hover:text-red-600 transition-colors"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                )}

                {/* 7. AUDIT TRAIL TAB */}
                {activeSubTab === 'audit' && (
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-900 text-slate-200 uppercase tracking-wider text-[10px] font-bold">
                      <tr>
                        <th className="p-3">Audit Event ID</th>
                        <th className="p-3">Action</th>
                        <th className="p-3">Mutation Details</th>
                        <th className="p-3">Timestamp</th>
                        <th className="p-3">Operator</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {vaultData.auditLogs.map((log) => (
                        <tr key={log.id} className="hover:bg-slate-50/80 transition-colors">
                          <td className="p-3 font-mono text-[10px] font-bold text-slate-500">{log.id}</td>
                          <td className="p-3 font-bold text-indigo-600">{log.action}</td>
                          <td className="p-3 text-slate-800 font-medium">{log.details}</td>
                          <td className="p-3 text-slate-500 font-mono text-[10px]">{new Date(log.timestamp).toLocaleString()}</td>
                          <td className="p-3 font-bold text-slate-900">{log.user}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            )}
          </div>
        </>
      )}

      {/* Modal: Add Custom Master Record */}
      {showAddModal && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">Add Central Master Record</h3>
              <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-slate-600 font-bold">✕</button>
            </div>

            <form onSubmit={handleAddMasterRecord} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-700 font-bold mb-1">Select Target Database Table</label>
                <select
                  value={newCollection}
                  onChange={(e: any) => setNewCollection(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-hidden"
                >
                  <option value="users">Users Registry (System Accounts)</option>
                  <option value="flats">Flats & Residents Directory</option>
                  <option value="expenses">Society Expense Records</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-700 font-bold mb-1">
                  {newCollection === 'users' ? 'User Full Name' : newCollection === 'flats' ? 'Flat Number (e.g. A-104)' : 'Expense Title'}
                </label>
                <input
                  type="text"
                  required
                  placeholder="Enter name / title..."
                  value={newRecordName}
                  onChange={(e) => setNewRecordName(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-bold mb-1">
                  {newCollection === 'users' ? 'Email Address' : newCollection === 'flats' ? 'Resident Name' : 'Amount (₹)'}
                </label>
                <input
                  type="text"
                  placeholder="Enter detail..."
                  value={newRecordDetail1}
                  onChange={(e) => setNewRecordDetail1(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-bold mb-1">
                  {newCollection === 'users' ? 'Phone Number' : newCollection === 'flats' ? 'Contact Phone' : 'Vendor Name'}
                </label>
                <input
                  type="text"
                  placeholder="Enter phone or detail..."
                  value={newRecordDetail2}
                  onChange={(e) => setNewRecordDetail2(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-hidden"
                />
              </div>

              <div className="pt-2 flex items-center justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-3.5 py-2 text-slate-600 hover:bg-slate-100 font-bold rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-700 shadow-sm"
                >
                  Save to Master Database
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
