import { AlertItem, AppSettings, Cattle, VirtualBoundary } from '../types';

export function createInitialCattle(): Cattle[] {
  const now = Date.now();
  return [
    {
      id: 'c1',
      name: 'Lakshmi',
      tag: 'GOP-001',
      latitude: 12.9716,
      longitude: 77.5946,
      battery: 85,
      temperature: 38.5,
      activity: 'Grazing',
      status: 'Safe',
      lastSeen: new Date(now - 3 * 60 * 1000),
      history: [
        { lat: 12.9716, lng: 77.5946, time: '3m ago', note: 'Grazing inside North Pasture' },
        { lat: 12.9712, lng: 77.5941, time: '18m ago', note: 'Moved toward water trough' },
        { lat: 12.9708, lng: 77.5935, time: '45m ago', note: 'Morning grazing' },
      ],
    },
    {
      id: 'c2',
      name: 'Nandi',
      tag: 'GOP-002',
      latitude: 12.9750,
      longitude: 77.6000,
      battery: 62,
      temperature: 39.1,
      activity: 'Resting',
      status: 'Alert',
      lastSeen: new Date(now - 1 * 60 * 1000),
      history: [
        { lat: 12.9750, lng: 77.6000, time: '1m ago', note: 'Outside East Boundary — buzzer triggered' },
        { lat: 12.9744, lng: 77.5988, time: '12m ago', note: 'Crossed eastern geofence' },
        { lat: 12.9732, lng: 77.5965, time: '35m ago', note: 'Walking east' },
      ],
    },
    {
      id: 'c3',
      name: 'Kamadhenu',
      tag: 'GOP-003',
      latitude: 12.9680,
      longitude: 77.5900,
      battery: 91,
      temperature: 38.2,
      activity: 'Walking',
      status: 'Safe',
      lastSeen: new Date(now - 8 * 60 * 1000),
      history: [
        { lat: 12.9680, lng: 77.5900, time: '8m ago', note: 'Walking in South-West ridge' },
        { lat: 12.9685, lng: 77.5908, time: '25m ago', note: 'Grazing near shade trees' },
        { lat: 12.9690, lng: 77.5914, time: '50m ago', note: 'Normal activity' },
      ],
    },
    {
      id: 'c4',
      name: 'Ganga',
      tag: 'GOP-004',
      latitude: 12.9800,
      longitude: 77.5850,
      battery: 44,
      temperature: 38.8,
      activity: 'Grazing',
      status: 'Safe',
      lastSeen: new Date(now - 15 * 60 * 1000),
      history: [
        { lat: 12.9800, lng: 77.5850, time: '15m ago', note: 'Grazing in North Pasture' },
        { lat: 12.9794, lng: 77.5858, time: '30m ago', note: 'Temperature normalized' },
        { lat: 12.9789, lng: 77.5863, time: '1h ago', note: 'Resting' },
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
    centerLat: 12.9765,
    centerLng: 77.5895,
    radiusMeters: 650,
    color: '#2E7D32',
  },
  {
    id: 'b2',
    name: 'East Boundary',
    cows: 1,
    active: true,
    centerLat: 12.9735,
    centerLng: 77.5965,
    radiusMeters: 480,
    color: '#1565C0',
  },
  {
    id: 'b3',
    name: 'Home Paddock',
    cows: 0,
    active: false,
    centerLat: 12.9685,
    centerLng: 77.5915,
    radiusMeters: 400,
    color: '#6A1B9A',
  },
];

export const INITIAL_SETTINGS: AppSettings = {
  pushNotifications: true,
  updateIntervalMinutes: 5,
  lowBatteryAlert: true,
};
