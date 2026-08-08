import React, { useState, useEffect } from 'react';
import { Flat, Tower } from '../../types';
import { Building, Plus, Users, Car, Home, Shield, Phone, ChevronRight, Search } from 'lucide-react';

export const ResidentsFlatsView: React.FC = () => {
  const [towers, setTowers] = useState<Tower[]>([]);
  const [flats, setFlats] = useState<Flat[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddFlatModal, setShowAddFlatModal] = useState(false);

  const [towerName, setTowerName] = useState('Tower A');
  const [flatNo, setFlatNo] = useState('');
  const [residentName, setResidentName] = useState('');
  const [residentType, setResidentType] = useState<'OWNER' | 'TENANT'>('OWNER');
  const [residentPhone, setResidentPhone] = useState('');

  const fetchFlatsAndTowers = async () => {
    try {
      const [resTowers, resFlats] = await Promise.all([
        fetch('/api/towers').then(r => r.json()),
        fetch('/api/flats').then(r => r.json())
      ]);
      setTowers(resTowers);
      setFlats(resFlats);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    fetchFlatsAndTowers();
  }, []);

  const handleCreateFlat = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!flatNo.trim()) return;

    try {
      const res = await fetch('/api/flats', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tower: towerName,
          flatNo,
          floor: 1,
          residentName,
          residentType,
          residentPhone
        })
      });
      if (res.ok) {
        setFlatNo('');
        setResidentName('');
        setResidentPhone('');
        setShowAddFlatModal(false);
        fetchFlatsAndTowers();
      }
    } catch (e) {
      console.error(e);
    }
  };

  const filteredFlats = flats.filter(
    f => f.flatNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
         (f.residentName && f.residentName.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Tower, Flat & Resident Directory</h2>
          <p className="text-xs text-slate-500 mt-1">
            Manage apartment hierarchy, owner vs tenant profiles, registered family members, and vehicle RFID tags.
          </p>
        </div>

        <button
          onClick={() => setShowAddFlatModal(true)}
          className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-sm transition-all flex items-center justify-center space-x-2 shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Add Flat / Resident</span>
        </button>
      </div>

      {/* Tower Summary Pill Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {towers.map((t) => (
          <div key={t.id} className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs flex items-center space-x-3">
            <div className="p-3 bg-purple-50 text-purple-600 rounded-xl">
              <Building className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-base">{t.name}</h3>
              <p className="text-xs text-slate-500">{t.floors} Floors • {t.totalFlats} Units</p>
            </div>
          </div>
        ))}
      </div>

      {/* Search Input */}
      <div className="relative">
        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
        <input
          type="text"
          placeholder="Search by Flat No (e.g. A-101) or Resident Name (e.g. Rishabh)..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-9 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-hidden shadow-2xs"
        />
      </div>

      {/* Flats List Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredFlats.map((flat) => (
          <div key={flat.id} className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-3 hover:border-slate-300 transition-all">
            
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center space-x-2">
                <span className="text-base font-extrabold text-slate-900">{flat.flatNo}</span>
                <span className="text-xs text-slate-400">({flat.tower})</span>
              </div>
              <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase ${
                flat.residentType === 'OWNER' ? 'bg-emerald-100 text-emerald-800' : 'bg-blue-100 text-blue-800'
              }`}>
                {flat.residentType || 'UNASSIGNED'}
              </span>
            </div>

            <div className="space-y-1.5 text-xs text-slate-600">
              <div className="flex justify-between">
                <span>Primary Resident</span>
                <span className="font-bold text-slate-900">{flat.residentName || 'Vacant Flat'}</span>
              </div>
              {flat.residentPhone && (
                <div className="flex justify-between">
                  <span>Phone Number</span>
                  <span className="font-medium text-slate-800">{flat.residentPhone}</span>
                </div>
              )}
              <div className="flex justify-between pt-1 border-t border-slate-100 text-slate-500">
                <span>Family Members: <strong>{flat.familyMembersCount}</strong></span>
                <span>Vehicles: <strong>{flat.vehiclesCount}</strong></span>
              </div>
            </div>

          </div>
        ))}
      </div>

      {/* Add Flat Modal */}
      {showAddFlatModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl overflow-hidden border border-slate-100 animate-in fade-in zoom-in-95">
            <div className="bg-slate-900 text-white p-4 flex items-center justify-between">
              <h3 className="font-bold text-base">Add New Flat / Assign Resident</h3>
              <button onClick={() => setShowAddFlatModal(false)} className="p-1 rounded-lg hover:bg-slate-800 text-slate-400">
                &times;
              </button>
            </div>

            <form onSubmit={handleCreateFlat} className="p-6 space-y-4">
              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">Select Tower</label>
                <select
                  value={towerName}
                  onChange={(e) => setTowerName(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs"
                >
                  <option value="Tower A">Tower A</option>
                  <option value="Tower B">Tower B</option>
                  <option value="Tower C">Tower C</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">Flat Number</label>
                <input
                  type="text"
                  required
                  value={flatNo}
                  onChange={(e) => setFlatNo(e.target.value)}
                  placeholder="e.g. A-104 or B-301"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">Resident Full Name</label>
                <input
                  type="text"
                  required
                  value={residentName}
                  onChange={(e) => setResidentName(e.target.value)}
                  placeholder="e.g. Vikramaditya Singh"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">Resident Type</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setResidentType('OWNER')}
                    className={`p-2 rounded-lg border text-xs font-bold ${
                      residentType === 'OWNER' ? 'bg-emerald-50 border-emerald-600 text-emerald-900' : 'border-slate-200'
                    }`}
                  >
                    OWNER
                  </button>
                  <button
                    type="button"
                    onClick={() => setResidentType('TENANT')}
                    className={`p-2 rounded-lg border text-xs font-bold ${
                      residentType === 'TENANT' ? 'bg-blue-50 border-blue-600 text-blue-900' : 'border-slate-200'
                    }`}
                  >
                    TENANT
                  </button>
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">Resident Phone</label>
                <input
                  type="tel"
                  required
                  value={residentPhone}
                  onChange={(e) => setResidentPhone(e.target.value)}
                  placeholder="e.g. +91 98999 11223"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs"
                />
              </div>

              <div className="pt-2 flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setShowAddFlatModal(false)}
                  className="px-4 py-2 border border-slate-300 rounded-lg text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-emerald-600 text-white font-bold text-xs rounded-lg"
                >
                  Save Flat Entry
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
