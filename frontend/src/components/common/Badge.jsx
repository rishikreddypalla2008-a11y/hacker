import React from 'react';

export const Badge = ({ children, variant = 'teal', size = 'md', className = '' }) => {
  const baseClasses = 'inline-flex items-center font-medium rounded-md tracking-wide transition-all';
  
  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-1 text-xs',
    lg: 'px-3 py-1.5 text-sm',
  };

  const variantClasses = {
    teal: 'bg-teal-500/10 text-teal-300 border border-teal-500/30 shadow-teal-glow',
    glitter: 'shimmer-badge text-purple-200 border border-purple-500/40 shadow-glitter-glow font-semibold',
    low: 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30',
    medium: 'bg-amber-500/10 text-amber-400 border border-amber-500/30',
    high: 'bg-rose-500/15 text-rose-400 border border-rose-500/30',
    critical: 'bg-red-700/20 text-red-400 border border-red-600/40 font-semibold animate-pulse shadow-red-glow',
    gray: 'bg-dark-card text-gray-300 border border-dark-border',
    entity: 'bg-indigo-500/10 text-indigo-300 border border-indigo-500/30 font-mono',
  };

  return (
    <span className={`${baseClasses} ${sizeClasses[size] || sizeClasses.md} ${variantClasses[variant] || variantClasses.teal} ${className}`}>
      {children}
    </span>
  );
};

export default Badge;
