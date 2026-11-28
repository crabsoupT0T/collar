import React from 'react';
import { AlertTriangle, Info, Trash2 } from 'lucide-react';
import { AlertItem } from '../types';

interface AlertsScreenProps {
  alerts: AlertItem[];
  onMarkRead: (id: string) => void;
  onMarkAllRead: () => void;
  onDismiss: (id: string) => void;
}

function formatTime(date: Date) {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
}

export const AlertsScreen: React.FC<AlertsScreenProps> = ({
  alerts,
  onMarkRead,
  onMarkAllRead,
  onDismiss,
}) => {
  const hasUnread = alerts.some((a) => !a.isRead);

  return (
    <div className="flex flex-col h-full">
      <header className="bg-[#2E7D32] text-white px-4 py-3.5 flex items-center justify-between shadow-xs">
        <div className="w-24" />
        <h1 className="text-lg font-semibold">Alerts</h1>
        <div className="w-24 flex justify-end">
          {hasUnread && (
            <button
              type="button"
              onClick={onMarkAllRead}
              className="text-xs font-medium bg-white/15 hover:bg-white/25 px-2.5 py-1 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              Mark all read
            </button>
          )}
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-3.5 space-y-2.5">
        {alerts.length === 0 ? (
          <div className="h-full flex items-center justify-center text-sm text-gray-500 py-20">
            All clear — no alerts
          </div>
        ) : (
          alerts.map((a) => {
            const isHigh = a.severity === 'High';
            return (
              <div
                key={a.id}
                onClick={() => onMarkRead(a.id)}
                className={`rounded-xl border p-3.5 flex items-center gap-3 shadow-2xs transition-colors cursor-pointer ${
                  a.isRead
                    ? 'bg-white border-gray-200'
                    : 'bg-orange-50/90 border-orange-200'
                }`}
              >
                <div className="shrink-0">
                  {isHigh ? (
                    <AlertTriangle className="w-5 h-5 text-red-600" />
                  ) : (
                    <Info className="w-5 h-5 text-orange-500" />
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className={`text-sm text-gray-900 ${a.isRead ? 'font-normal' : 'font-bold'}`}>
                    {a.type}
                  </div>
                  <div className="text-xs text-gray-600 mt-0.5">
                    {a.cattleName}: {a.message}
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <div className="flex flex-col items-end gap-1">
                    <span className="text-xs text-gray-500">{formatTime(a.time)}</span>
                    {!a.isRead && <span className="w-2 h-2 rounded-full bg-blue-600" />}
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onDismiss(a.id);
                    }}
                    aria-label="Dismiss alert"
                    className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                    title="Dismiss"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
