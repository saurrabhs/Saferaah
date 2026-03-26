import { motion, AnimatePresence } from 'framer-motion';
import { X, AlertTriangle, CheckCircle, Clock, Trash2 } from 'lucide-react';

const riskColor = {
  high: 'text-red-400 bg-red-400/10',
  medium: 'text-yellow-400 bg-yellow-400/10',
  low: 'text-green-400 bg-green-400/10',
};

export default function NotificationsPanel({ open, onClose, notifications, onClear, onDismiss }) {
  return (
    <AnimatePresence>
      {open && (
        <>
          {/* backdrop */}
          <div className="fixed inset-0 z-40" onClick={onClose} />

          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute right-4 top-14 z-50 w-80 glass rounded-xl border border-green-400/20 shadow-2xl shadow-black/50 overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/5">
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-white">Notifications</span>
                {notifications.length > 0 && (
                  <span className="px-1.5 py-0.5 rounded-full bg-red-500 text-white text-xs font-bold">
                    {notifications.length}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2">
                {notifications.length > 0 && (
                  <button
                    onClick={onClear}
                    className="text-xs text-slate-400 hover:text-red-400 transition-colors flex items-center gap-1"
                  >
                    <Trash2 size={12} /> Clear all
                  </button>
                )}
                <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* List */}
            <div className="max-h-96 overflow-y-auto">
              {notifications.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-10 text-slate-500">
                  <CheckCircle size={32} className="mb-2 text-green-400/40" />
                  <p className="text-sm">All clear — no new alerts</p>
                </div>
              ) : (
                <AnimatePresence initial={false}>
                  {notifications.map((n) => (
                    <motion.div
                      key={n.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20, height: 0, padding: 0 }}
                      transition={{ duration: 0.2 }}
                      className="flex items-start gap-3 px-4 py-3 border-b border-white/5 hover:bg-white/3 group"
                    >
                      <div className={`mt-0.5 p-1.5 rounded-lg flex-shrink-0 ${riskColor[n.risk]}`}>
                        <AlertTriangle size={12} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-medium text-white truncate">{n.location}</p>
                        <p className="text-xs text-slate-400 mt-0.5 truncate">{n.action}</p>
                        <div className="flex items-center gap-1 mt-1">
                          <Clock size={10} className="text-slate-600" />
                          <span className="text-xs text-slate-600">
                            {new Date(n.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                          <span className={`ml-auto text-xs font-bold uppercase ${riskColor[n.risk].split(' ')[0]}`}>
                            {n.risk}
                          </span>
                        </div>
                      </div>
                      <button
                        onClick={() => onDismiss(n.id)}
                        className="opacity-0 group-hover:opacity-100 text-slate-500 hover:text-white transition-all flex-shrink-0"
                      >
                        <X size={12} />
                      </button>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>

            {notifications.length > 0 && (
              <div className="px-4 py-2 border-t border-white/5 text-center">
                <p className="text-xs text-slate-500">
                  {notifications.filter(n => n.risk === 'high').length} high risk · {notifications.filter(n => n.risk === 'medium').length} medium
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
