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
        return { text: 'text-red-400', bg: 'bg-red-600', border: 'border-red-600/50', label: 'CRITICAL THREAT DETECTED' };
      default:
        return { text: 'text-teal-400', bg: 'bg-teal-500', border: 'border-teal-500/40', label: 'Scanned' };
    }
  };

  const style = getColors(riskLevel);

  return (
    <div className="flex flex-col items-center justify-center p-6 bg-dark-card border border-purple-500/30 rounded-3xl relative overflow-hidden shadow-glitter-glow">
      
      {/* Background Subtle Ambient Glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-purple-500/5 via-transparent to-teal-500/5 pointer-events-none" />

      <div className="text-center space-y-2 relative z-10">
        <span className="text-xs uppercase tracking-widest font-mono text-purple-300">Threat Assessment Score</span>
        
        {/* Animated Radial Score Circle / Number */}
        <div className="relative flex items-center justify-center my-3">
          <div className={`text-6xl font-black font-mono tracking-tight ${style.text} animate-pulse`}>
            {score}
            <span className="text-xl text-gray-500 font-normal">/100</span>
          </div>
        </div>

        <div>
          <Badge variant={riskLevel === 'critical' ? 'critical' : riskLevel === 'high' ? 'high' : 'glitter'} size="lg" className="uppercase font-bold tracking-wider px-4 py-1.5 shadow-lg">
            {style.label}
          </Badge>
        </div>

        {/* Progress meter bar */}
        <div className="w-full max-w-xs bg-dark-base h-3 rounded-full overflow-hidden border border-dark-border mt-4 shadow-inner">
          <div
            className={`h-full ${style.bg} transition-all duration-1000 rounded-full shadow-lg`}
            style={{ width: `${Math.min(Math.max(score, 5), 100)}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export default RiskGauge;
