import React from 'react';

export const LoadingSkeleton = ({ lines = 3, type = 'card' }) => {
  if (type === 'table') {
    return (
      <div className="animate-pulse space-y-3">
        {[...Array(lines)].map((_, i) => (
          <div key={i} className="h-12 bg-dark-card/60 rounded-lg border border-dark-border/50" />
        ))}
      </div>
    );
  }

  return (
    <div className="animate-pulse space-y-4 p-6 bg-dark-card rounded-xl border border-dark-border">
      <div className="h-6 bg-dark-subtle/40 rounded w-1/3" />
      {[...Array(lines)].map((_, i) => (
        <div key={i} className="h-4 bg-dark-subtle/30 rounded w-full" />
      ))}
    </div>
  );
};

export default LoadingSkeleton;
