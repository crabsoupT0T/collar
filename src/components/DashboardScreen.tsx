import React from 'react';
import { AlertTriangle, CheckCircle2, RefreshCw, Search } from 'lucide-react';
import { Cattle, VirtualBoundary } from '../types';
import { LiveMap } from './LiveMap';

interface DashboardScreenProps {
  cattle: Cattle[];
  allCattleCount: number;
  boundaries: VirtualBoundary[];
  searchQuery: string;
  statusFilter: 'All' | 'Safe' | 'Alert';
  selectedCattleId: string;
  onSearchChange: (q: string) => void;
  onStatusFilterChange: (f: 'All' | 'Safe' | 'Alert') => void;
  onSelectCattle: (cattle: Cattle) => void;
  onRefresh: () => void;
}

function formatTime(date: Date) {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
}

export const DashboardScreen: React.FC<DashboardScreenProps> = ({
  cattle,
  boundaries,
  searchQuery,
  statusFilter,
  selectedCattleId,
  onSearchChange,
  onStatusFilterChange,
  onSelectCattle,
  onRefresh,
}) => {
  const filters: ('All' | 'Safe' | 'Alert')[] = ['All', 'Safe', 'Alert'];

  return (
    <div className="flex flex-col h-full">
      {/* App Bar */}
      <header className="bg-[#2E7D32] text-white px-4 py-3.5 flex items-center justify-between shadow-xs">
        <div className="w-8" />
        <h1 className="text-lg font-semibold tracking-tight">Gopala Live</h1>
        <button
          type="button"
          onClick={onRefresh}
          aria-label="Refresh telemetry"
          className="p-1.5 rounded-full hover:bg-white/15 transition-colors cursor-pointer"
          title="Refresh GPS & sensor data"
        >
          <RefreshCw className="w-5 h-5" />
        </button>
      </header>

      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {/* Search + Filters */}
        <div className="space-y-2.5">
          <div className="relative">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search cattle or tag..."
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#2E7D32] focus:border-transparent"
            />
          </div>

          <div className="flex items-center gap-2">
            {filters.map((label) => {
              const selected = statusFilter === label;
              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => onStatusFilterChange(label)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[#2E7D32]/15 text-[#2E7D32] border-[#2E7D32]/40'
                      : 'bg-white text-gray-600 border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Live Map */}
        <LiveMap
          cattle={cattle}
          boundaries={boundaries}
          selectedCattleId={selectedCattleId}
          onSelectCattle={onSelectCattle}
        />

        {/* Cattle List */}
        <div className="space-y-2 pt-1">
          {cattle.length === 0 ? (
            <div className="text-center py-10 text-sm text-gray-500 bg-white rounded-xl border border-gray-200">
              No cattle match filters
            </div>
          ) : (
            cattle.map((c) => {
              const isAlert = c.status === 'Alert';
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => onSelectCattle(c)}
                  className="w-full text-left bg-white hover:bg-gray-50/80 border border-gray-200 rounded-xl px-4 py-3 flex items-center gap-3.5 shadow-2xs transition-colors cursor-pointer"
                >
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm shrink-0 ${
                      isAlert
                        ? 'bg-orange-100 text-orange-700'
                        : 'bg-green-100 text-[#2E7D32]'
                    }`}
                  >
                    {c.name[0]}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-sm text-gray-900 truncate">
                      {c.name}
                    </div>
                    <div className="text-xs text-gray-500 truncate">
                      {c.tag} • {c.activity} • {c.battery}%
                    </div>
                  </div>

                  <div className="flex flex-col items-end shrink-0 gap-0.5">
                    {isAlert ? (
                      <AlertTriangle className="w-5 h-5 text-orange-500" />
                    ) : (
                      <CheckCircle2 className="w-5 h-5 text-[#2E7D32]" />
                    )}
                    <span className="text-[11px] text-gray-400">
                      {formatTime(c.lastSeen)}
                    </span>
                  </div>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
