import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  LineChart, Line, BarChart, Bar, ScatterChart, Scatter,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, Area, AreaChart
} from 'recharts';
import { SkeletonChart } from '../components/Skeleton';
import { weatherCorrelationData, trafficDensityData, riskTrendData } from '../utils/mockData';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload?.length) {
    return (
      <div className="glass rounded-lg px-3 py-2 text-xs">
        <p className="text-slate-400 mb-1">{label}</p>
        {payload.map(p => (
          <p key={p.name} style={{ color: p.color }}>{p.name}: {p.value}</p>
        ))}
      </div>
    );
  }
  return null;
};

export default function Analytics() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <h1 className="text-2xl font-bold text-white">Analytics</h1>
        <p className="text-slate-400 text-sm mt-1">Deep-dive into accident patterns and correlations</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {loading ? (
          Array(4).fill(0).map((_, i) => <SkeletonChart key={i} />)
        ) : (
          <>
            {/* Accident Trends */}
            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
              className="glass rounded-xl p-5"
            >
              <h2 className="text-sm font-semibold text-white mb-1">Monthly Accident Trends</h2>
              <p className="text-xs text-slate-500 mb-4">Year-over-year accident frequency</p>
              <ResponsiveContainer width="100%" height={220}>
                <AreaChart data={weatherCorrelationData}>
                  <defs>
                    <linearGradient id="accGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#39ff14" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#39ff14" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Area type="monotone" dataKey="accidents" stroke="#39ff14" fill="url(#accGrad)" strokeWidth={2} name="Accidents" />
                </AreaChart>
              </ResponsiveContainer>
            </motion.div>

            {/* Weather vs Accidents */}
            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
              className="glass rounded-xl p-5"
            >
              <h2 className="text-sm font-semibold text-white mb-1">Weather vs Accident Correlation</h2>
              <p className="text-xs text-slate-500 mb-4">Rainfall (mm) impact on accident count</p>
              <ResponsiveContainer width="100%" height={220}>
                <LineChart data={weatherCorrelationData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend wrapperStyle={{ fontSize: '11px', color: '#64748b' }} />
                  <Line type="monotone" dataKey="accidents" stroke="#ef4444" strokeWidth={2} dot={false} name="Accidents" />
                  <Line type="monotone" dataKey="rain" stroke="#3b82f6" strokeWidth={2} dot={false} name="Rainfall (mm)" />
                </LineChart>
              </ResponsiveContainer>
            </motion.div>

            {/* Traffic Density */}
            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
              className="glass rounded-xl p-5"
            >
              <h2 className="text-sm font-semibold text-white mb-1">Traffic Density Impact</h2>
              <p className="text-xs text-slate-500 mb-4">Hourly traffic density vs accident count</p>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={trafficDensityData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="hour" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend wrapperStyle={{ fontSize: '11px', color: '#64748b' }} />
                  <Bar dataKey="density" fill="#3b82f6" radius={[3, 3, 0, 0]} name="Traffic %" fillOpacity={0.8} />
                  <Bar dataKey="accidents" fill="#ef4444" radius={[3, 3, 0, 0]} name="Accidents" fillOpacity={0.8} />
                </BarChart>
              </ResponsiveContainer>
            </motion.div>

            {/* Risk Heatmap by Hour */}
            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
              className="glass rounded-xl p-5"
            >
              <h2 className="text-sm font-semibold text-white mb-1">Risk Score by Hour</h2>
              <p className="text-xs text-slate-500 mb-4">AI-predicted risk throughout the day</p>
              <ResponsiveContainer width="100%" height={220}>
                <AreaChart data={riskTrendData}>
                  <defs>
                    <linearGradient id="riskGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ef4444" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="time" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Area type="monotone" dataKey="risk" stroke="#ef4444" fill="url(#riskGrad)" strokeWidth={2} name="Risk Score" />
                </AreaChart>
              </ResponsiveContainer>
            </motion.div>
          </>
        )}
      </div>
    </div>
  );
}
