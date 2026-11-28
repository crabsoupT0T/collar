import React, { useState } from 'react';
import { Fence, Plus, X } from 'lucide-react';
import { VirtualBoundary } from '../types';

interface BoundariesScreenProps {
  boundaries: VirtualBoundary[];
  onToggleBoundary: (id: string) => void;
  onAddBoundary: (name: string, radiusMeters: number) => void;
}

export const BoundariesScreen: React.FC<BoundariesScreenProps> = ({
  boundaries,
  onToggleBoundary,
  onAddBoundary,
}) => {
  const [showModal, setShowModal] = useState(false);
  const [name, setName] = useState('');
  const [radius, setRadius] = useState(500);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onAddBoundary(name.trim(), radius);
    setName('');
    setRadius(500);
    setShowModal(false);
  };

  return (
    <div className="flex flex-col h-full relative">
      <header className="bg-[#2E7D32] text-white px-4 py-3.5 text-center shadow-xs">
        <h1 className="text-lg font-semibold">Virtual Boundaries</h1>
      </header>

      <div className="flex-1 overflow-y-auto p-4 space-y-2.5 pb-24">
        {boundaries.map((b) => (
          <div
            key={b.id}
            className="bg-white border border-gray-200 rounded-xl px-4 py-3.5 flex items-center gap-3.5 shadow-2xs"
          >
            <Fence
              className={`w-6 h-6 shrink-0 ${
                b.active ? 'text-[#2E7D32]' : 'text-gray-400'
              }`}
            />

            <div className="flex-1 min-w-0">
              <div className="font-semibold text-sm text-gray-900">{b.name}</div>
              <div className="text-xs text-gray-500">
                {b.cows} cattle inside • {b.radiusMeters}m radius
              </div>
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={b.active}
              onClick={() => onToggleBoundary(b.id)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer ${
                b.active ? 'bg-[#2E7D32]' : 'bg-gray-300'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  b.active ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        ))}
      </div>

      {/* Floating Action Button */}
      <button
        type="button"
        onClick={() => setShowModal(true)}
        className="absolute bottom-5 right-5 bg-[#2E7D32] hover:bg-[#256628] text-white px-4 py-3 rounded-2xl shadow-lg flex items-center gap-2 text-sm font-semibold transition-colors cursor-pointer"
      >
        <Plus className="w-5 h-5" />
        New Boundary
      </button>

      {/* New Boundary Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-sm p-5 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-gray-900">New Virtual Boundary</h2>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="p-1 text-gray-400 hover:text-gray-600 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreate} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">
                  Boundary Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. South Meadow"
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#2E7D32]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">
                  Radius: {radius} m
                </label>
                <input
                  type="range"
                  min={200}
                  max={1000}
                  step={50}
                  value={radius}
                  onChange={(e) => setRadius(Number(e.target.value))}
                  className="w-full accent-[#2E7D32]"
                />
              </div>

              <div className="flex justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-100 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl text-sm font-semibold bg-[#2E7D32] text-white hover:bg-[#256628] cursor-pointer"
                >
                  Create
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
