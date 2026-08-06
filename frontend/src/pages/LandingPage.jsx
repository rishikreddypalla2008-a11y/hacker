import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, ShieldCheck, ShieldAlert, Activity, Database, Lock, ArrowRight, CheckCircle2, Sparkles, Server, Terminal } from 'lucide-react';
import Badge from '../components/common/Badge';

export const LandingPage = () => {
  return (
    <div className="space-y-24 py-6 animate-fade-in">
      
      {/* Hero Section */}
      <section className="relative text-center max-w-4xl mx-auto space-y-8 pt-8">
        
        {/* Top Tag */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-300 text-xs font-semibold shadow-teal-glow">
          <Sparkles className="w-4 h-4 text-teal-400" />
          <span>AI Security, Privacy & Trust Hackathon Submission</span>
        </div>

        {/* Main Headline */}
        <h1 className="text-4xl sm:text-6xl font-extrabold text-gray-100 tracking-tight leading-tight">
          The Enterprise Gateway for <br />
          <span className="bg-gradient-to-r from-teal-300 via-teal-400 to-emerald-400 bg-clip-text text-transparent">
            Zero-Trust AI Productivity
          </span>
        </h1>

        {/* Subhead */}
        <p className="text-base sm:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
          Safeguard proprietary code, customer PII, and credentials before they leave your perimeter. Real-time prompt redaction, AI phishing analysis, and cryptographic hash-chained audit trails.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Link
            to="/register"
            className="w-full sm:w-auto px-8 py-3.5 bg-teal-500 hover:bg-teal-400 text-dark-base font-bold text-sm rounded-xl transition-all shadow-teal-glow-lg flex items-center justify-center gap-2"
          >
            Deploy Gateway Demo <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/login"
            className="w-full sm:w-auto px-8 py-3.5 bg-dark-card hover:bg-dark-hover border border-dark-border text-gray-200 font-semibold text-sm rounded-xl transition-all flex items-center justify-center gap-2"
          >
            Sign In to Console
          </Link>
        </div>

        {/* Live Interactive Teaser Card */}
        <div className="mt-12 p-6 bg-dark-card border border-teal-500/30 rounded-2xl text-left shadow-2xl relative overflow-hidden">
          <div className="flex items-center justify-between pb-4 border-b border-dark-border">
            <div className="flex items-center gap-2 text-xs font-mono text-teal-400">
              <Terminal className="w-4 h-4 text-teal-400" />
              <span>SafeEyeAI Proxy Interceptor Demo</span>
            </div>
            <Badge variant="teal" size="sm">
              Live Gateway Active
            </Badge>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 font-mono text-xs">
            <div className="p-4 bg-dark-base rounded-xl border border-dark-border space-y-2">
              <span className="text-rose-400 font-semibold block text-[11px]">Unsanitized Input Prompt:</span>
              <p className="text-gray-300 text-[11px] leading-relaxed">
                "Fix DB connection error for user <span className="bg-rose-500/30 px-1 rounded text-rose-200 font-bold">John Doe</span> (ssn <span className="bg-rose-500/30 px-1 rounded text-rose-200 font-bold">000-12-3456</span>) on host <span className="bg-rose-500/30 px-1 rounded text-rose-200 font-bold">prod-db.internal</span>"
              </p>
            </div>

            <div className="p-4 bg-dark-base rounded-xl border border-teal-500/30 space-y-2">
              <span className="text-teal-400 font-semibold block text-[11px]">Safe Transmitted Payload to AI:</span>
              <p className="text-teal-200 text-[11px] leading-relaxed">
                "Fix DB connection error for user <span className="bg-teal-500/30 px-1 rounded font-bold">[PERSON]</span> (ssn <span className="bg-teal-500/30 px-1 rounded font-bold">[PII_SSN]</span>) on host <span className="bg-teal-500/30 px-1 rounded font-bold">[INTERNAL_ORG]</span>"
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The Four Core Pillars Section */}
      <section className="space-y-12 max-w-6xl mx-auto">
        <div className="text-center space-y-3">
          <Badge variant="teal" size="sm">
            Core Architecture Pillars
          </Badge>
          <h2 className="text-3xl font-extrabold text-gray-100">
            Four Layers of AI Security & Trust
          </h2>
          <p className="text-sm text-gray-400 max-w-xl mx-auto">
            Mapped directly to enterprise compliance standards for AI adoption without data exposure.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Pillar 1 */}
          <div className="p-6 bg-dark-card border border-dark-border hover:border-teal-500/40 rounded-2xl space-y-4 transition-all shadow-xl">
            <div className="p-3 bg-teal-500/10 text-teal-400 border border-teal-500/30 rounded-xl w-fit">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-gray-100">Prompt Redaction Shield</h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              Detects PII, credentials, API keys, and indirect identifiers. Masks before transmission, then re-hydrates replies for submitters.
            </p>
          </div>

          {/* Pillar 2 */}
          <div className="p-6 bg-dark-card border border-dark-border hover:border-amber-500/40 rounded-2xl space-y-4 transition-all shadow-xl">
            <div className="p-3 bg-amber-500/10 text-amber-400 border border-amber-500/30 rounded-xl w-fit">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-gray-100">Phishing Analyzer</h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              Scores suspicious AI-generated emails or messages with explainable red-flag reasons rather than raw black-box percentages.
            </p>
          </div>

          {/* Pillar 3 */}
          <div className="p-6 bg-dark-card border border-dark-border hover:border-purple-500/40 rounded-2xl space-y-4 transition-all shadow-xl">
            <div className="p-3 bg-purple-500/10 text-purple-400 border border-purple-500/30 rounded-xl w-fit">
              <Activity className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-gray-100">Behavioral Anomaly Detector</h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              Flags high-frequency secret pastes, off-hours prompt dumping, and suspicious multi-account access in plain English.
            </p>
          </div>

          {/* Pillar 4 */}
          <div className="p-6 bg-dark-card border border-dark-border hover:border-emerald-500/40 rounded-2xl space-y-4 transition-all shadow-xl">
            <div className="p-3 bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 rounded-xl w-fit">
              <Database className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-gray-100">Hash-Chained Audit Log</h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              Every scan and redaction is cryptographically linked in an append-only log, ensuring tamper-evident compliance.
            </p>
          </div>
        </div>
      </section>

      {/* Architecture Flow Diagram */}
      <section className="p-8 bg-dark-card border border-dark-border rounded-3xl max-w-5xl mx-auto space-y-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 border-b border-dark-border pb-6">
          <div>
            <h3 className="text-lg font-bold text-gray-100">System Architecture & Data Boundary</h3>
            <p className="text-xs text-gray-400">Strict separation between browser client, backend security engine, and external AI</p>
          </div>
          <Badge variant="teal" size="md">
            Zero Browser-to-AI Direct Calls
          </Badge>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 text-center text-xs font-mono">
          <div className="p-3 bg-dark-base border border-dark-border rounded-xl">
            <span className="text-gray-300 font-bold block mb-1">React Frontend</span>
            <span className="text-[10px] text-gray-500">Vite + JWT</span>
          </div>
          <div className="flex items-center justify-center text-teal-400">
            <ArrowRight className="w-5 h-5 hidden sm:block" />
          </div>
          <div className="p-3 bg-teal-950/30 border border-teal-500/40 rounded-xl text-teal-300">
            <span className="font-bold block mb-1">Express Security Proxy</span>
            <span className="text-[10px] text-teal-400/80">Redaction Engine</span>
          </div>
          <div className="flex items-center justify-center text-teal-400">
            <ArrowRight className="w-5 h-5 hidden sm:block" />
          </div>
          <div className="p-3 bg-dark-base border border-dark-border rounded-xl">
            <span className="text-purple-300 font-bold block mb-1">MongoDB Atlas</span>
            <span className="text-[10px] text-gray-500">Hash-Chained Log</span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
