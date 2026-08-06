import React from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import GlitterParticles from '../common/GlitterParticles';

export const Shell = ({ children }) => {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  return (
    <div className="min-h-screen flex flex-col bg-dark-base text-gray-100 selection:bg-purple-500/30 selection:text-purple-200 relative overflow-hidden bg-sparkles">
      {/* Floating Sparkle Particles */}
      <GlitterParticles />

      <Navbar />

      {isAdminRoute ? (
        <div className="flex-1 max-w-7xl w-full mx-auto flex flex-col md:flex-row relative z-10">
          <Sidebar />
          <main className="flex-1 p-4 sm:p-6 lg:p-8 min-w-0 overflow-hidden">{children}</main>
        </div>
      ) : (
        <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 relative z-10">{children}</main>
      )}

      {/* Footer */}
      <footer className="mt-auto border-t border-dark-border/60 bg-dark-base/80 backdrop-blur-xl py-6 text-center text-xs text-gray-400 relative z-10 shadow-2xl">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-teal-400 animate-pulse shadow-teal-glow" />
            <span className="font-semibold text-gray-300 text-glitter">SafeEyeAI Security Gateway v1.0.4</span>
          </div>
          <p className="text-gray-400">
            Hackathon Build — Safeguarding Enterprise Data & AI Trust
          </p>
          <div className="flex gap-4 font-mono text-[11px] text-purple-300">
            <span className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" /> JWT Auth: Active
            </span>
            <span className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" /> Hash-Chain: Verified
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Shell;
