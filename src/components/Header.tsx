import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Role, NotificationItem } from '../types';
import {
  Building2, Bell, Shield, User as UserIcon, Wrench, Home,
  CheckCircle2, AlertTriangle, MessageSquare, ChevronDown, Crown
} from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab }) => {
  const { currentUser, switchRole, availableUsers, unreadNotificationsCount, refreshNotifications } = useAuth();
  const [showRoleMenu, setShowRoleMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [notificationsList, setNotificationsList] = useState<NotificationItem[]>([]);

  const fetchNotifications = async () => {
    try {
      const res = await fetch('/api/notifications');
      if (res.ok) {
        const data = await res.json();
        setNotificationsList(data);
      }
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, [showNotifications]);

  const getRoleBadge = (role: Role) => {
    switch (role) {
      case 'ADMIN':
        return { label: 'Society Owner & Admin', bg: 'bg-indigo-900/80 text-indigo-200 border-indigo-700/60', icon: Crown };
      case 'RESIDENT':
        return { label: 'Society Owner (Rishabh Yadav)', bg: 'bg-amber-900/80 text-amber-200 border-amber-700/60', icon: Crown };
      case 'SECURITY':
        return { label: 'Security Guard', bg: 'bg-slate-800 text-slate-200 border-slate-700', icon: Shield };
      case 'STAFF':
        return { label: 'Maintenance Staff', bg: 'bg-blue-900/80 text-blue-200 border-blue-700/60', icon: Wrench };
    }
  };

  const currentRoleBadge = getRoleBadge(currentUser.role);
  const RoleIcon = currentRoleBadge.icon;

  return (
    <header className="bg-slate-900 text-white border-b border-slate-800 sticky top-0 z-40 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Platform Name */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('dashboard')}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-blue-500 flex items-center justify-center text-white shadow-md shadow-indigo-900/40">
              <Building2 className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-xl font-extrabold tracking-tight text-white">SmartSociety</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-950 text-indigo-300 font-bold border border-indigo-800/80">
                  EXECUTIVE
                </span>
              </div>
              <p className="text-xs text-slate-400 hidden sm:block">Apartment & Society Operations Platform</p>
            </div>
          </div>

          {/* Quick Role Switcher & User Control */}
          <div className="flex items-center space-x-3">
            <div className="relative">
              <button
                id="role-switcher-btn"
                onClick={() => setShowRoleMenu(!showRoleMenu)}
                className={`flex items-center space-x-2 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold border transition-all shadow-2xs ${currentRoleBadge.bg}`}
              >
                <RoleIcon className="w-4 h-4 text-amber-400" />
                <span className="hidden xs:inline">{currentRoleBadge.label}</span>
                <span className="xs:hidden">{currentUser.role}</span>
                <ChevronDown className="w-3.5 h-3.5 opacity-70" />
              </button>

              {/* Role Switcher Dropdown */}
              {showRoleMenu && (
                <div className="absolute right-0 mt-2 w-76 bg-slate-900 rounded-xl shadow-2xl border border-slate-800 py-2 z-50 text-slate-200 animate-in fade-in zoom-in-95">
                  <div className="px-3 py-2 border-b border-slate-800">
                    <p className="text-[11px] font-bold text-indigo-400 uppercase tracking-wider">Switch System Role</p>
                    <p className="text-xs text-slate-400">Test different user access profiles</p>
                  </div>
                  <div className="p-1 space-y-1">
                    {availableUsers.map((u) => {
                      const badge = getRoleBadge(u.role);
                      const Icon = badge.icon;
                      const isSelected = currentUser.role === u.role;
                      return (
                        <button
                          key={u.id}
                          id={`switch-role-${u.role.toLowerCase()}`}
                          onClick={() => {
                            switchRole(u.role);
                            setShowRoleMenu(false);
                            setActiveTab('dashboard');
                          }}
                          className={`w-full text-left px-3 py-2.5 rounded-lg flex items-start space-x-3 transition-colors ${
                            isSelected ? 'bg-indigo-900/60 border border-indigo-700/60 text-white' : 'hover:bg-slate-800 text-slate-300'
                          }`}
                        >
                          <div className={`p-1.5 rounded-md mt-0.5 ${badge.bg}`}>
                            <Icon className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="flex items-center space-x-2">
                              <span className="text-xs font-bold text-slate-100">{u.name}</span>
                              {isSelected && <span className="text-[10px] text-emerald-400 font-bold">ACTIVE</span>}
                            </div>
                            <p className="text-[11px] text-slate-400">
                              {u.role === 'RESIDENT' ? `${u.tower} • ${u.flatNo}` : u.role}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Notifications Bell */}
            <div className="relative">
              <button
                id="notification-bell-btn"
                onClick={() => {
                  setShowNotifications(!showNotifications);
                  if (!showNotifications) refreshNotifications();
                }}
                className="p-2 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition-colors relative"
                aria-label="Notifications"
              >
                <Bell className="w-5 h-5" />
                {unreadNotificationsCount > 0 && (
                  <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-indigo-500 rounded-full ring-2 ring-slate-900 animate-pulse" />
                )}
              </button>

              {/* Notifications Popover */}
              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-slate-900 rounded-xl shadow-2xl border border-slate-800 py-2 z-50 text-slate-200">
                  <div className="px-4 py-2 border-b border-slate-800 flex items-center justify-between">
                    <h4 className="text-sm font-semibold text-white">Notifications</h4>
                    <span className="text-xs px-2 py-0.5 bg-slate-800 text-indigo-300 rounded-full font-medium">
                      {notificationsList.length} updates
                    </span>
                  </div>

                  <div className="max-h-80 overflow-y-auto divide-y divide-slate-800">
                    {notificationsList.length === 0 ? (
                      <div className="p-4 text-center text-sm text-slate-400">No new notifications</div>
                    ) : (
                      notificationsList.map((notif) => (
                        <div key={notif.id} className="p-3 hover:bg-slate-800/60 transition-colors flex items-start space-x-3">
                          <div className="p-2 rounded-lg bg-indigo-950 text-indigo-400 mt-0.5 border border-indigo-800/50">
                            {notif.type === 'VISITOR_REQUEST' && <UserIcon className="w-4 h-4" />}
                            {notif.type === 'COMPLAINT_UPDATE' && <Wrench className="w-4 h-4" />}
                            {notif.type === 'NOTICE' && <Bell className="w-4 h-4" />}
                            {notif.type === 'BILL_ALERT' && <AlertTriangle className="w-4 h-4" />}
                          </div>
                          <div className="flex-1">
                            <p className="text-xs font-semibold text-white">{notif.title}</p>
                            <p className="text-xs text-slate-300 mt-0.5 leading-snug">{notif.message}</p>
                            <span className="text-[10px] text-slate-400 mt-1 block">
                              {new Date(notif.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Profile Brief */}
            <div className="hidden sm:flex items-center space-x-2 pl-2 border-l border-slate-800">
              <img
                src={currentUser.avatarUrl}
                alt={currentUser.name}
                className="w-9 h-9 rounded-full object-cover ring-2 ring-indigo-500/50 shadow-sm"
              />
              <div className="text-left leading-tight">
                <p className="text-xs font-bold text-white">{currentUser.name}</p>
                <p className="text-[10px] text-amber-300 font-semibold">{currentUser.role === 'RESIDENT' ? 'Society Owner' : currentUser.role}</p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </header>
  );
};
