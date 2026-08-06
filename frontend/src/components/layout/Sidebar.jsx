import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, AlertTriangle, ShieldCheck, Users, Database } from 'lucide-react';

export const Sidebar = () => {
  const links = [
    { to: '/admin', label: 'Overview & Analytics', icon: LayoutDashboard, exact: true },
    { to: '/admin/anomalies', label: 'Behavioral Anomalies', icon: AlertTriangle },
    { to: '/admin/audit-log', label: 'Hash Audit Logs', icon: Database },
    { to: '/admin/users', label: 'User Directory', icon: Users },
  ];

  return (
    <aside className="w-full md:w-64 bg-dark-card/60 border-b md:border-b-0 md:border-r border-dark-border p-4 flex flex-col shrink-0">
      <div className="mb-4 px-3 py-2 bg-purple-950/20 border border-purple-500/20 rounded-xl">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-purple-300">Admin Control Center</h3>
        <p className="text-[11px] text-gray-400">Security & Hash Integrity</p>
      </div>

      <nav className="space-y-1 flex-1">
        {links.map((link) => {
          const Icon = link.icon;
          return (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.exact}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all ${
                  isActive
                    ? 'bg-teal-500/15 text-teal-300 border border-teal-500/30 shadow-teal-glow'
                    : 'text-gray-400 hover:text-gray-200 hover:bg-dark-hover'
                }`
              }
            >
              <Icon className="w-4 h-4" />
              <span>{link.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="mt-auto p-3 bg-dark-base rounded-xl border border-dark-border text-[11px] text-gray-400 space-y-1">
        <div className="flex items-center justify-between">
          <span>Audit Hash Chain:</span>
          <span className="text-emerald-400 font-mono text-[10px]">INTACT ✓</span>
        </div>
        <div className="flex items-center justify-between">
          <span>Shield Mode:</span>
          <span className="text-teal-400 font-mono text-[10px]">STRICT</span>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
