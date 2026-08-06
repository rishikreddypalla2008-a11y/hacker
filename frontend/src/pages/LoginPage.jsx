import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Shield, Eye, EyeOff, Lock, Mail, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Badge from '../components/common/Badge';

export const LoginPage = () => {
  const { login, isLoading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');

  const validate = () => {
    const errs = {};
    if (!email) {
      errs.email = 'Email address is required.';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      errs.email = 'Please enter a valid email address.';
    }

    if (!password) {
      errs.password = 'Password is required.';
    } else if (password.length < 6) {
      errs.password = 'Password must be at least 6 characters.';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setServerError('');
    try {
      const user = await login(email, password);
      const from = location.state?.from?.pathname || (user.role === 'admin' ? '/admin' : '/dashboard');
      navigate(from, { replace: true });
    } catch (err) {
      setServerError(err.response?.data?.message || 'Authentication failed. Please check credentials.');
    }
  };

  const prefillRole = (type) => {
    if (type === 'employee') {
      setEmail('alex.rivera@safeeyecorp.internal');
      setPassword('EmployeePass123!');
    } else {
      setEmail('elena.admin@safeeyecorp.internal');
      setPassword('AdminPass123!');
    }
    setErrors({});
    setServerError('');
  };

  return (
    <div className="max-w-md mx-auto py-12 px-4 animate-fade-in">
      <div className="bg-dark-card border border-dark-border rounded-3xl p-8 shadow-2xl space-y-6">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="p-3 rounded-2xl bg-teal-500/10 border border-teal-500/30 text-teal-400 w-fit mx-auto shadow-teal-glow">
            <Shield className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-bold text-gray-100">Sign In to SafeEyeAI</h2>
          <p className="text-xs text-gray-400">Access your security gateway console & scan metrics</p>
        </div>

        {/* Demo Fast Fill Buttons */}
        <div className="p-3 bg-dark-base border border-dark-border rounded-2xl space-y-2">
          <span className="text-[11px] text-gray-400 font-mono block text-center uppercase tracking-wider">
            Quick Hackathon Demo Login:
          </span>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => prefillRole('employee')}
              className="px-3 py-1.5 bg-dark-card hover:bg-dark-hover border border-teal-500/30 text-teal-300 text-xs font-medium rounded-xl transition-all"
            >
              Pre-fill Employee
            </button>
            <button
              type="button"
              onClick={() => prefillRole('admin')}
              className="px-3 py-1.5 bg-dark-card hover:bg-dark-hover border border-purple-500/30 text-purple-300 text-xs font-medium rounded-xl transition-all"
            >
              Pre-fill Admin
            </button>
          </div>
        </div>

        {serverError && (
          <div className="p-3 bg-rose-950/40 border border-rose-500/30 rounded-xl text-rose-200 text-xs text-center">
            {serverError}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Email Field */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-gray-300 block">Work Email</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@safeeyecorp.internal"
                className={`w-full bg-dark-base border ${
                  errors.email ? 'border-rose-500' : 'border-dark-border focus:border-teal-500'
                } rounded-xl pl-10 pr-4 py-2.5 text-sm text-gray-100 placeholder-gray-500 focus:outline-none transition-colors`}
              />
            </div>
            {errors.email && <span className="text-[11px] text-rose-400 block">{errors.email}</span>}
          </div>

          {/* Password Field */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-gray-300 block">Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className={`w-full bg-dark-base border ${
                  errors.password ? 'border-rose-500' : 'border-dark-border focus:border-teal-500'
                } rounded-xl pl-10 pr-10 py-2.5 text-sm text-gray-100 placeholder-gray-500 focus:outline-none transition-colors`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-3 text-gray-400 hover:text-gray-200"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {errors.password && <span className="text-[11px] text-rose-400 block">{errors.password}</span>}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 bg-teal-500 hover:bg-teal-400 text-dark-base font-bold text-sm rounded-xl transition-all shadow-teal-glow flex items-center justify-center gap-2 mt-4"
          >
            {isLoading ? 'Authenticating Gateway...' : 'Authenticate & Sign In'}
            {!isLoading && <ArrowRight className="w-4 h-4" />}
          </button>
        </form>

        <div className="text-center pt-2 border-t border-dark-border">
          <p className="text-xs text-gray-400">
            Don't have a gateway account?{' '}
            <Link to="/register" className="text-teal-400 font-semibold hover:underline">
              Register Node
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
