import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useShellStore } from '../stores/shellStore';
import { useNotificationStore } from '../stores/notificationStore';
import { Bell, Info, AlertTriangle, XCircle, CheckCircle, X, Trash2 } from 'lucide-react';

export const NotificationCenter: React.FC = () => {
  const isNotifOpen = useShellStore(state => state.isNotifOpen);
  const closeNotif = useShellStore(state => state.closeNotif);
  
  const notifications = useNotificationStore(state => state.notifications);
  const dismiss = useNotificationStore(state => state.dismiss);
  const clearAll = useNotificationStore(state => state.clearAll);

  const getIcon = (type: string) => {
    switch (type) {
      case 'info': return <Info size={16} className="text-blue-400" />;
      case 'success': return <CheckCircle size={16} className="text-emerald-400" />;
      case 'warning': return <AlertTriangle size={16} className="text-yellow-400" />;
      case 'error': return <XCircle size={16} className="text-red-400" />;
      default: return <Info size={16} className="text-slate-400" />;
    }
  };

  return (
    <AnimatePresence>
      {isNotifOpen && (
        <motion.div
          initial={{ opacity: 0, x: 20, y: -10 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          exit={{ opacity: 0, x: 20, y: -10 }}
          transition={{ type: 'spring', bounce: 0, duration: 0.3 }}
          className="absolute top-12 right-2 sm:right-4 w-80 bg-slate-900/95 backdrop-blur-2xl border border-white/10 shadow-2xl rounded-2xl overflow-hidden flex flex-col z-[4900] max-h-[80vh]"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-slate-800/50">
            <div className="flex items-center gap-2">
              <Bell size={16} className="text-slate-300" />
              <h3 className="font-semibold text-white text-sm">Notifications</h3>
            </div>
            <div className="flex items-center gap-2">
              {notifications.length > 0 && (
                <button
                  onClick={clearAll}
                  className="text-xs text-slate-400 hover:text-white transition-colors flex items-center gap-1"
                >
                  <Trash2 size={12} /> Clear
                </button>
              )}
              <button
                onClick={closeNotif}
                className="w-6 h-6 flex items-center justify-center rounded-full hover:bg-white/10 transition-colors text-slate-400 hover:text-white"
              >
                <X size={14} />
              </button>
            </div>
          </div>

          {/* List */}
          <div className="flex-1 overflow-y-auto p-2 min-h-[150px]">
            {notifications.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-slate-500 py-10">
                <Bell size={32} className="opacity-20 mb-3" />
                <p className="text-sm">No new notifications</p>
              </div>
            ) : (
              <div className="space-y-2">
                <AnimatePresence initial={false}>
                  {notifications.map((notif) => (
                    <motion.div
                      key={notif.id}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="group flex items-start gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 transition-colors relative overflow-hidden"
                    >
                      <div className="mt-0.5 flex-shrink-0">
                        {getIcon(notif.type)}
                      </div>
                      <p className="text-sm text-slate-200 leading-snug flex-1 pr-6">
                        {notif.message}
                      </p>
                      <button
                        onClick={() => dismiss(notif.id)}
                        className="absolute right-2 top-2 p-1 text-slate-500 hover:text-white opacity-0 group-hover:opacity-100 transition-opacity rounded-md hover:bg-white/10"
                      >
                        <X size={14} />
                      </button>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
