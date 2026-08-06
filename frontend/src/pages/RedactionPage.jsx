import React, { useState } from 'react';
import { ShieldCheck, Sparkles, RefreshCw, AlertCircle, Play, Copy, Check, FileText } from 'lucide-react';
import useRedactionScan from '../hooks/useRedactionScan';
import RedactionResultView from '../components/redaction/RedactionResultView';
import Badge from '../components/common/Badge';

const SAMPLE_PROMPTS = [
  {
    label: 'DB Config & Password',
    text: 'Help me debug this Node script connecting to database host prod-db-primary.internal with admin password SuperSecret123! and user John Doe (ssn 000-12-3456).',
  },
  {
    label: 'API Key & Customer Data',
    text: 'Analyze customer email list. Contact person is jane.smith@acme-global.com, AWS Key AKIAIOSFODNN7EXAMPLE, secret sk-live-9920392840294829048.',
  },
  {
    label: 'Clean Text Sample',
    text: 'Write a Python function to calculate Fibonacci numbers efficiently using dynamic programming.',
  },
];

export const RedactionPage = () => {
  const [promptInput, setPromptInput] = useState('');
  const { scanPrompt, loading, error, result, reset } = useRedactionScan();

  const handleScan = async (e) => {
    e.preventDefault();
    if (!promptInput.trim()) return;
    await scanPrompt(promptInput);
  };

  const handleLoadSample = (sampleText) => {
    setPromptInput(sampleText);
    reset();
  };

  return (
    <div className="space-y-8 animate-fade-in max-w-6xl mx-auto">
      
      {/* Page Title Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-6 bg-dark-card border border-purple-500/30 rounded-3xl shadow-glitter-glow">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-gradient-to-br from-teal-500/20 to-purple-500/20 border border-teal-500/40 text-teal-300 rounded-2xl shadow-teal-glow">
            <ShieldCheck className="w-8 h-8 animate-pulse" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-gray-100 flex items-center gap-2">
              Prompt Redaction Shield
              <Badge variant="glitter" size="sm">
                Live Gateway Shield
              </Badge>
            </h1>
            <p className="text-xs text-gray-300">
              Sanitizes PII, passwords, AWS/API keys, and internal domains before routing to LLM providers.
            </p>
          </div>
        </div>

        {result && (
          <button
            onClick={() => {
              reset();
              setPromptInput('');
            }}
            className="px-4 py-2 bg-dark-base hover:bg-dark-hover border border-dark-border text-gray-300 text-xs font-semibold rounded-xl transition-all flex items-center gap-2 hover:border-purple-500/40"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Scan New Prompt
          </button>
        )}
      </div>

      {/* Input Form Section */}
      <form onSubmit={handleScan} className="space-y-4">
        <div className="bg-dark-card border border-dark-border hover:border-purple-500/40 rounded-3xl p-6 shadow-xl space-y-4 transition-all duration-300">
          
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
            <label className="text-xs font-semibold text-gray-300 flex items-center gap-2">
              <FileText className="w-4 h-4 text-teal-400" />
              Input AI Prompt Text
            </label>

            {/* Quick Demo Presets */}
            <div className="flex items-center gap-2">
              <span className="text-[11px] text-gray-400 font-mono">Test Presets:</span>
              {SAMPLE_PROMPTS.map((sample, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleLoadSample(sample.text)}
                  className="px-3 py-1 bg-dark-base hover:bg-dark-hover border border-teal-500/30 text-teal-300 text-[11px] font-medium rounded-xl transition-all duration-200 hover:shadow-teal-glow"
                >
                  {sample.label}
                </button>
              ))}
            </div>
          </div>

          <div className="relative">
            <textarea
              rows={5}
              value={promptInput}
              onChange={(e) => setPromptInput(e.target.value)}
              placeholder="Paste your prompt containing potential customer data, credentials, internal hostname, or source code here..."
              className="w-full bg-dark-base border border-dark-border focus:border-purple-500 rounded-2xl p-4 text-sm text-gray-100 placeholder-gray-500 font-sans focus:outline-none transition-all leading-relaxed focus:shadow-glitter-glow"
            />
            {loading && (
              <div className="absolute inset-0 bg-dark-base/70 backdrop-blur-xs rounded-2xl flex flex-col items-center justify-center gap-2 z-10">
                <div className="w-full scanner-laser animate-scanline" />
                <span className="text-xs font-mono text-teal-300 animate-pulse flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-purple-400 animate-sparkle" /> Scanning & Masking Sensitive Entities...
                </span>
              </div>
            )}
          </div>

          {error && (
            <div className="p-3 bg-rose-950/40 border border-rose-500/30 rounded-xl text-rose-200 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="flex items-center justify-between pt-2">
            <span className="text-[11px] text-gray-400 font-mono">
              {promptInput.length} characters | Real-time Regex & Contextual Entity Recognition
            </span>
            
            <button
              type="submit"
              disabled={loading || !promptInput.trim()}
              className="px-7 py-3.5 bg-gradient-to-r from-teal-400 via-purple-400 to-pink-400 hover:scale-105 disabled:opacity-50 text-dark-base font-extrabold text-xs rounded-xl transition-all duration-300 shadow-glitter-glow flex items-center gap-2"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-dark-base" /> Redacting Spans...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 animate-sparkle" /> Scan & Redact Prompt
                </>
              )}
            </button>
          </div>
        </div>
      </form>

      {/* Result Display View */}
      {result && <RedactionResultView result={result} prompt={promptInput} />}
    </div>
  );
};

export default RedactionPage;
