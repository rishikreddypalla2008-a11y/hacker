import React, { useState, useEffect } from 'react';
import { History, Filter, Eye, ShieldCheck, ShieldAlert, ArrowLeft, ArrowRight, RefreshCw } from 'lucide-react';
import { request } from '../api/client';
import Badge from '../components/common/Badge';
import Modal from '../components/common/Modal';
import LoadingSkeleton from '../components/common/LoadingSkeleton';
import EmptyState from '../components/common/EmptyState';

export const HistoryPage = () => {
  const [scans, setScans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [typeFilter, setTypeFilter] = useState('all');
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [selectedScan, setSelectedScan] = useState(null);

  const fetchHistory = async () => {
    setLoading(true);
    try {
      const res = await request({
        method: 'get',
        url: `/scans?page=${page}&type=${typeFilter}`,
      });
      setScans(res.items || []);
      setTotal(res.total || 0);
    } catch (err) {
      console.error('Failed to fetch scan history:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, [page, typeFilter]);

  return (
    <div className="space-y-6 animate-fade-in max-w-6xl mx-auto">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-6 bg-dark-card border border-dark-border rounded-3xl shadow-xl">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-teal-500/10 border border-teal-500/30 text-teal-400 rounded-2xl shadow-teal-glow">
            <History className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-gray-100 flex items-center gap-2">
              Scan Audit History
              <Badge variant="teal" size="sm">
                Employee Log Stream
              </Badge>
            </h1>
            <p className="text-xs text-gray-400">
              Complete history of prompt redactions and social-engineering phishing checks conducted by your node.
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-2 bg-dark-base p-1.5 border border-dark-border rounded-2xl">
          <Filter className="w-4 h-4 text-gray-400 ml-2" />
          {['all', 'redaction', 'phishing'].map((t) => (
            <button
              key={t}
              onClick={() => {
                setTypeFilter(t);
                setPage(1);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold capitalize transition-all ${
                typeFilter === t
                  ? 'bg-teal-500 text-dark-base shadow-teal-glow'
                  : 'text-gray-400 hover:text-gray-200'
              }`}
            >
              {t === 'all' ? 'All Types' : t}
            </button>
          ))}
        </div>
      </div>

      {/* History Table */}
      <div className="bg-dark-card border border-dark-border rounded-3xl overflow-hidden shadow-2xl">
        {loading ? (
          <div className="p-6">
            <LoadingSkeleton lines={4} type="table" />
          </div>
        ) : scans.length === 0 ? (
          <EmptyState title="No Scan History Found" message="No scans match the selected category filter." />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-dark-surface/80 border-b border-dark-border text-[11px] font-mono uppercase tracking-wider text-gray-400">
                  <th className="px-5 py-3.5">Scan ID</th>
                  <th className="px-5 py-3.5">Category</th>
                  <th className="px-5 py-3.5">Timestamp</th>
                  <th className="px-5 py-3.5">Content Preview</th>
                  <th className="px-5 py-3.5">Outcome / Threat Level</th>
                  <th className="px-5 py-3.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody>
                {scans.map((scan) => (
                  <tr key={scan.id} className="border-b border-dark-border/60 hover:bg-dark-hover/40 text-xs">
                    <td className="px-5 py-4 font-mono text-gray-500 font-bold">#{scan.id}</td>
                    <td className="px-5 py-4">
                      <Badge variant={scan.type === 'redaction' ? 'teal' : 'medium'} size="sm">
                        {scan.type === 'redaction' ? 'Redaction Shield' : 'Phishing Analyzer'}
                      </Badge>
                    </td>
                    <td className="px-5 py-4 text-gray-400 whitespace-nowrap">
                      {new Date(scan.timestamp).toLocaleString()}
                    </td>
                    <td className="px-5 py-4 text-gray-300 font-mono text-xs max-w-xs truncate">
                      {scan.maskedPrompt || scan.prompt}
                    </td>
                    <td className="px-5 py-4">
                      {scan.type === 'redaction' ? (
                        <span className="text-teal-300 font-mono text-xs">
                          {scan.entityCount || 0} entities redacted
                        </span>
                      ) : (
                        <Badge variant={scan.riskLevel || 'low'} size="sm">
                          Risk Score: {scan.riskScore}/100 ({scan.riskLevel})
                        </Badge>
                      )}
                    </td>
                    <td className="px-5 py-4 text-right">
                      <button
                        onClick={() => setSelectedScan(scan)}
                        className="px-3 py-1.5 bg-dark-base hover:bg-dark-hover border border-dark-border text-teal-300 text-xs font-semibold rounded-xl transition-all inline-flex items-center gap-1.5"
                      >
                        <Eye className="w-3.5 h-3.5" /> Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Detail Modal */}
      <Modal isOpen={!!selectedScan} onClose={() => setSelectedScan(null)} title={`Scan Analysis #${selectedScan?.id}`}>
        {selectedScan && (
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-dark-border pb-3">
              <Badge variant={selectedScan.type === 'redaction' ? 'teal' : 'medium'} size="md">
                {selectedScan.type === 'redaction' ? 'Prompt Redaction Shield' : 'Phishing Threat Check'}
              </Badge>
              <span className="text-xs text-gray-400 font-mono">{new Date(selectedScan.timestamp).toLocaleString()}</span>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block">Prompt Payload / Message Body</label>
              <div className="p-4 bg-dark-base border border-dark-border rounded-xl font-mono text-xs text-gray-200 leading-relaxed whitespace-pre-wrap">
                {selectedScan.prompt}
              </div>
            </div>

            {selectedScan.maskedPrompt && (
              <div className="space-y-1">
                <label className="text-xs font-bold text-teal-400 uppercase tracking-wider block">Sanitized Masked Output</label>
                <div className="p-4 bg-teal-950/30 border border-teal-500/30 rounded-xl font-mono text-xs text-teal-200 leading-relaxed whitespace-pre-wrap">
                  {selectedScan.maskedPrompt}
                </div>
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
};

export default HistoryPage;
