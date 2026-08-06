import React, { useState } from 'react';
import { ShieldCheck, Copy, Check, Bot, ArrowRight, Eye, EyeOff, Lock, Sparkles } from 'lucide-react';
import EntityHighlighter from './EntityHighlighter';
import EntityChipRow from './EntityChipRow';
import Badge from '../common/Badge';

export const RedactionResultView = ({ result, prompt }) => {
  const [copiedMasked, setCopiedMasked] = useState(false);
  const [copiedUnmasked, setCopiedUnmasked] = useState(false);
  const [showAiResponse, setShowAiResponse] = useState(true);
  const [activeTab, setActiveTab] = useState('unmasked'); // 'masked' | 'unmasked'

  if (!result) return null;

  const handleCopy = (text, type) => {
    navigator.clipboard.writeText(text);
    if (type === 'masked') {
      setCopiedMasked(true);
      setTimeout(() => setCopiedMasked(false), 2000);
    } else {
      setCopiedUnmasked(true);
      setTimeout(() => setCopiedUnmasked(false), 2000);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Top Banner Status */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 bg-teal-950/20 border border-teal-500/30 rounded-2xl gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-teal-500/20 border border-teal-500/40 text-teal-300 shadow-teal-glow">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-gray-100 flex items-center gap-2">
              Prompt Redacted & Sanitized
              <Badge variant="teal" size="sm">
                {result.entities?.length || 0} Sensitive Entities Masked
              </Badge>
            </h4>
            <p className="text-xs text-gray-400">
              Third-party AI providers will only see placeholder tokens. Real PII remains strictly on enterprise gateway.
            </p>
          </div>
        </div>
      </div>

      {/* Side-by-Side Before & After Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Original Text with Highlights */}
        <div className="flex flex-col bg-dark-card border border-dark-border rounded-2xl overflow-hidden shadow-xl">
          <div className="flex items-center justify-between px-4 py-3 bg-dark-surface/60 border-b border-dark-border">
            <span className="text-xs font-semibold text-gray-300 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-rose-400" />
              Original Prompt (Browser View)
            </span>
            <Badge variant="high" size="sm">
              Unsanitized Input
            </Badge>
          </div>
          <div className="p-5 font-sans text-sm text-gray-200 min-h-[160px] bg-dark-base/40 overflow-y-auto">
            <EntityHighlighter text={prompt} entities={result.entities} />
          </div>
        </div>

        {/* Sanitized Masked Text */}
        <div className="flex flex-col bg-dark-card border border-teal-500/30 rounded-2xl overflow-hidden shadow-teal-glow">
          <div className="flex items-center justify-between px-4 py-3 bg-teal-950/30 border-b border-teal-500/20">
            <span className="text-xs font-semibold text-teal-300 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-teal-400" />
              Masked Version (Sent to Third-Party AI)
            </span>
            <button
              onClick={() => handleCopy(result.maskedPrompt, 'masked')}
              className="flex items-center gap-1.5 text-xs text-teal-300 hover:text-white bg-teal-500/20 hover:bg-teal-500/30 px-2.5 py-1 rounded-lg transition-colors border border-teal-500/30"
            >
              {copiedMasked ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copiedMasked ? 'Copied' : 'Copy Masked'}
            </button>
          </div>
          <div className="p-5 font-mono text-xs leading-relaxed text-teal-200 min-h-[160px] bg-dark-base/70 overflow-y-auto whitespace-pre-wrap select-all">
            {result.maskedPrompt}
          </div>
        </div>
      </div>

      {/* Entity Chips Row */}
      <div className="p-4 bg-dark-card border border-dark-border rounded-xl">
        <EntityChipRow entities={result.entities} />
      </div>

      {/* AI Reply Gateway Sandbox */}
      <div className="bg-dark-card border border-dark-border rounded-2xl overflow-hidden shadow-xl space-y-0">
        
        {/* Header Toggle */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between px-6 py-4 bg-dark-surface/80 border-b border-dark-border gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-300">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-gray-200 flex items-center gap-2">
                SafeEyeAI Provider Gateway Response
              </h4>
              <p className="text-xs text-gray-400">
                Safe response automatically unmasked for original submitter only
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1 p-1 bg-dark-base border border-dark-border rounded-xl">
            <button
              onClick={() => setActiveTab('unmasked')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === 'unmasked'
                  ? 'bg-teal-500 text-dark-base font-semibold shadow-teal-glow'
                  : 'text-gray-400 hover:text-gray-200'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              Unmasked (For You)
            </button>

            <button
              onClick={() => setActiveTab('masked')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === 'masked'
                  ? 'bg-teal-500 text-dark-base font-semibold shadow-teal-glow'
                  : 'text-gray-400 hover:text-gray-200'
              }`}
            >
              <Lock className="w-3.5 h-3.5" />
              Raw AI Payload (Masked)
            </button>
          </div>
        </div>

        {/* AI Output Content */}
        <div className="p-6 bg-dark-base/60">
          {activeTab === 'unmasked' ? (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs text-gray-400 border-b border-dark-border/40 pb-2">
                <span className="flex items-center gap-1.5 text-teal-300 font-semibold">
                  <Check className="w-4 h-4 text-teal-400" /> Re-Hydrated Response (Private to You)
                </span>
                <button
                  onClick={() => handleCopy(result.aiResponseUnmasked, 'unmasked')}
                  className="flex items-center gap-1.5 text-xs text-gray-300 hover:text-white bg-dark-card px-2.5 py-1 rounded-lg border border-dark-border"
                >
                  {copiedUnmasked ? <Check className="w-3.5 h-3.5 text-teal-400" /> : <Copy className="w-3.5 h-3.5" />}
                  {copiedUnmasked ? 'Copied' : 'Copy Answer'}
                </button>
              </div>
              <div className="p-4 bg-dark-card/90 border border-teal-500/20 rounded-xl font-sans text-sm text-gray-100 leading-relaxed whitespace-pre-wrap">
                {result.aiResponseUnmasked}
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs text-gray-400 border-b border-dark-border/40 pb-2">
                <span className="flex items-center gap-1.5 text-amber-300 font-mono">
                  <Lock className="w-4 h-4 text-amber-400" /> External Model Transmission (Claude/OpenAI payload)
                </span>
              </div>
              <div className="p-4 bg-dark-base border border-dark-border rounded-xl font-mono text-xs text-gray-400 leading-relaxed whitespace-pre-wrap">
                {result.aiResponseMasked}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RedactionResultView;
