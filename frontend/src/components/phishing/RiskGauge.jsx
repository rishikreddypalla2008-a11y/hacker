import React from 'react';
import Badge from '../common/Badge';

export const RiskGauge = ({ score = 0, riskLevel = 'low' }) => {
  const getColors = (level) => {
    switch (level) {
      case 'low':
        return { text: 'text-emerald-400', bg: 'bg-emerald-500', border: 'border-emerald-500/40', label: 'Low Threat Level' };
      case 'medium':
        return { text: 'text-amber-400', bg: 'bg-amber-500', border: 'border-amber-500/40', label: 'Medium Threat Level' };
      case 'high':
        return { text: 'text-rose-400', bg: 'bg-rose-500', border: 'border-rose-500/40', label: 'High Threat Level' };
      case 'critical':
        return { text: 'text-red-500', bg: 'bg-red-600', border: 'border-red-600/50', label: 'CRITICAL THREAT DETECTED' };
      default:
        return { text: 'text-teal-400', bg: 'bg-teal-500', border: 'border-teal-500/40', label: 'Scanned' };
    }
  };

  const style = getColors(riskLevel);

  return (
    <div className="flex flex-col items-center justify-center p-6 bg-dark-card border border-dark-border rounded-2xl relative overflow-hidden">
      <div className="text-center space-y-2">
        <span className="text-xs uppercase tracking-widest font-mono text-gray-400">Threat Assessment Score</span>
        
        {/* Animated Radial Score Circle / Number */}
        <div className="relative flex items-center justify-center my-3">
          <div className={`text-5xl font-black font-mono tracking-tight ${style.text}`}>
            {score}
            <span className="text-xl text-gray-500 font-normal">/100</span>
          </div>
        </div>

        <div>
          <Badge variant={riskLevel} size="lg" className="uppercase font-bold tracking-wider px-4 py-1.5">
            {style.label}
          </Badge>
        </div>

        {/* Progress meter bar */}
        <div className="w-full max-w-xs bg-dark-base h-2.5 rounded-full overflow-hidden border border-dark-border mt-4">
          <div
            className={`h-full ${style.bg} transition-all duration-700 rounded-full`}
            style={{ width: `${Math.min(Math.max(score, 5), 100)}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export default RiskGauge;
