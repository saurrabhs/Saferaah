import { useState } from 'react';
import { motion } from 'framer-motion';
import { Zap, RefreshCw } from 'lucide-react';
import toast from 'react-hot-toast';
import AlertCard from '../components/AlertCard';
import { useNotifications } from '../components/DashboardLayout';
import { alertsData, generateRandomAlert } from '../utils/mockData';

const filters = ['all', 'high', 'medium', 'low'];

export default function Alerts() {
  const [alerts, setAlerts] = useState(alertsData);
  const [filter, setFilter] = useState('all');
  const [simulating, setSimulating] = useState(false);
  const { addNotification } = useNotifications();

  const filtered = filter === 'all' ? alerts : alerts.filter(a => a.risk === filter);

  const simulate = () => {
    setSimulating(true);
    setTimeout(() => {
      const newAlert = generateRandomAlert();
      setAlerts(prev => [newAlert, ...prev]);
      addNotification(newAlert);
      toast.custom(() => (
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass rounded-xl px-4 py-3 flex items-center gap-3 border border-red-400/30"
        >
          <span className="w-2 h-2 rounded-full bg-red-400 animate-pulse" />
          <div>
            <p className="text-sm font-medium text-white">New AI Alert Generated</p>
            <p className="text-xs text-slate-400">{newAlert.location} — Risk: {newAlert.score}</p>
          </div>
        </motion.div>
      ));
      setSimulating(false);
    }, 800);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-white">Alerts</h1>
          <p className="text-slate-400 text-sm mt-1">{alerts.length} AI-generated alerts</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          onClick={simulate}
          disabled={simulating}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-green-400/10 border border-green-400/30 text-green-400 text-sm font-medium hover:bg-green-400/20 transition-all disabled:opacity-50"
        >
          {simulating ? <RefreshCw size={14} className="animate-spin" /> : <Zap size={14} />}
          Simulate Prediction
        </motion.button>
      </div>

      {/* Filters */}
      <div className="flex gap-2 flex-wrap">
        {filters.map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-1.5 rounded-full text-xs font-medium capitalize transition-all ${
              filter === f
                ? f === 'high' ? 'bg-red-400/20 text-red-400 border border-red-400/40'
                  : f === 'medium' ? 'bg-yellow-400/20 text-yellow-400 border border-yellow-400/40'
                  : f === 'low' ? 'bg-green-400/20 text-green-400 border border-green-400/40'
                  : 'bg-green-400/20 text-green-400 border border-green-400/40'
                : 'glass text-slate-400 hover:text-white'
            }`}
          >
            {f === 'all' ? `All (${alerts.length})` : `${f} (${alerts.filter(a => a.risk === f).length})`}
          </button>
        ))}
      </div>

      {/* Alert List */}
      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div className="glass rounded-xl p-8 text-center text-slate-400">No alerts for this filter.</div>
        ) : (
          filtered.map((alert, i) => <AlertCard key={alert.id} alert={alert} index={i} />)
        )}
      </div>
    </div>
  );
}
