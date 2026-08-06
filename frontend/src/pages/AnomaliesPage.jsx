import React from 'react';
import { AlertTriangle, ShieldAlert, UserX, Clock, RefreshCw, Terminal, Eye } from 'lucide-react';
import useAnomalies from '../hooks/useAnomalies';
import Badge from '../components/common/Badge';
import LoadingSkeleton from '../components/common/LoadingSkeleton';
import EmptyState from '../components/common/EmptyState';

export const AnomaliesPage = () => {
  const { items, loading, error, refresh } = useAnomalies();

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-6 bg-dark-card border border-dark-border rounded-3xl shadow-xl">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-rose-500/10 border border-rose-500/30 text-rose-400 rounded-2xl shadow-xl">
            <AlertTriangle className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-gray-100 flex items-center gap-3">
              Behavioral Anomaly Feed
              <Badge variant="high" size="sm">
                Pillar #3 Security Intelligence
              </Badge>
            </h1>
            <p className="text-xs text-gray-400">
              Plain-English AI detection of high-frequency secret pastes, off-hours prompt dumps, and suspicious access.
            </p>
          </div>
        </div>

        <button
          onClick={refresh}
          className="px-4 py-2 bg-dark-base hover:bg-dark-hover border border-dark-border text-gray-300 text-xs font-semibold rounded-xl transition-all flex items-center gap-2"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} /> Refresh Anomalies
        </button>
      </div>

      {/* Anomalies List */}
      {loading ? (
        <LoadingSkeleton lines={3} type="card" />
      ) : items.length === 0 ? (
        <EmptyState
          title="No Behavioral Anomalies Detected"
          message="All gateway prompt traffic is adhering to baseline security policies."
        />
      ) : (
        <div className="space-y-4">
          {items.map((anom) => (
            <div
              key={anom.id}
              className="p-6 bg-dark-card border border-dark-border hover:border-rose-500/40 rounded-3xl transition-all shadow-xl space-y-4 relative overflow-hidden"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-dark-border pb-3">
                <div className="flex items-center gap-3">
                  <Badge variant={anom.severity} size="md" className="uppercase font-bold tracking-wider">
                    {anom.severity} Threat Anomaly
                  </Badge>
                  <span className="text-xs text-gray-400 font-mono flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-gray-500" />
                    {new Date(anom.timestamp).toLocaleString()}
                  </span>
                </div>

                <span className="text-xs font-mono text-gray-300 flex items-center gap-1.5 bg-dark-base px-3 py-1 rounded-xl border border-dark-border">
                  <UserX className="w-3.5 h-3.5 text-rose-400" />
                  Target Node: <strong className="text-gray-200">{anom.user}</strong>
                </span>
              </div>

              {/* Plain English Summary */}
              <div className="space-y-2">
                <h3 className="text-sm font-bold text-gray-100 flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-rose-400" />
                  {anom.summary}
                </h3>
                <p className="text-xs text-gray-400 leading-relaxed font-mono bg-dark-base p-3 rounded-xl border border-dark-border">
                  {anom.details}
                </p>
              </div>

              <div className="flex items-center justify-between pt-1 text-[11px] text-gray-500">
                <span>Anomaly Reference ID: #{anom.id}</span>
                <span className="text-rose-400 font-mono">Status: Flagged for SecOps Triaging</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AnomaliesPage;
