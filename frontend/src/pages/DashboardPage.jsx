import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, ShieldAlert, History, ArrowRight, Shield, Zap, Sparkles, Activity, FileText, Star } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { request } from '../api/client';
import Badge from '../components/common/Badge';
import LoadingSkeleton from '../components/common/LoadingSkeleton';

export const DashboardPage = () => {
  const { user, role } = useAuth();
  const [recentScans, setRecentScans] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRecent = async () => {
      try {
        const res = await request({ method: 'get', url: '/scans?page=1' });
        setRecentScans((res.items || []).slice(0, 5));
      } catch (err) {
        console.error('Failed to load recent scans:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchRecent();
  }, []);

  return (
    <div className="space-y-8 animate-slide-up">
      
      {/* Welcome Banner with Shimmering Gradient */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between p-7 bg-dark-card/90 border border-purple-500/30 rounded-3xl gap-4 shadow-glitter-glow relative overflow-hidden transition-all duration-300 hover:border-purple-500/50">
        <div className="space-y-1.5 relative z-10">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-teal-400 animate-ping" />
            <span className="text-xs uppercase font-mono tracking-widest text-teal-300 font-semibold flex items-center gap-1.5">
              Gateway Node Active <Sparkles className="w-3.5 h-3.5 text-purple-400 animate-sparkle" />
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-100 flex items-center gap-2">
            Welcome back, <span className="text-glitter">{user?.name || 'Security Operator'}</span> 👋
          </h1>
          <p className="text-xs sm:text-sm text-gray-300 max-w-xl leading-relaxed">
            All outbound AI prompts are being sanitized. Real-time PII redaction and phishing protection enabled.
          </p>
        </div>

        {role === 'admin' ? (
          <Link
            to="/admin"
            className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 hover:scale-105 text-white font-bold text-xs rounded-2xl shadow-glitter-glow transition-all duration-300 flex items-center gap-2 shrink-0"
          >
            <Activity className="w-4 h-4 animate-pulse" /> Open SecOps Admin Suite
          </Link>
        ) : (
          <Badge variant="glitter" size="lg" className="shrink-0 font-mono">
            Role: Employee Gateway User
          </Badge>
        )}
      </div>

      {/* Quick Action Tools Cards with Rotating Neon Glow */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Redaction Shield Card */}
        <div className="p-7 bg-dark-card border border-teal-500/30 hover:border-teal-500/70 rounded-3xl space-y-6 transition-all duration-300 shadow-teal-glow hover:-translate-y-1.5 hover:shadow-glitter-teal group">
          <div className="flex items-center justify-between">
            <div className="p-3 bg-gradient-to-br from-teal-500/20 to-purple-500/20 border border-teal-500/40 text-teal-300 rounded-2xl group-hover:scale-110 transition-transform duration-300">
              <ShieldCheck className="w-8 h-8 animate-pulse" />
            </div>
            <Badge variant="teal" size="sm">
              Pillar #1 Protection
            </Badge>
          </div>

          <div className="space-y-2">
            <h3 className="text-xl font-bold text-gray-100 group-hover:text-teal-300 transition-colors flex items-center gap-2">
              Prompt Redaction Shield
              <Star className="w-4 h-4 text-amber-300 fill-amber-300 inline group-hover:rotate-12 transition-transform" />
            </h3>
            <p className="text-xs text-gray-300 leading-relaxed">
              Paste your ChatGPT/Gemini prompt here to automatically catch PII, API keys, credentials, and internal hostnames before transmission.
            </p>
          </div>

          <Link
            to="/scan/redaction"
            className="w-full py-3.5 bg-gradient-to-r from-teal-400 via-purple-400 to-pink-400 hover:scale-[1.02] text-dark-base font-extrabold text-xs rounded-2xl transition-all duration-300 flex items-center justify-center gap-2 shadow-glitter-glow"
          >
            Launch Redaction Shield <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Phishing Analyzer Card */}
        <div className="p-7 bg-dark-card border border-amber-500/30 hover:border-amber-500/70 rounded-3xl space-y-6 transition-all duration-300 shadow-xl hover:-translate-y-1.5 hover:shadow-amber-500/25 group">
          <div className="flex items-center justify-between">
            <div className="p-3 bg-gradient-to-br from-amber-500/20 to-rose-500/20 border border-amber-500/40 text-amber-400 rounded-2xl group-hover:scale-110 transition-transform duration-300">
              <ShieldAlert className="w-8 h-8 animate-bounce-subtle" />
            </div>
            <Badge variant="medium" size="sm">
              Pillar #2 Threat Analyzer
            </Badge>
          </div>

          <div className="space-y-2">
            <h3 className="text-xl font-bold text-gray-100 group-hover:text-amber-300 transition-colors flex items-center gap-2">
              Phishing & Social-Engineering Analyzer
            </h3>
            <p className="text-xs text-gray-300 leading-relaxed">
              Analyze suspicious emails or messages. Get an instant threat score and an explainable breakdown of specific red flags.
            </p>
          </div>

          <Link
            to="/scan/phishing"
            className="w-full py-3.5 bg-amber-500 hover:bg-amber-400 text-dark-base font-extrabold text-xs rounded-2xl transition-all duration-300 flex items-center justify-center gap-2 shadow-xl hover:scale-[1.02]"
          >
            Inspect Suspicious Message <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Recent Scans Stream */}
      <div className="bg-dark-card/90 border border-dark-border hover:border-purple-500/30 rounded-3xl p-6 space-y-4 shadow-2xl transition-all duration-300">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <History className="w-5 h-5 text-purple-400 animate-pulse" />
            <h3 className="text-sm font-bold text-gray-100">Your Recent Scan Feed</h3>
          </div>
          <Link to="/history" className="text-xs text-teal-300 hover:underline font-semibold flex items-center gap-1">
            View All History <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {loading ? (
          <LoadingSkeleton lines={3} type="table" />
        ) : recentScans.length === 0 ? (
          <div className="p-6 text-center text-xs text-gray-400 bg-dark-base/50 rounded-2xl border border-dark-border">
            No scans recorded yet. Try scanning a prompt using the Redaction Shield above.
          </div>
        ) : (
          <div className="space-y-3">
            {recentScans.map((scan) => (
              <div
                key={scan.id}
                className="p-4 bg-dark-base/80 border border-dark-border/80 hover:border-purple-500/40 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs transition-all duration-200 hover:-translate-y-0.5"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Badge variant={scan.type === 'redaction' ? 'teal' : 'medium'} size="sm">
                      {scan.type === 'redaction' ? 'Redaction Shield' : 'Phishing Analyzer'}
                    </Badge>
                    <span className="text-[11px] text-gray-400 font-mono">
                      {new Date(scan.timestamp).toLocaleTimeString()}
                    </span>
                  </div>
                  <p className="text-gray-300 font-mono text-[11px] line-clamp-1">
                    {scan.maskedPrompt || scan.prompt}
                  </p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  {scan.type === 'redaction' ? (
                    <span className="text-[11px] text-teal-300 font-mono font-semibold">
                      {scan.entityCount || 0} entities redacted
                    </span>
                  ) : (
                    <Badge variant={scan.riskLevel || 'low'} size="sm">
                      Score: {scan.riskScore}/100
                    </Badge>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardPage;
