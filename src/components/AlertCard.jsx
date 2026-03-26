import { motion } from 'framer-motion';
import { MapPin, Clock, Zap, AlertTriangle } from 'lucide-react';

const riskConfig = {
  high: { color: 'text-red-400', bg: 'bg-red-400/10', border: 'border-red-400/30', dot: 'bg-red-400' },
  medium: { color: 'text-yellow-400', bg: 'bg-yellow-400/10', border: 'border-yellow-400/30', dot: 'bg-yellow-400' },
  low: { color: 'text-green-400', bg: 'bg-green-400/10', border: 'border-green-400/30', dot: 'bg-green-400' },
};

export default function AlertCard({ alert, index = 0 }) {
  const cfg = riskConfig[alert.risk] || riskConfig.low;
  const time = new Date(alert.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const date = new Date(alert.timestamp).toLocaleDateString([], { month: 'short', day: 'numeric' });

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ scale: 1.01 }}
      className={`glass rounded-xl p-4 border ${cfg.border}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3 flex-1 min-w-0">
          <div className={`mt-1 w-2 h-2 rounded-full flex-shrink-0 ${cfg.dot} ${alert.risk === 'high' ? 'animate-pulse' : ''}`} />
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <MapPin size={13} className="text-slate-400 flex-shrink-0" />
              <span className="text-sm font-medium text-white truncate">{alert.location}</span>
            </div>
            <div className="flex items-center gap-2 mt-1">
              <Zap size={13} className={cfg.color} />
              <span className={`text-xs font-medium ${cfg.color}`}>{alert.action}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-end gap-2 flex-shrink-0">
          <div className={`px-2 py-0.5 rounded-full text-xs font-bold ${cfg.bg} ${cfg.color} uppercase`}>
            {alert.risk}
          </div>
          <div className="flex items-center gap-1">
            <AlertTriangle size={12} className={cfg.color} />
            <span className={`text-sm font-bold ${cfg.color}`}>{alert.score}</span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-1 mt-3 pt-3 border-t border-white/5">
        <Clock size={12} className="text-slate-500" />
        <span className="text-xs text-slate-500">{date} at {time}</span>
        <span className={`ml-auto text-xs px-2 py-0.5 rounded-full ${
          alert.status === 'active' ? 'bg-red-400/10 text-red-400' :
          alert.status === 'acknowledged' ? 'bg-yellow-400/10 text-yellow-400' :
          'bg-green-400/10 text-green-400'
        }`}>
          {alert.status}
        </span>
      </div>
    </motion.div>
  );
}
