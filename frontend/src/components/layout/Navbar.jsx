import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Shield, ShieldAlert, FileText, History, LayoutDashboard, ShieldCheck, LogOut, User, Menu, X, ChevronDown, Activity, Database } from 'lucide-react';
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
    <nav className="sticky top-0 z-40 bg-dark-base/80 backdrop-blur-xl border-b border-dark-border/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Brand Logo */}
          <Link to={isAuthenticated ? "/dashboard" : "/"} className="flex items-center gap-3 group">
            <div className="p-2 rounded-xl bg-teal-500/10 border border-teal-500/30 text-teal-400 group-hover:bg-teal-500/20 group-hover:border-teal-500/50 transition-all shadow-teal-glow">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <span className="text-lg font-bold text-gray-100 tracking-tight flex items-center gap-1.5">
                SafeEye<span className="text-teal-400">AI</span>
              </span>
              <span className="block text-[10px] uppercase tracking-widest text-gray-400 font-mono">
                Security Gateway
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          {isAuthenticated && (
            <div className="hidden md:flex items-center space-x-1">
              <Link
                to="/dashboard"
                className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive('/dashboard')
                    ? 'bg-teal-500/10 text-teal-300 border border-teal-500/30'
                    : 'text-gray-300 hover:text-gray-100 hover:bg-dark-card'
                }`}
              >
                <LayoutDashboard className="w-4 h-4 text-teal-400" />
                Dashboard
              </Link>

              <Link
                to="/scan/redaction"
                className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive('/scan/redaction')
                    ? 'bg-teal-500/10 text-teal-300 border border-teal-500/30'
                    : 'text-gray-300 hover:text-gray-100 hover:bg-dark-card'
                }`}
              >
                <ShieldCheck className="w-4 h-4 text-teal-400" />
                Redaction Shield
              </Link>

              <Link
                to="/scan/phishing"
                className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive('/scan/phishing')
                    ? 'bg-teal-500/10 text-teal-300 border border-teal-500/30'
                    : 'text-gray-300 hover:text-gray-100 hover:bg-dark-card'
                }`}
              >
                <ShieldAlert className="w-4 h-4 text-amber-400" />
                Phishing Analyzer
              </Link>

              <Link
                to="/history"
                className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive('/history')
                    ? 'bg-teal-500/10 text-teal-300 border border-teal-500/30'
                    : 'text-gray-300 hover:text-gray-100 hover:bg-dark-card'
                }`}
              >
                <History className="w-4 h-4 text-gray-400" />
                History
              </Link>

              {role === 'admin' && (
                <div className="pl-2 border-l border-dark-border flex items-center space-x-1">
                  <Link
                    to="/admin"
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      location.pathname.startsWith('/admin')
                        ? 'bg-purple-500/15 text-purple-300 border border-purple-500/30'
                        : 'text-gray-300 hover:text-gray-100 hover:bg-dark-card'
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
                  className="flex items-center gap-3 p-1.5 rounded-xl bg-dark-card border border-dark-border hover:border-teal-500/40 transition-all"
                >
                  <div className="w-8 h-8 rounded-lg bg-teal-500/20 text-teal-300 flex items-center justify-center font-bold text-sm border border-teal-500/30">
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
                        <Badge variant={user?.role === 'admin' ? 'medium' : 'teal'} size="sm">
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
                  className="px-4 py-2 text-sm font-medium text-dark-base bg-teal-400 hover:bg-teal-300 rounded-xl transition-all shadow-teal-glow"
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
