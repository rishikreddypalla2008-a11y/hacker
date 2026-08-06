import React from 'react';
import { ShieldAlert } from 'lucide-react';

export const EmptyState = ({ title = 'No Data Available', message = 'There are no items to display at this time.', icon: Icon = ShieldAlert, action }) => {
  return (
    <div className="flex flex-col items-center justify-center p-12 text-center bg-dark-card/50 rounded-xl border border-dark-border border-dashed">
      <div className="p-4 rounded-full bg-teal-500/10 text-teal-400 mb-4 border border-teal-500/20">
        <Icon className="w-8 h-8" />
      </div>
      <h3 className="text-lg font-semibold text-gray-200 mb-1">{title}</h3>
      <p className="text-sm text-gray-400 max-w-md mb-6">{message}</p>
      {action}
    </div>
  );
};

export default EmptyState;
