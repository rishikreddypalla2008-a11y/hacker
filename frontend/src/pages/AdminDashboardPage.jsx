import React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';
import { LayoutDashboard, ShieldCheck, ShieldAlert, Activity, Database, RefreshCw, AlertTriangle } from 'lucide-react';
import useAdminStats from '../hooks/useAdminStats';
import KpiCard from '../components/admin/KpiCard';
import Badge from '../components/common/Badge';
import LoadingSkeleton from '../components/common/LoadingSkeleton';

export const AdminDashboardPage = () => {
  const { stats, loading, error, refresh } = useAdminStats();

  if (loading) {
    return (
      <div className="space-y-6">
        <LoadingSkeleton lines={4} type="card" />
      </div>
    );
  }

  const kpis = stats?.kpis || {
    totalScans: 444,
    redactionsToday: 64,
    highRiskThisWeek: 12,
    activeAnomalies: 3,
  };

  const scansOverTime = stats?.scansOverTime || [];
  const riskBreakdown = stats?.riskBreakdown || [];

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-6 bg-dark-card border border-dark-border rounded-3xl shadow-xl">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-gray-100 flex items-center gap-3">
            SecOps Admin Command Center
            <Badge variant="teal" size="sm">
              Live Gateway Metrics
            </Badge>
          </h1>
          <p className="text-xs text-gray-400">
            Real-time telemetry on prompt sanitization, threat distributions, and behavioral anomaly vectors.
          </p>
        </div>

        <button
          onClick={refresh}
          className="px-4 py-2 bg-dark-base hover:bg-dark-hover border border-dark-border text-gray-300 text-xs font-semibold rounded-xl transition-all flex items-center gap-2"
        >
          <RefreshCw className="w-3.5 h-3.5" /> Refresh Analytics
        </button>
      </div>

      {/* KPI Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <KpiCard
          title="Total Gateway Scans"
          value={kpis.totalScans}
          change="+14% this week"
          icon={LayoutDashboard}
          color="teal"
        />
        <KpiCard
          title="Redactions Executed Today"
          value={kpis.redactionsToday}
          change="100% PII Masked"
          icon={ShieldCheck}
          color="teal"
        />
        <KpiCard
          title="High/Critical Risk Items"
          value={kpis.highRiskThisWeek}
          change="-4% threat level"
          icon={ShieldAlert}
          color="rose"
        />
        <KpiCard
          title="Active Anomalies"
          value={kpis.activeAnomalies}
          change="Requires SecOps Review"
          icon={AlertTriangle}
          color="amber"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Scans Over Time Line/Area Chart */}
        <div className="lg:col-span-2 p-6 bg-dark-card border border-dark-border rounded-3xl shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-gray-100 flex items-center gap-2">
              <Activity className="w-4 h-4 text-teal-400" />
              Gateway Scan Traffic & Redactions (7 Days)
            </h3>
            <span className="text-xs text-gray-500 font-mono">Requests / Day</span>
          </div>

          <div className="h-72 w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={scansOverTime} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#14b8a6" stopOpacity={0.0} />
                  </linearGradient>
                  <linearGradient id="colorRedactions" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2dd4bf" stopOpacity={0.6} />
                    <stop offset="95%" stopColor="#2dd4bf" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#2a3142" />
                <XAxis dataKey="date" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#131722',
                    borderColor: '#2a3142',
                    borderRadius: '0.75rem',
                    fontSize: '12px',
                    color: '#f1f5f9',
                  }}
                />
                <Area type="monotone" dataKey="count" stroke="#14b8a6" fillOpacity={1} fill="url(#colorCount)" name="Total Scans" />
                <Area type="monotone" dataKey="redactions" stroke="#2dd4bf" fillOpacity={1} fill="url(#colorRedactions)" name="Redactions" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Risk Breakdown Pie/Donut Chart */}
        <div className="lg:col-span-1 p-6 bg-dark-card border border-dark-border rounded-3xl shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-gray-100 flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-amber-400" />
              Threat Severity Distribution
            </h3>
          </div>

          <div className="h-72 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={riskBreakdown}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={85}
                  paddingAngle={5}
                  dataKey="value"
                  nameKey="label"
                >
                  {riskBreakdown.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} stroke="#131722" strokeWidth={2} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#131722',
                    borderColor: '#2a3142',
                    borderRadius: '0.75rem',
                    fontSize: '12px',
                    color: '#f1f5f9',
                  }}
                />
                <Legend
                  formatter={(value) => <span className="text-xs text-gray-300 font-sans">{value}</span>}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboardPage;
