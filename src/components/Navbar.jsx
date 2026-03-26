import { useState } from 'react';
import { Menu, Bell, Zap } from 'lucide-react';
import { motion } from 'framer-motion';
import NotificationsPanel from './NotificationsPanel';

export default function Navbar({ onMenuClick, notifications, onClearNotifications, onDismissNotification }) {
  const [panelOpen, setPanelOpen] = useState(false);

  return (
    <header className="glass border-b border-green-400/10 px-4 py-3 flex items-center justify-between sticky top-0 z-10">
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="lg:hidden text-slate-400 hover:text-white transition-colors"
        >
          <Menu size={22} />
        </button>
        <div className="flex items-center gap-2">
          <Zap size={16} className="text-green-400" />
          <span className="text-sm text-slate-400">AI Prediction Engine</span>
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
        </div>
      </div>

      <div className="flex items-center gap-4">
        {/* Bell with badge */}
        <div className="relative">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setPanelOpen(p => !p)}
            className="relative text-slate-400 hover:text-white transition-colors"
          >
            <Bell size={20} />
            {notifications.length > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-xs flex items-center justify-center text-white font-bold"
              >
                {notifications.length > 9 ? '9+' : notifications.length}
              </motion.span>
            )}
          </motion.button>

          <NotificationsPanel
            open={panelOpen}
            onClose={() => setPanelOpen(false)}
            notifications={notifications}
            onClear={() => { onClearNotifications(); setPanelOpen(false); }}
            onDismiss={onDismissNotification}
          />
        </div>

        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-green-400 to-blue-500 flex items-center justify-center text-xs font-bold text-black">
          AI
        </div>
      </div>
    </header>
  );
}
