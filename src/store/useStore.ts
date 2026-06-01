import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { GeoObject } from '../types';
import { initialObjects } from '../data/initialObjects';

interface AppStore {
  objects: GeoObject[];
  darkMode: boolean;
  addObject: (obj: GeoObject) => void;
  updateObject: (id: string, obj: Partial<GeoObject>) => void;
  deleteObject: (id: string) => void;
  toggleDarkMode: () => void;
}

export const useStore = create<AppStore>()(
  persist(
    (set) => ({
      objects: initialObjects,
      darkMode: false,
      addObject: (obj) =>
        set((state) => ({ objects: [...state.objects, obj] })),
      updateObject: (id, updated) =>
        set((state) => ({
          objects: state.objects.map((o) =>
            o.id === id ? { ...o, ...updated } : o
          ),
        })),
      deleteObject: (id) =>
        set((state) => ({
          objects: state.objects.filter((o) => o.id !== id),
        })),
      toggleDarkMode: () =>
        set((state) => ({ darkMode: !state.darkMode })),
    }),
    { name: 'geo-dashboard-store' }
  )
);
