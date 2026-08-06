import React from 'react';
import { ShieldCheck, Lock, Mail, Key, User, Globe } from 'lucide-react';
import Badge from '../common/Badge';

export const EntityChipRow = ({ entities = [] }) => {
  if (!entities || entities.length === 0) {
    return (
      <div className="flex items-center gap-2 text-xs text-emerald-400 bg-emerald-950/20 border border-emerald-500/20 px-3 py-2 rounded-xl">
        <ShieldCheck className="w-4 h-4 shrink-0" />
        <span>No sensitive PII, API credentials, or organizational secrets detected in prompt.</span>
      </div>
    );
  }

  // Count by entity type
  const counts = entities.reduce((acc, ent) => {
    acc[ent.type] = (acc[ent.type] || 0) + 1;
    return acc;
  }, {});

  const getIcon = (type) => {
    switch (type) {
      case 'PII_SSN':
      case 'CREDIT_CARD':
        return Lock;
      case 'API_KEY':
      case 'CREDENTIAL':
        return Key;
      case 'EMAIL':
        return Mail;
      case 'PERSON':
        return User;
      case 'INTERNAL_ORG':
        return Globe;
      default:
        return Lock;
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-gray-300 uppercase tracking-wider">
          Detected Sensitive Spans ({entities.length})
        </span>
        <span className="text-[11px] text-teal-400 font-mono">Masked via Prompt Redaction Shield</span>
      </div>

      <div className="flex flex-wrap gap-2">
        {Object.entries(counts).map(([type, count]) => {
          const Icon = getIcon(type);
          return (
            <div
              key={type}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-dark-card border border-teal-500/30 text-teal-300 text-xs font-mono"
            >
              <Icon className="w-3.5 h-3.5 text-teal-400" />
              <span className="font-semibold">{type}</span>
              <Badge variant="teal" size="sm">
                x{count}
              </Badge>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default EntityChipRow;
