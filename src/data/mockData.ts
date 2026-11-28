import { AlertItem, AppSettings, Cattle, VirtualBoundary } from '../types';

export const FARM = { latitude: 13.32683, longitude: 77.12644 };

export function createInitialCattle(): Cattle[] {
  const now = Date.now();
  return [
    {
      id: 'c1',
      name: 'Lakshmi',
      tag: 'GOP-001',
      latitude: 13.3276,
      longitude: 77.1256,
      battery: 85,
      temperature: 38.5,
      activity: 'Grazing',
      status: 'Safe',
      lastSeen: new Date(now - 3 * 60 * 1000),
      history: [
        { lat: 13.3276, lng: 77.1256, time: '3m ago', note: 'Grazing inside North Pasture' },
        { lat: 13.3272, lng: 77.1252, time: '18m ago', note: 'Moved toward water trough' },
        { lat: 13.3269, lng: 77.125, time: '45m ago', note: 'Morning grazing' },
      ],
    },
    {
      id: 'c2',
      name: 'Nandi',
      tag: 'GOP-002',
      latitude: 13.3312,
      longitude: 77.1295,
      battery: 62,
      temperature: 39.1,
      activity: 'Resting',
      status: 'Alert',
      lastSeen: new Date(now - 1 * 60 * 1000),
      history: [
        { lat: 13.3312, lng: 77.1295, time: '1m ago', note: 'Outside East Boundary — buzzer triggered' },
        { lat: 13.3304, lng: 77.1286, time: '12m ago', note: 'Crossed eastern geofence' },
        { lat: 13.3292, lng: 77.1274, time: '35m ago', note: 'Walking east' },
      ],
    },
    {
      id: 'c3',
      name: 'Kamadhenu',
      tag: 'GOP-003',
      latitude: 13.3261,
      longitude: 77.1254,
      battery: 91,
      temperature: 38.2,
      activity: 'Walking',
      status: 'Safe',
      lastSeen: new Date(now - 8 * 60 * 1000),
      history: [
        { lat: 13.3261, lng: 77.1254, time: '8m ago', note: 'Walking the south ridge' },
        { lat: 13.3264, lng: 77.1259, time: '25m ago', note: 'Grazing near shade trees' },
        { lat: 13.3267, lng: 77.1262, time: '50m ago', note: 'Normal activity' },
      ],
    },
    {
      id: 'c4',
      name: 'Ganga',
      tag: 'GOP-004',
      latitude: 13.3257,
      longitude: 77.1273,
      battery: 44,
      temperature: 38.8,
      activity: 'Grazing',
      status: 'Safe',
      lastSeen: new Date(now - 15 * 60 * 1000),
      history: [
        { lat: 13.3257, lng: 77.1273, time: '15m ago', note: 'Grazing in North Pasture' },
        { lat: 13.3259, lng: 77.1268, time: '30m ago', note: 'Temperature normalized' },
        { lat: 13.3262, lng: 77.1265, time: '1h ago', note: 'Resting' },
      ],
    },
  ];
}

export function createInitialAlerts(): AlertItem[] {
  const now = Date.now();
  return [
    {
      id: 'a1',
      cattleName: 'Nandi',
      type: 'Boundary Breach',
      message: 'Nandi crossed the eastern boundary',
      time: new Date(now - 12 * 60 * 1000),
      severity: 'High',
      isRead: false,
    },
    {
      id: 'a2',
      cattleName: 'Lakshmi',
      type: 'Low Battery',
      message: 'Battery at 20% - charge recommended',
      time: new Date(now - 2 * 60 * 60 * 1000),
      severity: 'Medium',
      isRead: true,
    },
    {
      id: 'a3',
      cattleName: 'Ganga',
      type: 'High Temperature',
      message: 'Temperature elevated to 39.4°C',
      time: new Date(now - 5 * 60 * 60 * 1000),
      severity: 'Medium',
      isRead: false,
    },
  ];
}

export const INITIAL_BOUNDARIES: VirtualBoundary[] = [
  {
    id: 'b1',
    name: 'North Pasture',
    cows: 2,
    active: true,
    centerLat: 13.3266,
    centerLng: 77.1261,
    radiusMeters: 280,
    color: '#1f5a36',
  },
  {
    id: 'b2',
    name: 'East Boundary',
    cows: 1,
    active: true,
    centerLat: 13.3294,
    centerLng: 77.1282,
    radiusMeters: 220,
    color: '#b24a22',
  },
  {
    id: 'b3',
    name: 'Home Paddock',
    cows: 0,
    active: false,
    centerLat: 13.3254,
    centerLng: 77.1249,
    radiusMeters: 180,
    color: '#6a7160',
  },
];

export const INITIAL_SETTINGS: AppSettings = {
  pushNotifications: true,
  updateIntervalMinutes: 5,
  lowBatteryAlert: true,
};
