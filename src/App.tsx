/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useMemo, useState } from 'react';
import { Bell, Fence, Map, Settings } from 'lucide-react';
import {
  createInitialAlerts,
  createInitialCattle,
  INITIAL_BOUNDARIES,
  INITIAL_SETTINGS,
} from './data/mockData';
import { AlertItem, AppSettings, Cattle, NavTab, VirtualBoundary } from './types';
import { LoginScreen } from './components/LoginScreen';
import { DashboardScreen } from './components/DashboardScreen';
import { CattleDetailsScreen } from './components/CattleDetailsScreen';
import { AlertsScreen } from './components/AlertsScreen';
import { BoundariesScreen } from './components/BoundariesScreen';
import { SettingsScreen } from './components/SettingsScreen';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userEmail, setUserEmail] = useState('farmer@gopala.app');
  const [activeTab, setActiveTab] = useState<NavTab>('map');

  const [cattleList, setCattleList] = useState<Cattle[]>(() => createInitialCattle());
  const [alerts, setAlerts] = useState<AlertItem[]>(() => createInitialAlerts());
  const [boundaries, setBoundaries] = useState<VirtualBoundary[]>(INITIAL_BOUNDARIES);
  const [settings, setSettings] = useState<AppSettings>(INITIAL_SETTINGS);

  const [selectedCattleId, setSelectedCattleId] = useState<string>('');
  const [detailsCattleId, setDetailsCattleId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Safe' | 'Alert'>('All');

  const filteredCattle = useMemo(() => {
    return cattleList.filter((c) => {
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q || c.name.toLowerCase().includes(q) || c.tag.toLowerCase().includes(q);
      const matchesStatus = statusFilter === 'All' || c.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [cattleList, searchQuery, statusFilter]);

  const unreadAlertsCount = useMemo(
    () => alerts.filter((a) => !a.isRead).length,
    [alerts]
  );

  const detailsCattle = useMemo(
    () => cattleList.find((c) => c.id === detailsCattleId) ?? null,
    [cattleList, detailsCattleId]
  );

  const handleLogin = (email: string) => {
    setUserEmail(email);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setDetailsCattleId(null);
    setActiveTab('map');
  };

  const handleRefresh = () => {
    setCattleList((prev) =>
      prev.map((c) => ({
        ...c,
        latitude: Number((c.latitude + (Math.random() - 0.5) * 0.0006).toFixed(4)),
        longitude: Number((c.longitude + (Math.random() - 0.5) * 0.0006).toFixed(4)),
        lastSeen: new Date(),
      }))
    );
  };

  const handleSelectCattle = (cow: Cattle) => {
    setSelectedCattleId(cow.id);
    setDetailsCattleId(cow.id);
  };

  const handleShowOnMap = (cattleId: string) => {
    setSelectedCattleId(cattleId);
    setDetailsCattleId(null);
    setActiveTab('map');
  };

  const handleTriggerBuzzer = (cow: Cattle) => {
    const newAlert: AlertItem = {
      id: `a-${Date.now()}`,
      cattleName: cow.name,
      type: 'Collar Buzzer Triggered',
      message: `Manual buzzer & haptic alert sent to ${cow.tag}`,
      time: new Date(),
      severity: 'Medium',
      isRead: false,
    };
    setAlerts((prev) => [newAlert, ...prev]);
  };

  const handleMarkAlertRead = (id: string) => {
    setAlerts((prev) => prev.map((a) => (a.id === id ? { ...a, isRead: true } : a)));
  };

  const handleMarkAllRead = () => {
    setAlerts((prev) => prev.map((a) => ({ ...a, isRead: true })));
  };

  const handleDismissAlert = (id: string) => {
    setAlerts((prev) => prev.filter((a) => a.id !== id));
  };

  const handleToggleBoundary = (id: string) => {
    setBoundaries((prev) =>
      prev.map((b) => (b.id === id ? { ...b, active: !b.active } : b))
    );
  };

  const handleAddBoundary = (name: string, radiusMeters: number) => {
    const colors = ['#2E7D32', '#1565C0', '#6A1B9A', '#D84315'];
    const newBoundary: VirtualBoundary = {
      id: `b-${Date.now()}`,
      name,
      cows: 0,
      active: true,
      centerLat: 12.971 + (Math.random() - 0.5) * 0.008,
      centerLng: 77.592 + (Math.random() - 0.5) * 0.008,
      radiusMeters,
      color: colors[boundaries.length % colors.length],
    };
    setBoundaries((prev) => [...prev, newBoundary]);
  };

  const handleUpdateSettings = (partial: Partial<AppSettings>) => {
    setSettings((prev) => ({ ...prev, ...partial }));
  };

  if (!isLoggedIn) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  const navItems: { id: NavTab; label: string; icon: typeof Map; badge?: number }[] = [
    { id: 'map', label: 'Map', icon: Map },
    { id: 'alerts', label: 'Alerts', icon: Bell, badge: unreadAlertsCount },
    { id: 'boundaries', label: 'Boundaries', icon: Fence },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-[#eef2ee] flex justify-center">
      <div className="w-full max-w-2xl bg-[#f5f7f5] min-h-screen flex flex-col shadow-xl border-x border-gray-200">
        <main className="flex-1 flex flex-col overflow-hidden">
          {detailsCattle ? (
            <CattleDetailsScreen
              cattle={detailsCattle}
              onBack={() => setDetailsCattleId(null)}
              onShowOnMap={handleShowOnMap}
              onTriggerBuzzer={handleTriggerBuzzer}
            />
          ) : (
            <>
              {activeTab === 'map' && (
                <DashboardScreen
                  cattle={filteredCattle}
                  allCattleCount={cattleList.length}
                  boundaries={boundaries}
                  searchQuery={searchQuery}
                  statusFilter={statusFilter}
                  selectedCattleId={selectedCattleId}
                  onSearchChange={setSearchQuery}
                  onStatusFilterChange={setStatusFilter}
                  onSelectCattle={handleSelectCattle}
                  onRefresh={handleRefresh}
                />
              )}
              {activeTab === 'alerts' && (
                <AlertsScreen
                  alerts={alerts}
                  onMarkRead={handleMarkAlertRead}
                  onMarkAllRead={handleMarkAllRead}
                  onDismiss={handleDismissAlert}
                />
              )}
              {activeTab === 'boundaries' && (
                <BoundariesScreen
                  boundaries={boundaries}
                  onToggleBoundary={handleToggleBoundary}
                  onAddBoundary={handleAddBoundary}
                />
              )}
              {activeTab === 'settings' && (
                <SettingsScreen
                  userEmail={userEmail}
                  settings={settings}
                  onUpdateSettings={handleUpdateSettings}
                  onLogout={handleLogout}
                />
              )}
            </>
          )}
        </main>

        {/* Bottom Navigation Bar */}
        {!detailsCattle && (
          <nav className="bg-white border-t border-gray-200 grid grid-cols-4 px-2 py-1.5 shrink-0">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`relative flex flex-col items-center justify-center py-1.5 rounded-xl transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[#2E7D32] font-semibold'
                      : 'text-gray-500 hover:text-gray-800'
                  }`}
                >
                  <div
                    className={`px-3.5 py-1 rounded-full transition-colors ${
                      isActive ? 'bg-[#2E7D32]/15' : ''
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] mt-0.5">{item.label}</span>
                  {item.badge ? (
                    <span className="absolute top-1 right-1/4 translate-x-2 min-w-[16px] h-4 px-1 rounded-full bg-red-600 text-white text-[10px] font-bold flex items-center justify-center">
                      {item.badge}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </nav>
        )}
      </div>
    </div>
  );
}
