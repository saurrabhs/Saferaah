import { useState, createContext, useContext, useCallback } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import { Toaster } from 'react-hot-toast';
import { alertsData } from '../utils/mockData';

export const NotifContext = createContext(null);
export const useNotifications = () => useContext(NotifContext);

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  // seed with the 3 most recent high-risk alerts as initial notifications
  const [notifications, setNotifications] = useState(
    alertsData.filter(a => a.risk === 'high').slice(0, 3)
  );

  const addNotification = useCallback((notif) => {
    setNotifications(prev => [notif, ...prev]);
  }, []);

  const dismissNotification = useCallback((id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  }, []);

  const clearNotifications = useCallback(() => {
    setNotifications([]);
  }, []);

  return (
    <NotifContext.Provider value={{ notifications, addNotification, dismissNotification, clearNotifications }}>
      <div className="flex h-screen overflow-hidden bg-[#020817]">
        <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
          <Navbar
            onMenuClick={() => setSidebarOpen(true)}
            notifications={notifications}
            onClearNotifications={clearNotifications}
            onDismissNotification={dismissNotification}
          />
          <main className="flex-1 overflow-y-auto p-4 md:p-6">
            <Outlet />
          </main>
        </div>
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: '#0f172a',
              color: '#e2e8f0',
              border: '1px solid rgba(57,255,20,0.3)',
            },
          }}
        />
      </div>
    </NotifContext.Provider>
  );
}
