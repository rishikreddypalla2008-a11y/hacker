import React from 'react';
import { AlertOctagon, CheckCircle2, ShieldAlert, FileText, ArrowRight } from 'lucide-react';
import Badge from '../common/Badge';

export const FlagsList = ({ flags = [], recommendation = '', riskLevel = 'low' }) => {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-300 flex items-center gap-2">
          <ShieldAlert className="w-4 h-4 text-amber-400" />
          Explainable Threat Indicators ({flags.length})
        </h4>
        <span className="text-[11px] text-gray-500 font-mono">Zero generic percentage black-boxing</span>
      </div>

      {flags.length === 0 ? (
        <div className="p-4 bg-emerald-950/20 border border-emerald-500/20 rounded-xl flex items-center gap-3 text-emerald-300 text-xs">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span>No social engineering or phishing anomalies found in message payload.</span>
        </div>
      ) : (
        <div className="space-y-3">
          {flags.map((flag, idx) => (
            <div
              key={idx}
              className="p-4 bg-dark-card border border-dark-border hover:border-amber-500/30 rounded-xl transition-all flex items-start gap-3"
            >
              <div className="p-2 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-400 shrink-0 mt-0.5">
                <AlertOctagon className="w-4 h-4" />
              </div>
              <div className="space-y-1">
                <h5 className="text-xs font-bold text-gray-100 flex items-center gap-2">
                  {flag.label}
                  <Badge variant="high" size="sm">
                    Flag #{idx + 1}
                  </Badge>
                </h5>
                <p className="text-xs text-gray-400 leading-relaxed">{flag.explanation}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Recommended Action */}
      {recommendation && (
        <div className={`p-4 rounded-xl border flex items-start gap-3 ${
          riskLevel === 'critical' || riskLevel === 'high'
            ? 'bg-rose-950/30 border-rose-500/40 text-rose-200'
            : 'bg-teal-950/20 border-teal-500/30 text-teal-200'
        }`}>
          <FileText className="w-5 h-5 shrink-0 mt-0.5" />
          <div>
            <span className="text-xs font-bold uppercase tracking-wider block mb-0.5">
              Recommended Protocol Action:
            </span>
            <p className="text-xs leading-relaxed">{recommendation}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default FlagsList;
