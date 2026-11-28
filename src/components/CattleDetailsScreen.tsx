import React, { useState } from 'react';
import {
  Activity,
  ArrowLeft,
  BatteryCharging,
  BellRing,
  Clock,
  History,
  MapPin,
  ShieldCheck,
  Thermometer,
} from 'lucide-react';
import { Cattle } from '../types';

interface CattleDetailsScreenProps {
  cattle: Cattle;
  onBack: () => void;
  onShowOnMap: (cattleId: string) => void;
  onTriggerBuzzer: (cattle: Cattle) => void;
}

export const CattleDetailsScreen: React.FC<CattleDetailsScreenProps> = ({
  cattle,
  onBack,
  onShowOnMap,
  onTriggerBuzzer,
}) => {
  const [showHistory, setShowHistory] = useState(false);
  const [buzzerSent, setBuzzerSent] = useState(false);
  const isAlert = cattle.status === 'Alert';

  const lastSeenFormatted = `${cattle.lastSeen.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  })}, ${cattle.lastSeen.toLocaleDateString([], {
    day: 'numeric',
    month: 'short',
  })}`;

  const stats = [
    {
      label: 'Status',
      value: cattle.status,
      icon: ShieldCheck,
      colorClass: isAlert ? 'bg-orange-100 text-orange-600' : 'bg-green-100 text-[#2E7D32]',
    },
    {
      label: 'Activity',
      value: cattle.activity,
      icon: Activity,
      colorClass: 'bg-blue-100 text-blue-600',
    },
    {
      label: 'Temperature',
      value: `${cattle.temperature}°C`,
      icon: Thermometer,
      colorClass: 'bg-red-100 text-red-500',
    },
    {
      label: 'Battery',
      value: `${cattle.battery}%`,
      icon: BatteryCharging,
      colorClass: cattle.battery > 30 ? 'bg-green-100 text-[#2E7D32]' : 'bg-orange-100 text-orange-600',
    },
    {
      label: 'Last Seen',
      value: lastSeenFormatted,
      icon: Clock,
      colorClass: 'bg-gray-100 text-gray-600',
    },
    {
      label: 'Location',
      value: `${cattle.latitude.toFixed(4)}, ${cattle.longitude.toFixed(4)}`,
      icon: MapPin,
      colorClass: 'bg-indigo-100 text-indigo-600',
    },
  ];

  const handleBuzz = () => {
    onTriggerBuzzer(cattle);
    setBuzzerSent(true);
    setTimeout(() => setBuzzerSent(false), 2500);
  };

  return (
    <div className="flex flex-col h-full">
      <header className="bg-[#2E7D32] text-white px-4 py-3.5 flex items-center gap-3 shadow-xs">
        <button
          type="button"
          onClick={onBack}
          aria-label="Back"
          className="p-1 rounded-full hover:bg-white/15 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-lg font-semibold flex-1 text-center pr-8">{cattle.name}</h1>
      </header>

      <div className="flex-1 overflow-y-auto p-5 space-y-5">
        <div className="flex flex-col items-center text-center">
          <div
            className={`w-24 h-24 rounded-full flex items-center justify-center text-4xl font-semibold mb-3 ${
              isAlert ? 'bg-orange-100 text-orange-700' : 'bg-green-100 text-[#2E7D32]'
            }`}
          >
            {cattle.name[0]}
          </div>
          <h2 className="text-2xl font-bold text-gray-900">{cattle.name}</h2>
          <p className="text-sm text-gray-500 mt-0.5">{cattle.tag}</p>
        </div>

        <div className="space-y-2.5">
          {stats.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.label}
                className="bg-white border border-gray-200 rounded-xl px-4 py-3 flex items-center justify-between shadow-2xs"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center ${s.colorClass}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-sm text-gray-700">{s.label}</span>
                </div>
                <span className="text-sm font-semibold text-gray-900">{s.value}</span>
              </div>
            );
          })}
        </div>

        {showHistory && (
          <div className="bg-white border border-gray-200 rounded-xl p-4 space-y-3">
            <h3 className="text-sm font-semibold text-gray-900">Recent GPS History</h3>
            <div className="space-y-2.5">
              {cattle.history.map((pt, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs border-l-2 border-[#2E7D32]/40 pl-3 py-0.5">
                  <div className="flex-1">
                    <div className="font-medium text-gray-800">{pt.note}</div>
                    <div className="text-gray-500">
                      {pt.lat.toFixed(4)}, {pt.lng.toFixed(4)}
                    </div>
                  </div>
                  <span className="text-gray-400 shrink-0">{pt.time}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="space-y-2.5 pt-1">
          <button
            type="button"
            onClick={() => onShowOnMap(cattle.id)}
            className="w-full py-3 rounded-xl bg-[#2E7D32] hover:bg-[#256628] text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <MapPin className="w-4 h-4" />
            Show on Map
          </button>

          <button
            type="button"
            onClick={() => setShowHistory((v) => !v)}
            className="w-full py-3 rounded-xl bg-white hover:bg-gray-50 text-gray-800 border border-gray-300 text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <History className="w-4 h-4" />
            {showHistory ? 'Hide Location History' : 'Location History'}
          </button>

          <button
            type="button"
            onClick={handleBuzz}
            className={`w-full py-3 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer border ${
              buzzerSent
                ? 'bg-orange-500 text-white border-orange-500'
                : 'bg-orange-50 hover:bg-orange-100 text-orange-700 border-orange-200'
            }`}
          >
            <BellRing className="w-4 h-4" />
            {buzzerSent ? 'Collar Buzzer & ERM Alert Sent!' : 'Trigger Collar Buzzer'}
          </button>
        </div>
      </div>
    </div>
  );
};
