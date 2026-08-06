import React, { useState } from 'react';
import { Database, ShieldCheck, RefreshCw, CheckCircle2, Copy, Search, Lock } from 'lucide-react';
import useAuditLog from '../hooks/useAuditLog';
import HashChainRow from '../components/admin/HashChainRow';
import Badge from '../components/common/Badge';
import LoadingSkeleton from '../components/common/LoadingSkeleton';
import EmptyState from '../components/common/EmptyState';

export const AuditLogPage = () => {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const { items, chainValid, loading, error, refresh } = useAuditLog(page);

  const filteredItems = (items || []).filter(
    (item) =>
      item.action.toLowerCase().includes(search.toLowerCase()) ||
      item.actor.toLowerCase().includes(search.toLowerCase()) ||
      item.hash.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Page Title & Status Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-6 bg-dark-card border border-dark-border rounded-3xl shadow-xl">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-teal-500/10 border border-teal-500/30 text-teal-400 rounded-2xl shadow-teal-glow">
            <Database className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-gray-100 flex items-center gap-3">
              Cryptographic Audit Log
              {chainValid && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-950/40 text-emerald-300 border border-emerald-500/40 text-xs font-mono font-bold rounded-lg animate-pulse">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Hash Chain Intact ✓
                </span>
              )}
            </h1>
            <p className="text-xs text-gray-400">
              Pillar #4: Immutable, append-only security log linking prior hash state to prevent retro-active tampering.
            </p>
          </div>
        </div>

        <button
          onClick={refresh}
          className="px-4 py-2 bg-dark-base hover:bg-dark-hover border border-dark-border text-gray-300 text-xs font-semibold rounded-xl transition-all flex items-center gap-2"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} /> Refresh Chain
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-dark-card border border-dark-border rounded-2xl">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by action, actor, or hash..."
            className="w-full bg-dark-base border border-dark-border focus:border-teal-500 rounded-xl pl-10 pr-4 py-2 text-xs text-gray-100 placeholder-gray-500 focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-3 text-xs text-gray-400 font-mono">
          <span>Log Algorithm: SHA-256</span>
          <span className="text-dark-border">|</span>
          <span>Log Depth: {items.length} Entries</span>
        </div>
      </div>

      {/* Audit Log Table */}
      <div className="bg-dark-card border border-dark-border rounded-3xl overflow-hidden shadow-2xl">
        {loading ? (
          <div className="p-6">
            <LoadingSkeleton lines={5} type="table" />
          </div>
        ) : filteredItems.length === 0 ? (
          <EmptyState
            title="No Matching Audit Logs"
            message="No cryptographic audit records match your search criteria."
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-dark-surface/80 border-b border-dark-border text-[11px] font-mono uppercase tracking-wider text-gray-400">
                  <th className="px-4 py-3">Index</th>
                  <th className="px-4 py-3">Timestamp</th>
                  <th className="px-4 py-3">Action Executed</th>
                  <th className="px-4 py-3">Actor Node</th>
                  <th className="px-4 py-3">Previous Hash</th>
                  <th className="px-4 py-3">Cryptographic Block Hash</th>
                </tr>
              </thead>
              <tbody>
                {filteredItems.map((item) => (
                  <HashChainRow key={item.index} item={item} />
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AuditLogPage;
