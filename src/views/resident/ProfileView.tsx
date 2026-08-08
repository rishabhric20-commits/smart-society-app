import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Home, Users, Car, Shield, Phone, Mail, UserCheck, Crown, Award } from 'lucide-react';

export const ProfileView: React.FC = () => {
  const { currentUser } = useAuth();
  
  const [familyMembers, setFamilyMembers] = useState([
    { id: 'fam_1', name: 'Neha Yadav', relation: 'Spouse', phone: '+91 98111 99887' },
    { id: 'fam_2', name: 'Aarav Yadav', relation: 'Son', phone: '-' }
  ]);

  const [vehicles, setVehicles] = useState([
    { id: 'veh_1', type: 'FOUR_WHEELER', vehicleNumber: 'KA-01-MJ-4321', parkingSlot: 'P1-A101 (Owner Spot)' },
    { id: 'veh_2', type: 'TWO_WHEELER', vehicleNumber: 'KA-01-EB-1122', parkingSlot: 'B2-14' }
  ]);

  const [newFamName, setNewFamName] = useState('');
  const [newFamRelation, setNewFamRelation] = useState('');
  const [newVehNo, setNewVehNo] = useState('');

  const handleAddFamily = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFamName.trim()) return;
    setFamilyMembers([...familyMembers, { id: `fam_${Date.now()}`, name: newFamName, relation: newFamRelation || 'Family', phone: '-' }]);
    setNewFamName('');
    setNewFamRelation('');
  };

  const handleAddVehicle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newVehNo.trim()) return;
    setVehicles([...vehicles, { id: `veh_${Date.now()}`, type: 'FOUR_WHEELER', vehicleNumber: newVehNo, parkingSlot: 'Allocated' }]);
    setNewVehNo('');
  };

  return (
    <div className="space-y-6">
      
      {/* Executive Profile Card */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white p-6 rounded-2xl border border-slate-800 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center space-x-5">
          <div className="relative">
            <img
              src={currentUser.avatarUrl}
              alt={currentUser.name}
              className="w-20 h-20 rounded-2xl object-cover ring-4 ring-amber-400/80 shadow-lg"
            />
            <div className="absolute -bottom-2 -right-2 bg-amber-500 text-slate-950 p-1.5 rounded-full shadow-md">
              <Crown className="w-4 h-4 fill-slate-950" />
            </div>
          </div>
          <div>
            <div className="flex items-center space-x-3">
              <h2 className="text-2xl font-black tracking-tight text-white">{currentUser.name}</h2>
              <span className="text-xs px-3 py-1 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 font-black border border-amber-300 shadow-sm flex items-center space-x-1">
                <Crown className="w-3 h-3 fill-slate-950 inline" />
                <span>SOCIETY OWNER</span>
              </span>
            </div>
            <p className="text-xs text-indigo-200 mt-1.5 font-medium flex items-center space-x-2">
              <span>{currentUser.tower}</span>
              <span>•</span>
              <span className="font-bold text-amber-300">Penthouse / Flat {currentUser.flatNo}</span>
            </p>
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-300 mt-3">
              <span className="flex items-center space-x-1.5 bg-slate-800/80 px-2.5 py-1 rounded-md border border-slate-700/60">
                <Phone className="w-3.5 h-3.5 text-indigo-400" />
                <span>{currentUser.phone}</span>
              </span>
              <span className="flex items-center space-x-1.5 bg-slate-800/80 px-2.5 py-1 rounded-md border border-slate-700/60">
                <Mail className="w-3.5 h-3.5 text-indigo-400" />
                <span>{currentUser.email}</span>
              </span>
            </div>
          </div>
        </div>

        <div className="bg-slate-800/80 border border-slate-700/70 p-4 rounded-xl text-xs space-y-1 self-start md:self-center">
          <div className="flex items-center space-x-2 text-amber-400 font-bold">
            <Award className="w-4 h-4" />
            <span>Owner Authorization Level</span>
          </div>
          <p className="text-slate-300 text-[11px]">Full Administrative & Property Ownership Access</p>
        </div>
      </div>

      {/* Grid: Family Members & Vehicles */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Family Members Card */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center space-x-2">
              <Users className="w-5 h-5 text-indigo-600" />
              <h3 className="font-bold text-slate-900 text-base">Registered Family Members</h3>
            </div>
          </div>

          <div className="space-y-2">
            {familyMembers.map((fam) => (
              <div key={fam.id} className="p-3 bg-slate-50/80 rounded-xl border border-slate-200/80 flex items-center justify-between text-xs">
                <div>
                  <span className="font-bold text-slate-900 block">{fam.name}</span>
                  <span className="text-slate-500 text-[11px]">{fam.relation} • {fam.phone}</span>
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 bg-indigo-50 text-indigo-700 rounded-md border border-indigo-200/60">VERIFIED</span>
              </div>
            ))}
          </div>

          {/* Add Family Form */}
          <form onSubmit={handleAddFamily} className="pt-2 border-t border-slate-100 flex space-x-2">
            <input
              type="text"
              placeholder="Family Member Name..."
              value={newFamName}
              onChange={(e) => setNewFamName(e.target.value)}
              className="flex-1 px-3 py-1.5 border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-hidden"
            />
            <input
              type="text"
              placeholder="Relation"
              value={newFamRelation}
              onChange={(e) => setNewFamRelation(e.target.value)}
              className="w-24 px-2 py-1.5 border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-hidden"
            />
            <button
              type="submit"
              className="px-3.5 py-1.5 bg-indigo-600 text-white rounded-lg font-bold text-xs hover:bg-indigo-700 shadow-2xs"
            >
              Add
            </button>
          </form>
        </div>

        {/* Vehicles Card */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center space-x-2">
              <Car className="w-5 h-5 text-slate-800" />
              <h3 className="font-bold text-slate-900 text-base">Registered Vehicles</h3>
            </div>
          </div>

          <div className="space-y-2">
            {vehicles.map((veh) => (
              <div key={veh.id} className="p-3 bg-slate-50/80 rounded-xl border border-slate-200/80 flex items-center justify-between text-xs">
                <div>
                  <span className="font-mono font-bold text-slate-900 block">{veh.vehicleNumber}</span>
                  <span className="text-slate-500 text-[11px]">{veh.type} • Slot: {veh.parkingSlot}</span>
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 bg-slate-100 text-slate-700 rounded-md border border-slate-200">RFID TAGGED</span>
              </div>
            ))}
          </div>

          {/* Add Vehicle Form */}
          <form onSubmit={handleAddVehicle} className="pt-2 border-t border-slate-100 flex space-x-2">
            <input
              type="text"
              placeholder="e.g. KA-01-AB-1234"
              value={newVehNo}
              onChange={(e) => setNewVehNo(e.target.value)}
              className="flex-1 px-3 py-1.5 border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-hidden font-mono"
            />
            <button
              type="submit"
              className="px-3 py-1.5 bg-slate-900 text-white rounded-lg font-bold text-xs hover:bg-slate-800 shadow-2xs"
            >
              Register Vehicle
            </button>
          </form>
        </div>

      </div>

    </div>
  );
};
