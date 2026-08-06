import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Shield, ShieldAlert, FileText, History, LayoutDashboard, ShieldCheck, LogOut, User, Menu, X, ChevronDown, Activity, Database, Sparkles } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import Badge from '../common/Badge';

export const Navbar = () => {
  const { isAuthenticated, user, role, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-40 bg-dark-base/85 backdrop-blur-xl border-b border-dark-border/80 shadow-2xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Brand Logo with Glitter Sparkle Effect */}
          <Link to={isAuthenticated ? "/dashboard" : "/"} className="flex items-center gap-3 group">
            <div className="p-2 rounded-xl bg-gradient-to-br from-teal-500/20 via-purple-500/20 to-pink-500/20 border border-teal-500/40 text-teal-300 group-hover:scale-105 group-hover:shadow-glitter-glow transition-all duration-300">
              <Shield className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <span className="text-lg font-bold tracking-tight flex items-center gap-1.5 text-glitter">
                SafeEye<span className="text-teal-400 font-extrabold">AI</span>
                <Sparkles className="w-3.5 h-3.5 text-purple-400 animate-sparkle inline" />
              </span>
              <span className="block text-[10px] uppercase tracking-widest text-purple-300/80 font-mono">
                Security Gateway
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          {isAuthenticated && (
            <div className="hidden md:flex items-center space-x-1">
              <Link
                to="/dashboard"
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                  isActive('/dashboard')
                    ? 'bg-gradient-to-r from-teal-500/20 to-purple-500/20 text-teal-200 border border-teal-500/40 shadow-teal-glow'
                    : 'text-gray-300 hover:text-white hover:bg-dark-card hover:-translate-y-0.5'
                }`}
              >
                <LayoutDashboard className="w-4 h-4 text-teal-400" />
                Dashboard
              </Link>

              <Link
                to="/scan/redaction"
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                  isActive('/scan/redaction')
                    ? 'bg-gradient-to-r from-teal-500/20 to-purple-500/20 text-teal-200 border border-teal-500/40 shadow-teal-glow'
                    : 'text-gray-300 hover:text-white hover:bg-dark-card hover:-translate-y-0.5'
                }`}
              >
                <ShieldCheck className="w-4 h-4 text-teal-400" />
                Redaction Shield
              </Link>

              <Link
                to="/scan/phishing"
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                  isActive('/scan/phishing')
                    ? 'bg-gradient-to-r from-amber-500/20 to-rose-500/20 text-amber-200 border border-amber-500/40 shadow-lg'
                    : 'text-gray-300 hover:text-white hover:bg-dark-card hover:-translate-y-0.5'
                }`}
              >
                <ShieldAlert className="w-4 h-4 text-amber-400" />
                Phishing Analyzer
              </Link>

              <Link
                to="/history"
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                  isActive('/history')
                    ? 'bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-purple-200 border border-purple-500/40'
                    : 'text-gray-300 hover:text-white hover:bg-dark-card hover:-translate-y-0.5'
                }`}
              >
                <History className="w-4 h-4 text-purple-400" />
                History
              </Link>

              {role === 'admin' && (
                <div className="pl-2 border-l border-dark-border flex items-center space-x-1">
                  <Link
                    to="/admin"
                    className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                      location.pathname.startsWith('/admin')
                        ? 'bg-gradient-to-r from-purple-500/20 via-pink-500/20 to-teal-500/20 text-purple-200 border border-purple-500/40 shadow-glitter-glow'
                        : 'text-gray-300 hover:text-white hover:bg-dark-card hover:-translate-y-0.5'
                    }`}
                  >
                    <Activity className="w-4 h-4 text-purple-400" />
                    Admin Suite
                  </Link>
                </div>
              )}
            </div>
          )}

          {/* Right Action / Auth Buttons */}
          <div className="hidden md:flex items-center gap-4">
            {isAuthenticated ? (
              <div className="relative">
                <button
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center gap-3 p-1.5 rounded-xl bg-dark-card border border-dark-border hover:border-purple-500/40 hover:shadow-glitter-glow transition-all duration-300"
                >
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-teal-500/30 to-purple-500/30 text-teal-200 flex items-center justify-center font-bold text-sm border border-teal-500/40">
                    {user?.name?.[0]?.toUpperCase() || 'U'}
                  </div>
                  <div className="text-left hidden lg:block pr-1">
                    <span className="block text-xs font-semibold text-gray-200">{user?.name}</span>
                    <span className="block text-[10px] text-gray-400 capitalize">{user?.role}</span>
                  </div>
                  <ChevronDown className="w-4 h-4 text-gray-400 pr-1" />
                </button>

                {/* Dropdown Menu */}
                {userDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-56 rounded-xl bg-dark-card border border-dark-border shadow-2xl py-2 z-50 animate-fade-in">
                    <div className="px-4 py-2 border-b border-dark-border">
                      <p className="text-xs font-semibold text-gray-200">{user?.name}</p>
                      <p className="text-[11px] text-gray-400 truncate">{user?.email}</p>
                      <div className="mt-2">
                        <Badge variant={user?.role === 'admin' ? 'glitter' : 'teal'} size="sm">
                          {user?.role === 'admin' ? 'Security Admin' : 'Employee Node'}
                        </Badge>
                      </div>
                    </div>

                    {role === 'admin' && (
                      <>
                        <Link
                          to="/admin/anomalies"
                          onClick={() => setUserDropdownOpen(false)}
                          className="flex items-center gap-2 px-4 py-2 text-xs text-gray-300 hover:bg-dark-hover hover:text-white"
                        >
                          <ShieldAlert className="w-4 h-4 text-rose-400" /> Behavioral Anomalies
                        </Link>
                        <Link
                          to="/admin/audit-log"
                          onClick={() => setUserDropdownOpen(false)}
                          className="flex items-center gap-2 px-4 py-2 text-xs text-gray-300 hover:bg-dark-hover hover:text-white border-b border-dark-border"
                        >
                          <Database className="w-4 h-4 text-teal-400" /> Hash Audit Logs
                        </Link>
                      </>
                    )}

                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2 px-4 py-2 text-xs text-rose-400 hover:bg-rose-950/30 transition-colors"
                    >
                      <LogOut className="w-4 h-4" /> Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link
                  to="/login"
                  className="px-4 py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="px-5 py-2.5 text-sm font-bold text-dark-base bg-gradient-to-r from-teal-300 via-teal-400 to-purple-400 hover:scale-105 rounded-xl transition-all shadow-glitter-glow"
                >
                  Get Started
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu toggle */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-dark-card"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-dark-border bg-dark-card px-4 pt-2 pb-4 space-y-2">
          {isAuthenticated ? (
            <>
              <Link
                to="/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-lg text-sm text-gray-200 hover:bg-dark-hover"
              >
                Dashboard
              </Link>
              <Link
                to="/scan/redaction"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-lg text-sm text-teal-400 hover:bg-dark-hover"
              >
                Prompt Redaction Shield
              </Link>
              <Link
                to="/scan/phishing"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-lg text-sm text-amber-400 hover:bg-dark-hover"
              >
                Phishing Analyzer
              </Link>
              <Link
                to="/history"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-lg text-sm text-gray-300 hover:bg-dark-hover"
              >
                History
              </Link>
              {role === 'admin' && (
                <Link
                  to="/admin"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg text-sm text-purple-400 hover:bg-dark-hover"
                >
                  Admin Suite
                </Link>
              )}
              <button
                onClick={handleLogout}
                className="w-full text-left px-3 py-2 rounded-lg text-sm text-rose-400 hover:bg-rose-950/30"
              >
                Sign Out
              </button>
            </>
          ) : (
            <div className="space-y-2 pt-2">
              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="block w-full text-center px-4 py-2 text-sm text-gray-200 bg-dark-surface rounded-lg"
              >
                Sign In
              </Link>
              <Link
                to="/register"
                onClick={() => setMobileMenuOpen(false)}
                className="block w-full text-center px-4 py-2 text-sm font-medium text-dark-base bg-teal-400 rounded-lg"
              >
                Get Started
              </Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
