import React, { useState } from 'react';
import { Copy, Check, ArrowRight, Link as LinkIcon, ShieldCheck } from 'lucide-react';
import Badge from '../common/Badge';

export const HashChainRow = ({ item }) => {
  const [copiedHash, setCopiedHash] = useState(false);

  const handleCopy = (hashText) => {
    navigator.clipboard.writeText(hashText);
    setCopiedHash(true);
    setTimeout(() => setCopiedHash(false), 2000);
  };

  const trunc = (str = '') => {
    if (str.length <= 16) return str;
    return `${str.slice(0, 8)}...${str.slice(-6)}`;
  };

  return (
    <tr className="border-b border-dark-border/60 hover:bg-dark-hover/40 transition-colors font-mono text-xs text-gray-300">
      <td className="px-4 py-3.5 text-gray-500 font-bold">#{item.index}</td>
      <td className="px-4 py-3.5 text-gray-400 font-sans text-xs whitespace-nowrap">
        {new Date(item.timestamp).toLocaleString()}
      </td>
      <td className="px-4 py-3.5">
        <Badge variant={item.action.includes('CRITICAL') || item.action.includes('HIGH') ? 'high' : 'teal'} size="sm">
          {item.action}
        </Badge>
      </td>
      <td className="px-4 py-3.5 text-gray-300 font-sans text-xs">{item.actor}</td>
      <td className="px-4 py-3.5 text-gray-400">
        <span className="text-[11px] text-gray-500 bg-dark-base px-2 py-1 rounded border border-dark-border">
          {trunc(item.prevHash)}
        </span>
      </td>
      <td className="px-4 py-3.5 text-teal-300 font-semibold">
        <div className="flex items-center gap-2">
          <span className="bg-teal-950/40 text-teal-300 border border-teal-500/30 px-2 py-1 rounded text-[11px]">
            {trunc(item.hash)}
          </span>
          <button
            onClick={() => handleCopy(item.hash)}
            title="Copy full cryptographic hash"
            className="p-1 text-gray-400 hover:text-white hover:bg-dark-card rounded transition-colors"
          >
            {copiedHash ? <Check className="w-3.5 h-3.5 text-teal-400" /> : <Copy className="w-3.5 h-3.5" />}
          </button>
        </div>
      </td>
    </tr>
  );
};

export default HashChainRow;
