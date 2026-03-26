import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer,
} from 'recharts';
import { AlertTriangle, Activity, Cloud, Car, ArrowRight, Zap } from 'lucide-react';
import StatCard from '../components/StatCard';
import AlertCard from '../components/AlertCard';
import { SkeletonCard, SkeletonChart, SkeletonAlert } from '../components/Skeleton';
import { statsCards, riskTrendData, regionRiskData, alertsData } from '../utils/mockData';

const icons = [AlertTriangle, Activity, Cloud, Car];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload?.length) {
    return (
      <div className="glass rounded-lg px-3 py-2 text-xs border border-white/10">
        <p className="text-slate-400 mb-1">{label}</p>
        {payload.map(p => (
          <p key={p.name} style={{ color: p.color }}>{p.name}: <span className="font-bold">{p.value}</span></p>
        ))}
      </div>
    );
  }
  return null;
};

export default function Dashboard() {
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(t);
  }, []);

  const recentAlerts = alertsData.filter(a => a.risk === 'high').slice(0, 3);

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-3"
      >
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-xs text-green-400 font-semibold tracking-wide uppercase">Live · AI Engine Active</span>
          </div>
          <h1 className="text-2xl font-bold text-white">Command Center</h1>
          <p className="text-slate-400 text-sm mt-0.5">48-hour accident prediction overview for Delhi NCR</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          onClick={() => navigate('/map')}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-green-400/10 border border-green-400/30 text-green-400 text-sm font-medium hover:bg-green-400/20 transition-all self-start sm:self-auto"
        >
          <Zap size={14} /> View Risk Map <ArrowRight size={14} />
        </motion.button>
      </motion.div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {loading
          ? Array(4).fill(0).map((_, i) => <SkeletonCard key={i} />)
          : statsCards.map((card, i) => (
            <StatCard key={card.label} {...card} icon={icons[i]} index={i} />
          ))
        }
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {loading ? (
          <><SkeletonChart /><SkeletonChart /></>
        ) : (
          <>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="glass rounded-2xl p-5"
            >
              <div className="mb-4">
                <h2 className="text-sm font-semibold text-white">Risk Score — Today</h2>
                <p className="text-xs text-slate-500 mt-0.5">AI-predicted accident probability by hour</p>
              </div>
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={riskTrendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                  <XAxis dataKey="time" tick={{ fill: '#475569', fontSize: 10 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#475569', fontSize: 10 }} axisLine={false} tickLine={false} domain={[0, 100]} />
                  <Tooltip content={<CustomTooltip />} />
                  <Line
                    type="monotone" dataKey="risk" stroke="#39ff14" strokeWidth={2.5}
                    dot={{ fill: '#39ff14', r: 3, strokeWidth: 0 }}
                    activeDot={{ r: 5, fill: '#39ff14', strokeWidth: 0 }}
                    name="Risk Score"
                  />
                </LineChart>
              </ResponsiveContainer>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="glass rounded-2xl p-5"
            >
              <div className="mb-4">
                <h2 className="text-sm font-semibold text-white">Region-wise Risk Index</h2>
                <p className="text-xs text-slate-500 mt-0.5">Comparative danger levels across Delhi NCR zones</p>
              </div>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={regionRiskData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                  <XAxis dataKey="region" tick={{ fill: '#475569', fontSize: 9 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#475569', fontSize: 10 }} axisLine={false} tickLine={false} domain={[0, 100]} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="risk" radius={[4, 4, 0, 0]} name="Risk Score"
                    fill="url(#barGrad)"
                  />
                  <defs>
                    <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#39ff14" stopOpacity={0.9} />
                      <stop offset="100%" stopColor="#39ff14" stopOpacity={0.3} />
                    </linearGradient>
                  </defs>
                </BarChart>
              </ResponsiveContainer>
            </motion.div>
          </>
        )}
      </div>

      {/* Recent High-Risk Alerts */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="glass rounded-2xl p-5"
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-sm font-semibold text-white">Critical Alerts</h2>
            <p className="text-xs text-slate-500 mt-0.5">Highest priority zones requiring immediate action</p>
          </div>
          <button
            onClick={() => navigate('/alerts')}
            className="text-xs text-green-400 hover:text-green-300 flex items-center gap-1 transition-colors"
          >
            View all <ArrowRight size={12} />
          </button>
        </div>
        <div className="space-y-3">
          {loading
            ? Array(3).fill(0).map((_, i) => <SkeletonAlert key={i} />)
            : recentAlerts.map((alert, i) => <AlertCard key={alert.id} alert={alert} index={i} />)
          }
        </div>
      </motion.div>
    </div>
  );
}
