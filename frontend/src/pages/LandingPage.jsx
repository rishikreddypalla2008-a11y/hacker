import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, ShieldCheck, ShieldAlert, Activity, Database, Lock, ArrowRight, CheckCircle2, Sparkles, Server, Terminal, Zap, Star } from 'lucide-react';
import Badge from '../components/common/Badge';

export const LandingPage = () => {
  return (
    <div className="space-y-28 py-6 animate-fade-in relative bg-sparkles">
      
      {/* Background Ambient Glowing Orbs */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-96 h-96 bg-purple-600/15 rounded-full blur-3xl pointer-events-none animate-pulse-teal" />
      <div className="absolute top-40 right-10 w-80 h-80 bg-pink-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Hero Section */}
      <section className="relative text-center max-w-4xl mx-auto space-y-8 pt-6">
        
        {/* Top Tag with Glitter Sparkle */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full shimmer-badge text-purple-200 text-xs font-semibold shadow-glitter-glow border border-purple-500/40 animate-float">
          <Sparkles className="w-4 h-4 text-pink-400 animate-sparkle" />
          <span>AI Security, Privacy & Trust Hackathon Gateway</span>
          <Star className="w-3.5 h-3.5 text-amber-300 fill-amber-300 inline" />
        </div>

        {/* Main Headline with Glitter Gradient */}
        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-tight">
          The Enterprise Gateway for <br />
          <span className="text-glitter">
            Zero-Trust AI Productivity
          </span>
        </h1>

        {/* Subhead */}
        <p className="text-base sm:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed font-normal">
          Safeguard proprietary code, customer PII, and credentials before they leave your perimeter. Real-time prompt redaction, AI phishing analysis, and cryptographic hash-chained audit trails.
        </p>

        {/* CTAs with Glitter Glow Effects */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-5 pt-4">
          <Link
            to="/register"
            className="w-full sm:w-auto px-9 py-4 bg-gradient-to-r from-teal-400 via-purple-400 to-pink-400 hover:scale-105 text-dark-base font-extrabold text-sm rounded-2xl transition-all duration-300 shadow-glitter-glow flex items-center justify-center gap-2"
          >
            Deploy Gateway Demo <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/login"
            className="w-full sm:w-auto px-9 py-4 bg-dark-card hover:bg-dark-hover border border-purple-500/30 hover:border-purple-500/60 text-gray-200 font-semibold text-sm rounded-2xl transition-all duration-300 flex items-center justify-center gap-2 hover:-translate-y-1 shadow-lg"
          >
            Sign In to Console
          </Link>
        </div>

        {/* Live Interactive Teaser Card with Neon Border */}
        <div className="mt-14 p-6 bg-dark-card/90 border border-purple-500/30 hover:border-teal-500/50 rounded-3xl text-left shadow-glitter-glow relative overflow-hidden transition-all duration-500 hover:shadow-glitter-teal">
          
          <div className="flex items-center justify-between pb-4 border-b border-dark-border">
            <div className="flex items-center gap-2 text-xs font-mono text-teal-300 font-semibold">
              <Terminal className="w-4 h-4 text-teal-400 animate-pulse" />
              <span>SafeEyeAI Proxy Interceptor Demo</span>
            </div>
            <Badge variant="glitter" size="sm">
              Live Gateway Active
            </Badge>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 font-mono text-xs">
            <div className="p-4 bg-dark-base/80 rounded-2xl border border-rose-500/30 space-y-2 shadow-inner">
              <span className="text-rose-400 font-bold block text-[11px] flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" /> Unsanitized Input Prompt:
              </span>
              <p className="text-gray-300 text-[11px] leading-relaxed">
                "Fix DB connection error for user <span className="bg-rose-500/30 px-1.5 py-0.5 rounded text-rose-200 font-bold border border-rose-500/40">John Doe</span> (ssn <span className="bg-rose-500/30 px-1.5 py-0.5 rounded text-rose-200 font-bold border border-rose-500/40">000-12-3456</span>) on host <span className="bg-rose-500/30 px-1.5 py-0.5 rounded text-rose-200 font-bold border border-rose-500/40">prod-db.internal</span>"
              </p>
            </div>

            <div className="p-4 bg-dark-base/80 rounded-2xl border border-teal-500/40 space-y-2 shadow-inner">
              <span className="text-teal-400 font-bold block text-[11px] flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-teal-400 animate-sparkle" /> Safe Transmitted Payload to AI:
              </span>
              <p className="text-teal-200 text-[11px] leading-relaxed">
                "Fix DB connection error for user <span className="bg-teal-500/30 px-1.5 py-0.5 rounded font-bold border border-teal-500/40 text-teal-200">[PERSON]</span> (ssn <span className="bg-teal-500/30 px-1.5 py-0.5 rounded font-bold border border-teal-500/40 text-teal-200">[PII_SSN]</span>) on host <span className="bg-teal-500/30 px-1.5 py-0.5 rounded font-bold border border-teal-500/40 text-teal-200">[INTERNAL_ORG]</span>"
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The Four Core Pillars Section */}
      <section className="space-y-12 max-w-6xl mx-auto">
        <div className="text-center space-y-3">
          <Badge variant="glitter" size="sm">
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
          <div className="p-6 bg-dark-card border border-dark-border hover:border-teal-500/50 hover:-translate-y-1.5 rounded-3xl space-y-4 transition-all duration-300 shadow-xl hover:shadow-teal-glow">
            <div className="p-3 bg-teal-500/10 text-teal-400 border border-teal-500/30 rounded-2xl w-fit">
              <ShieldCheck className="w-6 h-6 animate-pulse" />
            </div>
            <h3 className="text-base font-bold text-gray-100">Prompt Redaction Shield</h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              Detects PII, credentials, API keys, and indirect identifiers. Masks before transmission, then re-hydrates replies for submitters.
            </p>
          </div>

          {/* Pillar 2 */}
          <div className="p-6 bg-dark-card border border-dark-border hover:border-amber-500/50 hover:-translate-y-1.5 rounded-3xl space-y-4 transition-all duration-300 shadow-xl hover:shadow-amber-500/20">
            <div className="p-3 bg-amber-500/10 text-amber-400 border border-amber-500/30 rounded-2xl w-fit">
              <ShieldAlert className="w-6 h-6 animate-bounce-subtle" />
            </div>
            <h3 className="text-base font-bold text-gray-100">Phishing Analyzer</h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              Scores suspicious AI-generated emails or messages with explainable red-flag reasons rather than raw black-box percentages.
            </p>
          </div>

          {/* Pillar 3 */}
          <div className="p-6 bg-dark-card border border-dark-border hover:border-purple-500/50 hover:-translate-y-1.5 rounded-3xl space-y-4 transition-all duration-300 shadow-xl hover:shadow-glitter-glow">
            <div className="p-3 bg-purple-500/10 text-purple-400 border border-purple-500/30 rounded-2xl w-fit">
              <Activity className="w-6 h-6 animate-pulse" />
            </div>
            <h3 className="text-base font-bold text-gray-100">Behavioral Anomaly Detector</h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              Flags high-frequency secret pastes, off-hours prompt dumping, and suspicious multi-account access in plain English.
            </p>
          </div>

          {/* Pillar 4 */}
          <div className="p-6 bg-dark-card border border-dark-border hover:border-pink-500/50 hover:-translate-y-1.5 rounded-3xl space-y-4 transition-all duration-300 shadow-xl hover:shadow-pink-500/20">
            <div className="p-3 bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 rounded-2xl w-fit">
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
      <section className="p-8 bg-dark-card border border-dark-border rounded-3xl max-w-5xl mx-auto space-y-6 shadow-2xl hover:border-purple-500/40 transition-all duration-300">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 border-b border-dark-border pb-6">
          <div>
            <h3 className="text-lg font-bold text-gray-100 flex items-center gap-2">
              System Architecture & Data Boundary
              <Sparkles className="w-4 h-4 text-purple-400 inline" />
            </h3>
            <p className="text-xs text-gray-400">Strict separation between browser client, backend security engine, and external AI</p>
          </div>
          <Badge variant="glitter" size="md">
            Zero Browser-to-AI Direct Calls
          </Badge>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 text-center text-xs font-mono">
          <div className="p-3 bg-dark-base border border-dark-border rounded-xl">
            <span className="text-gray-300 font-bold block mb-1">React Frontend</span>
            <span className="text-[10px] text-gray-500">Vite + JWT</span>
          </div>
          <div className="flex items-center justify-center text-teal-400">
            <ArrowRight className="w-5 h-5 hidden sm:block animate-pulse" />
          </div>
          <div className="p-3 bg-teal-950/30 border border-teal-500/40 rounded-xl text-teal-300 shadow-teal-glow">
            <span className="font-bold block mb-1">Express Security Proxy</span>
            <span className="text-[10px] text-teal-400/80">Redaction Engine</span>
          </div>
          <div className="flex items-center justify-center text-teal-400">
            <ArrowRight className="w-5 h-5 hidden sm:block animate-pulse" />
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
