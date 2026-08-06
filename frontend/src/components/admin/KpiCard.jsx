import React from 'react';

export const KpiCard = ({ title, value, change, icon: Icon, color = 'teal' }) => {
  const colorMap = {
    teal: 'bg-teal-500/10 border-teal-500/30 text-teal-400',
    amber: 'bg-amber-500/10 border-amber-500/30 text-amber-400',
    rose: 'bg-rose-500/10 border-rose-500/30 text-rose-400',
    purple: 'bg-purple-500/10 border-purple-500/30 text-purple-400',
  };

  return (
    <div className="p-5 bg-dark-card border border-dark-border rounded-2xl flex items-center justify-between shadow-xl">
      <div className="space-y-1">
        <span className="text-xs text-gray-400 font-medium uppercase tracking-wider block">{title}</span>
        <div className="text-2xl font-extrabold text-gray-100 font-mono">{value}</div>
        {change && <span className="text-[11px] text-teal-400 font-medium">{change}</span>}
      </div>
      <div className={`p-3 rounded-xl border ${colorMap[color] || colorMap.teal}`}>
        <Icon className="w-6 h-6" />
      </div>
    </div>
  );
};

export default KpiCard;
