export type CattleStatus = 'Safe' | 'Alert';

export interface LocationPoint {
  lat: number;
  lng: number;
  time: string;
  note: string;
}

export interface Cattle {
  id: string;
  name: string;
  tag: string;
  latitude: number;
  longitude: number;
  battery: number;
  temperature: number;
  activity: string;
  status: CattleStatus;
  lastSeen: Date;
  history: LocationPoint[];
}

export interface AlertItem {
  id: string;
  cattleName: string;
  type: string;
  message: string;
  time: Date;
  severity: 'High' | 'Medium';
  isRead: boolean;
}

export interface VirtualBoundary {
  id: string;
  name: string;
  cows: number;
  active: boolean;
  centerLat: number;
  centerLng: number;
  radiusMeters: number;
  color: string;
}

export interface AppSettings {
  pushNotifications: boolean;
  updateIntervalMinutes: number;
  lowBatteryAlert: boolean;
}

export type NavTab = 'map' | 'alerts' | 'boundaries' | 'settings';
