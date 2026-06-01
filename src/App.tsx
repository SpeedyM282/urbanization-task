import { useEffect, useState } from 'react';
import { Plus, Sun, Moon, Map as MapIcon } from 'lucide-react';
import { StatsCards } from './components/dashboard/StatsCards';
import { ObjectTable } from './components/table/ObjectTable';
import { ObjectForm } from './components/form/ObjectForm';
import { MapView } from './components/map/MapView';
import { useStore } from './store/useStore';
import type { GeoObject } from './types';
import './index.css';

export default function App() {
  const darkMode = useStore((s) => s.darkMode);
  const toggleDarkMode = useStore((s) => s.toggleDarkMode);

  const [showForm, setShowForm] = useState(false);
  const [editTarget, setEditTarget] = useState<GeoObject | null>(null);
  const [focusedObject, setFocusedObject] = useState<GeoObject | null>(null);
  const [showMap, setShowMap] = useState(true);
  const [pickCallback, setPickCallback] = useState<((lat: number, lng: number) => void) | null>(null);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const handleEdit = (obj: GeoObject) => {
    setEditTarget(obj);
    setShowForm(true);
  };

  const handleAdd = () => {
    setEditTarget(null);
    setShowForm(true);
  };

  const handleMapPick = (cb: (lat: number, lng: number) => void) => {
    setShowMap(true);
    setPickCallback(() => (lat: number, lng: number) => {
      cb(lat, lng);
      setPickCallback(null);
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/90 backdrop-blur dark:border-gray-700 dark:bg-gray-800/90">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white shadow">
              <MapIcon className="h-4 w-4" />
            </div>
            <div>
              <h1 className="text-base font-bold leading-none text-gray-900 dark:text-white m-0">
                Geo Dashboard
              </h1>
              <p className="text-xs text-gray-500 dark:text-gray-400 m-0">
                Obyektlar boshqaruvi
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={toggleDarkMode}
              className="rounded-lg border border-gray-300 p-2 text-gray-600 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700"
            >
              {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <button
              onClick={handleAdd}
              className="flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-2 text-xs font-medium text-white shadow hover:bg-blue-700 active:scale-95 transition"
            >
              <Plus className="h-4 w-4" />
              Qo'shish
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-5 px-4 py-5 sm:px-6">
        <StatsCards />

        <div className="flex flex-col gap-5">
          {showMap && (
            <div className="map-wrapper h-[420px] lg:h-[520px]">
              <MapView
                focusedObject={focusedObject}
                pickCallback={pickCallback}
              />
            </div>
          )}

          <ObjectTable
            onEdit={handleEdit}
            onFocus={(obj) => {
              setFocusedObject(obj);
              setShowMap(true);
            }}
          />
        </div>
      </main>

      {showForm && (
        <ObjectForm
          editTarget={editTarget}
          onClose={() => {
            setShowForm(false);
            setEditTarget(null);
          }}
          onMapPick={handleMapPick}
        />
      )}
    </div>
  );
}
