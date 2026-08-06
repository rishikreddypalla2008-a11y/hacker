import React, { useState } from 'react';
import { ShieldAlert, RefreshCw, AlertCircle, Sparkles, Send, Mail, User, FileText } from 'lucide-react';
import usePhishingAnalysis from '../hooks/usePhishingAnalysis';
import RiskGauge from '../components/phishing/RiskGauge';
import FlagsList from '../components/phishing/FlagsList';
import Badge from '../components/common/Badge';

const SAMPLE_MESSAGES = [
  {
    label: 'Critical Spear Phishing',
    sender: 'security-admin@aegis-login-verify.com',
    subject: 'URGENT: Suspicious activity on your account!',
    message: 'URGENT: Your Aegis account has been compromised! Click http://login-aegis-security-check.com/verify to restore access within 2 hours or your salary account will be frozen.',
  },
  {
    label: 'Payroll / Financial Scam',
    sender: 'cfo-urgent@external-mail-service.net',
    subject: 'Immediate Wire Transfer Required for Project X',
    message: 'Hi Team, please execute an emergency wire transfer of $45,000 to routing number 98402948 before close of business today.',
  },
  {
    label: 'Safe Internal Email',
    sender: 'david.kim@aegiscorp.internal',
    subject: 'Q3 Product Roadmap Review Meeting',
    message: 'Hi everyone, please find attached the product roadmap deck for our quarterly sync tomorrow at 10 AM.',
  },
];

export const PhishingPage = () => {
  const [message, setMessage] = useState('');
  const [sender, setSender] = useState('');
  const [subject, setSubject] = useState('');

  const { analyzeMessage, loading, error, result, reset } = usePhishingAnalysis();

  const handleAnalyze = async (e) => {
    e.preventDefault();
    if (!message.trim()) return;
    await analyzeMessage({ message, sender, subject });
  };

  const handleLoadSample = (sample) => {
    setMessage(sample.message);
    setSender(sample.sender);
    setSubject(sample.subject);
    reset();
  };

  return (
    <div className="space-y-8 animate-fade-in max-w-6xl mx-auto">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-6 bg-dark-card border border-dark-border rounded-3xl shadow-xl">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-amber-500/10 border border-amber-500/30 text-amber-400 rounded-2xl shadow-xl">
            <ShieldAlert className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-gray-100 flex items-center gap-2">
              Phishing & Social-Engineering Analyzer
              <Badge variant="medium" size="sm">
                Pillar #2 Analyzer
              </Badge>
            </h1>
            <p className="text-xs text-gray-400">
              Evaluates suspicious messages for urgency tactics, domain spoofing, and credential harvesting threats.
            </p>
          </div>
        </div>

        {result && (
          <button
            onClick={() => {
              reset();
              setMessage('');
              setSender('');
              setSubject('');
            }}
            className="px-4 py-2 bg-dark-base hover:bg-dark-hover border border-dark-border text-gray-300 text-xs font-semibold rounded-xl transition-all flex items-center gap-2"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Analyze Another Message
          </button>
        )}
      </div>

      {/* Input Form Section */}
      <form onSubmit={handleAnalyze} className="space-y-4">
        <div className="bg-dark-card border border-dark-border rounded-3xl p-6 shadow-xl space-y-4">
          
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
            <span className="text-xs font-semibold text-gray-300 flex items-center gap-2">
              <Mail className="w-4 h-4 text-amber-400" /> Message Payload Details
            </span>

            {/* Presets */}
            <div className="flex items-center gap-2">
              <span className="text-[11px] text-gray-500 font-mono">Sample Scenarios:</span>
              {SAMPLE_MESSAGES.map((sample, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleLoadSample(sample)}
                  className="px-2.5 py-1 bg-dark-base hover:bg-dark-hover border border-amber-500/20 text-amber-300 text-[11px] font-medium rounded-lg transition-colors"
                >
                  {sample.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              value={sender}
              onChange={(e) => setSender(e.target.value)}
              placeholder="Sender Email / Display Name (Optional)"
              className="bg-dark-base border border-dark-border focus:border-amber-500 rounded-xl px-4 py-2.5 text-xs text-gray-100 placeholder-gray-500 focus:outline-none"
            />
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Subject Line (Optional)"
              className="bg-dark-base border border-dark-border focus:border-amber-500 rounded-xl px-4 py-2.5 text-xs text-gray-100 placeholder-gray-500 focus:outline-none"
            />
          </div>

          <textarea
            rows={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Paste suspicious email body, Slack message, or SMS text here..."
            className="w-full bg-dark-base border border-dark-border focus:border-amber-500 rounded-2xl p-4 text-sm text-gray-100 placeholder-gray-500 font-sans focus:outline-none transition-all leading-relaxed"
          />

          {error && (
            <div className="p-3 bg-rose-950/40 border border-rose-500/30 rounded-xl text-rose-200 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="flex items-center justify-end">
            <button
              type="submit"
              disabled={loading || !message.trim()}
              className="px-6 py-3 bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-dark-base font-bold text-xs rounded-xl transition-all shadow-xl flex items-center gap-2"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-dark-base" /> Analyzing Threat Vectors...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" /> Run Phishing Threat Analysis
                </>
              )}
            </button>
          </div>
        </div>
      </form>

      {/* Analysis Results View */}
      {result && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in">
          
          {/* Risk Gauge Box */}
          <div className="lg:col-span-1">
            <RiskGauge score={result.riskScore} riskLevel={result.riskLevel} />
          </div>

          {/* Explainable Flags List */}
          <div className="lg:col-span-2 bg-dark-card border border-dark-border rounded-2xl p-6 shadow-xl">
            <FlagsList
              flags={result.flags}
              recommendation={result.recommendation}
              riskLevel={result.riskLevel}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default PhishingPage;
