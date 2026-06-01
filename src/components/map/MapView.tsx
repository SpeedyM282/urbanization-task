import { useEffect, useRef, useCallback } from 'react';
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMapEvents,
} from 'react-leaflet';
import L from 'leaflet';
import { useStore } from '../../store/useStore';
import type { GeoObject } from '../../types';

// Fix default marker icons
delete (L.Icon.Default.prototype as unknown as Record<string, unknown>)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

const activeIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

const inactiveIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-grey.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

interface MapClickHandlerProps {
  onMapClick?: ((lat: number, lng: number) => void) | null;
}

function MapClickHandler({ onMapClick }: MapClickHandlerProps) {
  useMapEvents({
    click(e) {
      if (onMapClick) {
        onMapClick(e.latlng.lat, e.latlng.lng);
      }
    },
  });
  return null;
}

interface MapViewProps {
  focusedObject?: GeoObject | null;
  pickCallback?: ((lat: number, lng: number) => void) | null;
  onRegisterPick?: (register: (cb: (lat: number, lng: number) => void) => void) => void;
}

export function MapView({ focusedObject, pickCallback }: MapViewProps) {
  const objects = useStore((s) => s.objects);
  const mapRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (focusedObject && mapRef.current) {
      mapRef.current.flyTo([focusedObject.lat, focusedObject.lng], 13, {
        duration: 1,
      });
    }
  }, [focusedObject]);

  const handleMapReady = useCallback((map: L.Map) => {
    mapRef.current = map;
  }, []);

  return (
    <div className={`relative h-full w-full rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700 ${pickCallback ? 'cursor-crosshair ring-2 ring-orange-400' : ''}`}>
      {pickCallback && (
        <div className="absolute left-1/2 top-3 z-[1000] -translate-x-1/2 rounded-full bg-orange-500 px-4 py-1.5 text-xs font-medium text-white shadow-lg">
          📍 Koordinata tanlash uchun xaritada bosing
        </div>
      )}
      <MapContainer
        center={[41.2995, 69.2401]}
        zoom={6}
        style={{ height: '100%', width: '100%' }}
        ref={mapRef as React.RefObject<L.Map>}
        whenReady={() => {
          if (mapRef.current) handleMapReady(mapRef.current);
        }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapClickHandler onMapClick={pickCallback ?? null} />
        {objects.map((obj) => (
          <Marker
            key={obj.id}
            position={[obj.lat, obj.lng]}
            icon={obj.status === 'active' ? activeIcon : inactiveIcon}
          >
            <Popup maxWidth={260}>
              <div className="min-w-[200px] space-y-2 py-1">
                <div className="font-semibold text-gray-900">{obj.name}</div>
                <p className="text-xs text-gray-600">{obj.description}</p>
                <div className="flex items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium ${
                      obj.status === 'active'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        obj.status === 'active' ? 'bg-green-500' : 'bg-gray-400'
                      }`}
                    />
                    {obj.status === 'active' ? 'Aktiv' : 'Nofaol'}
                  </span>
                </div>
                <div className="rounded-md bg-gray-50 px-2 py-1.5 font-mono text-xs text-gray-500">
                  {obj.lat.toFixed(5)}, {obj.lng.toFixed(5)}
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
