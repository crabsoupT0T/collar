import React, { useEffect, useState } from 'react';
import { Circle, MapContainer, Marker, TileLayer, Tooltip, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Cattle, VirtualBoundary } from '../types';
import { FARM } from '../data/mockData';

interface LiveMapProps {
  cattle: Cattle[];
  boundaries: VirtualBoundary[];
  selectedCattleId: string;
  onSelectCattle: (cattle: Cattle) => void;
}

const STREETS = 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png';
const SATELLITE =
  'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}';

function cowIcon(alert: boolean, selected: boolean) {
  const fill = alert ? '#ea580c' : '#2E7D32';
  const ring = selected ? '0 0 0 3px #14532d,' : '';
  return L.divIcon({
    className: '',
    iconSize: [28, 28],
    iconAnchor: [14, 14],
    html: `<span style="display:block;width:28px;height:28px;border-radius:999px;background:${fill};border:2px solid white;box-shadow:${ring}0 1px 4px rgba(0,0,0,.35)"></span>`,
  });
}

function youIcon() {
  return L.divIcon({
    className: '',
    iconSize: [16, 16],
    iconAnchor: [8, 8],
    html: '<span style="display:block;width:16px;height:16px;border-radius:999px;background:#1d4e89;box-shadow:0 0 0 6px rgba(29,78,137,.28)"></span>',
  });
}

function FitView({ cattle }: { cattle: Cattle[] }) {
  const map = useMap();
  useEffect(() => {
    const points: [number, number][] = [
      [FARM.latitude, FARM.longitude],
      ...cattle.map((c) => [c.latitude, c.longitude] as [number, number]),
    ];
    map.fitBounds(L.latLngBounds(points).pad(0.35), { animate: false });
  }, [cattle, map]);
  return null;
}

export const LiveMap: React.FC<LiveMapProps> = ({
  cattle,
  boundaries,
  selectedCattleId,
  onSelectCattle,
}) => {
  const [satellite, setSatellite] = useState(false);

  return (
    <div className="relative w-full h-80 rounded-2xl border border-green-200 overflow-hidden">
      <MapContainer
        center={[FARM.latitude, FARM.longitude]}
        zoom={15}
        scrollWheelZoom
        className="h-full w-full"
      >
        <TileLayer
          key={satellite ? 'sat' : 'streets'}
          attribution={
            satellite
              ? '&copy; Esri'
              : '&copy; OpenStreetMap &copy; CARTO'
          }
          url={satellite ? SATELLITE : STREETS}
        />
        <FitView cattle={cattle} />
        {boundaries
          .filter((b) => b.active)
          .map((b: VirtualBoundary) => (
            <Circle
              key={b.id}
              center={[b.centerLat, b.centerLng]}
              radius={b.radiusMeters}
              pathOptions={{ color: b.color, weight: 2, dashArray: '6 5', fillOpacity: 0.08 }}
            />
          ))}
        <Marker position={[FARM.latitude, FARM.longitude]} icon={youIcon()}>
          <Tooltip permanent direction="bottom" offset={[0, 8]}>
            You
          </Tooltip>
        </Marker>
        {cattle.map((cow) => (
          <Marker
            key={cow.id}
            position={[cow.latitude, cow.longitude]}
            icon={cowIcon(cow.status === 'Alert', cow.id === selectedCattleId)}
            eventHandlers={{ click: () => onSelectCattle(cow) }}
          >
            <Tooltip permanent direction="top" offset={[0, -8]}>
              {cow.name}
            </Tooltip>
          </Marker>
        ))}
      </MapContainer>
      <div className="absolute top-3 right-3 z-[500] flex overflow-hidden rounded-lg border border-green-200 bg-white text-xs shadow-sm">
        <button
          type="button"
          onClick={() => setSatellite(false)}
          className={`px-3 py-2 ${satellite ? 'text-gray-500' : 'bg-[#2E7D32] text-white'}`}
        >
          Map
        </button>
        <button
          type="button"
          onClick={() => setSatellite(true)}
          className={`px-3 py-2 ${satellite ? 'bg-[#2E7D32] text-white' : 'text-gray-500'}`}
        >
          Satellite
        </button>
      </div>
    </div>
  );
};
