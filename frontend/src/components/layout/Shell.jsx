import React from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Sidebar from './Sidebar';

export const Shell = ({ children }) => {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  return (
    <div className="min-h-screen flex flex-col bg-dark-base text-gray-100 selection:bg-teal-500/30 selection:text-teal-200">
      <Navbar />

      {isAdminRoute ? (
        <div className="flex-1 max-w-7xl w-full mx-auto flex flex-col md:flex-row">
          <Sidebar />
          <main className="flex-1 p-4 sm:p-6 lg:p-8 min-w-0 overflow-hidden">{children}</main>
        </div>
      ) : (
        <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8">{children}</main>
      )}

      {/* Footer */}
      <footer className="mt-auto border-t border-dark-border/60 bg-dark-base/50 py-6 text-center text-xs text-gray-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
            <span className="font-semibold text-gray-400">SafeEyeAI Security Gateway v1.0.4</span>
          </div>
          <p className="text-gray-500">
            Hackathon Build — Safeguarding Enterprise Data & AI Trust
          </p>
          <div className="flex gap-4 font-mono text-[11px] text-gray-400">
            <span>JWT Auth: Active</span>
            <span>Hash-Chain: Verified</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Shell;
