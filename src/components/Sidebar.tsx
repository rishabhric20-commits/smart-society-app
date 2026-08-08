import React from 'react';
import { useAuth } from '../context/AuthContext';
import {
  LayoutDashboard, Wrench, CreditCard, Users, QrCode, CalendarDays,
  Bell, Building, DollarSign, FileSpreadsheet, ShieldAlert, CheckSquare,
  Home, User, Database
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const { currentUser } = useAuth();

  const getNavItems = () => {
    switch (currentUser.role) {
      case 'RESIDENT':
        return [
          { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
          { id: 'admin-portal', label: 'Admin Portal & Vault', icon: Database },
          { id: 'complaints', label: 'Complaints', icon: Wrench },
          { id: 'payments', label: 'Maintenance Bills', icon: CreditCard },
          { id: 'visitors', label: 'Visitor Passes & QR', icon: QrCode },
          { id: 'facilities', label: 'Facility Booking', icon: CalendarDays },
          { id: 'notices', label: 'Notice Board', icon: Bell },
          { id: 'profile', label: 'Flat Profile', icon: Home }
        ];

      case 'ADMIN':
        return [
          { id: 'dashboard', label: 'Admin Governance Hub', icon: LayoutDashboard },
          { id: 'admin-portal', label: 'Admin Master Vault', icon: Database },
          { id: 'residents', label: 'Flats & Residents', icon: Building },
          { id: 'complaints', label: 'All Complaints', icon: Wrench },
          { id: 'payments', label: 'Dues & Collections', icon: CreditCard },
          { id: 'expenses', label: 'Society Expenses', icon: DollarSign },
          { id: 'notices', label: 'Publish Notices', icon: Bell },
          { id: 'reports', label: 'Reports & Audit', icon: FileSpreadsheet }
        ];

      case 'SECURITY':
        return [
          { id: 'dashboard', label: 'Gate Live Feeds', icon: LayoutDashboard },
          { id: 'check-in', label: 'QR Entry & Pass Scan', icon: QrCode },
          { id: 'visitors', label: 'Visitor Entry Log', icon: Users }
        ];

      case 'STAFF':
        return [
          { id: 'dashboard', label: 'Assigned Tasks', icon: CheckSquare }
        ];

      default:
        return [];
    }
  };

  const navItems = getNavItems();

  return (
    <>
      {/* Mobile Horizontal Scrollable Tab Bar (Visible on phones & small screens) */}
      <nav className="md:hidden bg-slate-950 text-slate-300 p-2.5 border-b border-slate-800 overflow-x-auto flex items-center space-x-2 shrink-0 scrollbar-none sticky top-16 z-30 shadow-md">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all shrink-0 ${
                isActive
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Desktop Sidebar (Visible on medium screens and up) */}
      <aside className="hidden md:flex w-64 bg-slate-950 text-slate-300 p-4 shrink-0 flex-col justify-between border-r border-slate-800/80 min-h-[calc(100vh-4rem)]">
        <div className="space-y-6">
          {/* Role Banner inside sidebar */}
          <div className="bg-slate-900 rounded-xl p-3 border border-slate-800/80 shadow-xs">
            <p className="text-[10px] font-bold tracking-wider uppercase text-indigo-400">Current Scope</p>
            <p className="text-sm font-extrabold text-white mt-0.5">
              {currentUser.role === 'RESIDENT' ? 'SOCIETY OWNER' : `${currentUser.role} PANEL`}
            </p>
            <p className="text-xs text-slate-400 truncate mt-0.5">{currentUser.name}</p>
            <p className="text-[10px] text-amber-400 font-mono mt-1">📞 {currentUser.phone}</p>
          </div>

          {/* Nav Links */}
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`sidebar-nav-${item.id}`}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white font-semibold shadow-md shadow-indigo-950'
                      : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
                  }`}
                >
                  <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Society Quick Stats Banner */}
        <div className="mt-8 pt-4 border-t border-slate-800 text-xs text-slate-400 space-y-1">
          <p className="font-semibold text-slate-300">SmartSociety Operations</p>
          <p className="text-[11px] text-slate-500">Owner Contact: +91 70077 67076</p>
        </div>
      </aside>
    </>
  );
};
