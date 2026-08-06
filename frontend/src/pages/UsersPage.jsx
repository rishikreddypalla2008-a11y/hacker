import React from 'react';
import { Users, Shield, UserCheck, Mail, ShieldAlert } from 'lucide-react';
import Badge from '../components/common/Badge';

export const UsersPage = () => {
  const usersList = [
    { id: 'usr_1', name: 'Alex Rivera', email: 'alex.rivera@aegiscorp.internal', role: 'employee', status: 'Active', scansCount: 142 },
    { id: 'usr_2', name: 'Elena Rostova', email: 'elena.admin@aegiscorp.internal', role: 'admin', status: 'Active', scansCount: 98 },
    { id: 'usr_3', name: 'Sarah Chen', email: 'sarah.chen@aegiscorp.internal', role: 'employee', status: 'Active', scansCount: 67 },
    { id: 'usr_4', name: 'David Kim', email: 'david.kim@aegiscorp.internal', role: 'employee', status: 'Active', scansCount: 89 },
    { id: 'usr_5', name: 'Michael Brown', email: 'michael.brown@aegiscorp.internal', role: 'employee', status: 'Flagged', scansCount: 34 },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-6 bg-dark-card border border-dark-border rounded-3xl shadow-xl">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-purple-500/10 border border-purple-500/30 text-purple-400 rounded-2xl shadow-xl">
            <Users className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-gray-100 flex items-center gap-3">
              User Gateway Nodes
              <Badge variant="medium" size="sm">
                Directory
              </Badge>
            </h1>
            <p className="text-xs text-gray-400">
              Active registered employee nodes and SecOps administrator authorization levels.
            </p>
          </div>
        </div>
      </div>

      {/* Users Table */}
      <div className="bg-dark-card border border-dark-border rounded-3xl overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-dark-surface/80 border-b border-dark-border text-[11px] font-mono uppercase tracking-wider text-gray-400">
                <th className="px-5 py-3.5">User Node</th>
                <th className="px-5 py-3.5">Work Email</th>
                <th className="px-5 py-3.5">Role Permission</th>
                <th className="px-5 py-3.5">Gateway Status</th>
                <th className="px-5 py-3.5">Total Scans Executed</th>
              </tr>
            </thead>
            <tbody>
              {usersList.map((usr) => (
                <tr key={usr.id} className="border-b border-dark-border/60 hover:bg-dark-hover/40 text-xs">
                  <td className="px-5 py-4 font-bold text-gray-200">{usr.name}</td>
                  <td className="px-5 py-4 text-gray-400 font-mono text-xs">{usr.email}</td>
                  <td className="px-5 py-4">
                    <Badge variant={usr.role === 'admin' ? 'medium' : 'teal'} size="sm">
                      {usr.role === 'admin' ? 'Security Admin' : 'Employee Node'}
                    </Badge>
                  </td>
                  <td className="px-5 py-4">
                    <span className={`inline-flex items-center gap-1 font-semibold ${
                      usr.status === 'Active' ? 'text-emerald-400' : 'text-rose-400'
                    }`}>
                      <span className={`w-2 h-2 rounded-full ${usr.status === 'Active' ? 'bg-emerald-400' : 'bg-rose-400 animate-pulse'}`} />
                      {usr.status}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-gray-300 font-mono">{usr.scansCount} scans</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default UsersPage;
