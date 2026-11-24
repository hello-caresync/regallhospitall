'use client';

import React, { useState } from 'react';
import {
  Bell,
  CheckCircle2,
  AlertTriangle,
  Info,
  X,
  ShieldAlert,
  Activity,
} from 'lucide-react';

export interface EcosystemNotification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'emergency';
  timestamp: string;
  read: boolean;
}

const initialNotifications: EcosystemNotification[] = [
  {
    id: 'notif-1',
    title: 'SmartQ Triage Live',
    message: 'OPD Queue synchronized for HOSP-01 general medicine desk.',
    type: 'success',
    timestamp: 'Just now',
    read: false,
  },
  {
    id: 'notif-2',
    title: 'Pharmacy Node Sync',
    message: 'Vendor purchase order PO-9021 confirmed by central warehouse.',
    type: 'info',
    timestamp: '10m ago',
    read: false,
  },
  {
    id: 'notif-3',
    title: 'System Keyring Audit',
    message: 'Zero-trust cryptographic node check completed successfully.',
    type: 'warning',
    timestamp: '1h ago',
    read: true,
  },
];

export default function EcosystemNotificationCenter() {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState<EcosystemNotification[]>(initialNotifications);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const clearNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  return (
    <div className="relative inline-block text-left">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer"
        aria-label="Open notifications"
      >
        <Bell className="w-5 h-5" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-rose-600 text-[10px] font-bold text-white ring-2 ring-slate-900">
            {unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute right-0 mt-3 w-80 sm:w-96 rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl z-50 overflow-hidden text-slate-200">
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800 bg-slate-950/60">
              <div className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-sky-400" />
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-100">
                  Ecosystem Alerts
                </h3>
              </div>
              <div className="flex items-center gap-3">
                {unreadCount > 0 && (
                  <button
                    onClick={markAllRead}
                    className="text-[11px] text-sky-400 hover:text-sky-300 font-medium cursor-pointer"
                  >
                    Mark all read
                  </button>
                )}
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-slate-400 hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="max-h-80 overflow-y-auto divide-y divide-slate-800/60">
              {notifications.length === 0 ? (
                <div className="py-8 text-center text-xs text-slate-500">
                  No active notifications
                </div>
              ) : (
                notifications.map((item) => (
                  <div
                    key={item.id}
                    className={`p-3.5 flex items-start gap-3 hover:bg-slate-800/40 transition-colors ${!item.read ? 'bg-slate-800/20' : ''
                      }`}
                  >
                    <div className="mt-0.5 shrink-0">
                      {item.type === 'success' && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                      {item.type === 'warning' && <AlertTriangle className="w-4 h-4 text-amber-400" />}
                      {item.type === 'emergency' && <ShieldAlert className="w-4 h-4 text-rose-400" />}
                      {item.type === 'info' && <Info className="w-4 h-4 text-sky-400" />}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-1">
                        <p className="text-xs font-bold text-slate-200 truncate">{item.title}</p>
                        <span className="text-[10px] text-slate-500 whitespace-nowrap">{item.timestamp}</span>
                      </div>
                      <p className="text-[11px] text-slate-400 mt-0.5 leading-snug line-clamp-2">
                        {item.message}
                      </p>
                    </div>

                    <button
                      onClick={() => clearNotification(item.id)}
                      className="text-slate-500 hover:text-slate-300 shrink-0 p-0.5"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))
              )}
            </div>

            <div className="px-4 py-2 border-t border-slate-800 bg-slate-950/40 text-[10px] text-slate-500 flex justify-between">
              <span>Cluster Mesh: Active</span>
              <span>Regal OS Telemetry</span>
            </div>
          </div>
        </>
      )}
    </div>
  );
}