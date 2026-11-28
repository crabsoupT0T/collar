import React, { useState } from 'react';
import {
  BatteryCharging,
  Bell,
  ChevronRight,
  Info,
  LogOut,
  Timer,
  User,
  X,
} from 'lucide-react';
import { AppSettings } from '../types';

interface SettingsScreenProps {
  userEmail: string;
  settings: AppSettings;
  onUpdateSettings: (partial: Partial<AppSettings>) => void;
  onLogout: () => void;
}

export const SettingsScreen: React.FC<SettingsScreenProps> = ({
  userEmail,
  settings,
  onUpdateSettings,
  onLogout,
}) => {
  const [showAbout, setShowAbout] = useState(false);

  const cycleInterval = () => {
    const options = [1, 5, 15];
    const nextIdx = (options.indexOf(settings.updateIntervalMinutes) + 1) % options.length;
    onUpdateSettings({ updateIntervalMinutes: options[nextIdx] });
  };

  return (
    <div className="flex flex-col h-full">
      <header className="bg-[#2E7D32] text-white px-4 py-3.5 text-center shadow-xs">
        <h1 className="text-lg font-semibold">Settings</h1>
      </header>

      <div className="flex-1 overflow-y-auto">
        {/* Account Banner */}
        <div className="bg-[#2E7D32] text-white px-6 py-6 flex flex-col items-center text-center">
          <div className="w-16 h-16 rounded-full bg-white text-[#2E7D32] flex items-center justify-center mb-3 shadow-sm">
            <User className="w-8 h-8" />
          </div>
          <div className="font-semibold text-base">Farmer Account</div>
          <div className="text-xs text-green-100 mt-0.5">{userEmail}</div>
        </div>

        <div className="divide-y divide-gray-200 bg-white">
          {/* Push Notifications */}
          <div className="px-4 py-3.5 flex items-center justify-between">
            <div className="flex items-center gap-3.5">
              <Bell className="w-5 h-5 text-gray-600" />
              <span className="text-sm font-medium text-gray-900">Push Notifications</span>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={settings.pushNotifications}
              onClick={() =>
                onUpdateSettings({ pushNotifications: !settings.pushNotifications })
              }
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer ${
                settings.pushNotifications ? 'bg-[#2E7D32]' : 'bg-gray-300'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  settings.pushNotifications ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          {/* Update Interval */}
          <button
            type="button"
            onClick={cycleInterval}
            className="w-full px-4 py-3.5 flex items-center justify-between hover:bg-gray-50 transition-colors cursor-pointer text-left"
          >
            <div className="flex items-center gap-3.5">
              <Timer className="w-5 h-5 text-gray-600" />
              <div>
                <div className="text-sm font-medium text-gray-900">Update Interval</div>
                <div className="text-xs text-gray-500">
                  Every {settings.updateIntervalMinutes} minute
                  {settings.updateIntervalMinutes > 1 ? 's' : ''}
                </div>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>

          {/* Low Battery Alert */}
          <div className="px-4 py-3.5 flex items-center justify-between">
            <div className="flex items-center gap-3.5">
              <BatteryCharging className="w-5 h-5 text-gray-600" />
              <div>
                <div className="text-sm font-medium text-gray-900">Low Battery Alert</div>
                <div className="text-xs text-gray-500">Notify below 20%</div>
              </div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={settings.lowBatteryAlert}
              onClick={() =>
                onUpdateSettings({ lowBatteryAlert: !settings.lowBatteryAlert })
              }
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer ${
                settings.lowBatteryAlert ? 'bg-[#2E7D32]' : 'bg-gray-300'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  settings.lowBatteryAlert ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          {/* About Gopala */}
          <button
            type="button"
            onClick={() => setShowAbout(true)}
            className="w-full px-4 py-3.5 flex items-center gap-3.5 hover:bg-gray-50 transition-colors cursor-pointer text-left"
          >
            <Info className="w-5 h-5 text-gray-600" />
            <span className="text-sm font-medium text-gray-900">About Gopala</span>
          </button>

          {/* Logout */}
          <button
            type="button"
            onClick={onLogout}
            className="w-full px-4 py-3.5 flex items-center gap-3.5 hover:bg-red-50 transition-colors cursor-pointer text-left text-red-700"
          >
            <LogOut className="w-5 h-5" />
            <span className="text-sm font-medium">Logout</span>
          </button>
        </div>
      </div>

      {showAbout && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-sm p-5 shadow-xl space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-gray-900">About Gopala</h2>
              <button
                type="button"
                onClick={() => setShowAbout(false)}
                className="p-1 text-gray-400 hover:text-gray-600 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-xs text-gray-600 leading-relaxed">
              <strong>Gopala (Collar Buzzer)</strong> is a smart GPS-enabled virtual fencing and
              cattle health monitoring system built with ESP32, NEO-6M GPS, DS18B20 temperature,
              MPU6050 motion sensors, solar charging, and buzzer/ERM alerts.
            </p>
            <p className="text-xs text-gray-500">
              Team: The Ravana • Theme: Neuronix • Dayananda Sagar University
            </p>
            <button
              type="button"
              onClick={() => setShowAbout(false)}
              className="w-full py-2 rounded-xl bg-[#2E7D32] text-white text-sm font-semibold cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
