import React from 'react';
import { Cattle, VirtualBoundary } from '../types';

interface LiveMapProps {
  cattle: Cattle[];
  boundaries: VirtualBoundary[];
  selectedCattleId: string;
  onSelectCattle: (cattle: Cattle) => void;
}

const MIN_LAT = 12.9655;
const MAX_LAT = 12.9825;
const MIN_LNG = 77.5820;
const MAX_LNG = 77.6030;

function project(lat: number, lng: number) {
  const x = ((lng - MIN_LNG) / (MAX_LNG - MIN_LNG)) * 100;
  const y = (1 - (lat - MIN_LAT) / (MAX_LAT - MIN_LAT)) * 100;
  return {
    x: Math.min(94, Math.max(6, x)),
    y: Math.min(90, Math.max(10, y)),
  };
}

export const LiveMap: React.FC<LiveMapProps> = ({
  cattle,
  boundaries,
  selectedCattleId,
  onSelectCattle,
}) => {
  return (
    <div className="relative w-full h-64 sm:h-72 rounded-2xl border border-green-200 bg-[#e8f5e9] overflow-hidden select-none">
      {/* Subtle topographic grid */}
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full"
      >
        <defs>
          <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
            <path
              d="M 10 0 L 0 0 0 10"
              fill="none"
              stroke="rgba(46, 125, 50, 0.08)"
              strokeWidth="0.3"
            />
          </pattern>
        </defs>
        <rect width="100" height="100" fill="url(#grid)" />

        {/* Terrain contour accents */}
        <path
          d="M 0 32 Q 30 24, 58 35 T 100 28"
          fill="none"
          stroke="rgba(46, 125, 50, 0.12)"
          strokeWidth="0.5"
        />
        <path
          d="M 0 72 Q 40 60, 70 74 T 100 66"
          fill="none"
          stroke="rgba(46, 125, 50, 0.12)"
          strokeWidth="0.5"
        />

        {/* Active Virtual Geofence Boundaries */}
        {boundaries
          .filter((b) => b.active)
          .map((b) => {
            const center = project(b.centerLat, b.centerLng);
            const r = Math.min(28, Math.max(10, b.radiusMeters / 26));
            return (
              <g key={b.id}>
                <circle
                  cx={center.x}
                  cy={center.y}
                  r={r}
                  fill={b.color}
                  fillOpacity="0.10"
                  stroke={b.color}
                  strokeOpacity="0.65"
                  strokeWidth="0.7"
                  strokeDasharray="2 1.5"
                />
                <text
                  x={center.x}
                  y={Math.max(7, center.y - r + 4)}
                  textAnchor="middle"
                  fontSize="3.2"
                  fontWeight="600"
                  fill={b.color}
                >
                  {b.name}
                </text>
              </g>
            );
          })}
      </svg>

      {/* Cattle Markers */}
      {cattle.map((cow) => {
        const pos = project(cow.latitude, cow.longitude);
        const isAlert = cow.status === 'Alert';
        const isSelected = cow.id === selectedCattleId;

        return (
          <button
            key={cow.id}
            type="button"
            onClick={() => onSelectCattle(cow)}
            style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
            className="absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer focus:outline-none z-10"
            title={`${cow.name} (${cow.tag}) — ${cow.status}`}
          >
            {isAlert && (
              <span className="absolute inset-0 -m-1.5 rounded-full bg-orange-400/40 animate-ping" />
            )}
            {isSelected && (
              <span className="absolute inset-0 -m-2 rounded-full border-2 border-[#2E7D32]" />
            )}
            <span
              className={`relative flex items-center justify-center w-8 h-8 rounded-full text-xs font-bold shadow-md border-2 border-white transition-transform group-hover:scale-110 ${
                isAlert
                  ? 'bg-orange-500 text-white'
                  : 'bg-[#2E7D32] text-white'
              }`}
            >
              {cow.name[0]}
            </span>
            <span className="mt-0.5 block px-1.5 py-0.5 rounded bg-white/95 text-[10px] font-semibold text-gray-800 shadow-sm whitespace-nowrap">
              {cow.name}
            </span>
          </button>
        );
      })}

      {/* Map legend */}
      <div className="absolute bottom-2.5 left-3 flex items-center gap-3 bg-white/90 backdrop-blur-xs px-2.5 py-1 rounded-lg text-[11px] text-gray-600 shadow-xs">
        <span className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-[#2E7D32]" /> Safe
        </span>
        <span className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-orange-500" /> Alert
        </span>
        <span className="hidden sm:inline text-gray-400">• Tap marker for details</span>
      </div>

      <div className="absolute top-2.5 right-3 bg-white/90 backdrop-blur-xs px-2 py-0.5 rounded-md text-[10px] font-medium text-green-800 border border-green-200">
        Live GPS • {cattle.length} collars
      </div>
    </div>
  );
};
