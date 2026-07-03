import { useEffect } from "react";
import L from "leaflet";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import type { User } from "../types/user";

// Fix Leaflet default marker icons broken by Vite's asset handling
delete (L.Icon.Default.prototype as unknown as Record<string, unknown>)
  ._getIconUrl;
L.Icon.Default.mergeOptions({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

interface UserDetailModalProps {
  user: User;
  onClose: () => void;
}

const LABELS: Record<string, string> = {
  id: "ID",
  name: "Name",
  zipcode: "Zip Code",
  latitude: "Latitude",
  longitude: "Longitude",
  timezone: "Timezone (UTC offset ms)",
  createdAt: "Created",
  updatedAt: "Updated",
};

function formatValue(key: string, value: unknown): string {
  if (value === null || value === undefined) return "—";
  if (
    (key === "createdAt" || key === "updatedAt") &&
    typeof value === "string"
  ) {
    return new Date(value).toLocaleString();
  }
  return String(value);
}

export default function UserDetailModal({
  user,
  onClose,
}: UserDetailModalProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const hasLocation =
    user.latitude != null &&
    user.longitude != null &&
    !(user.latitude === 0 && user.longitude === 0);

  const entries = Object.entries(user) as [string, unknown][];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-xl w-full max-w-md mx-4 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="text-base font-semibold text-gray-800">{user.name}</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors text-xl leading-none"
            aria-label="Close"
          >
            &times;
          </button>
        </div>

        {hasLocation && (
          <MapContainer
            center={[user.latitude!, user.longitude!]}
            zoom={13}
            scrollWheelZoom={false}
            style={{ height: "200px", width: "100%", zIndex: 0 }}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <Marker position={[user.latitude!, user.longitude!]}>
              <Popup>{user.name}</Popup>
            </Marker>
          </MapContainer>
        )}

        <dl className="divide-y divide-gray-100 px-6 py-2 max-h-[40vh] overflow-y-auto">
          {entries.map(([key, value]) => (
            <div key={key} className="py-3 grid grid-cols-2 gap-2">
              <dt className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                {LABELS[key] ?? key}
              </dt>
              <dd className="text-sm text-gray-800 text-right break-all">
                {formatValue(key, value)}
              </dd>
            </div>
          ))}
        </dl>

        <div className="px-6 py-4 border-t border-gray-100 text-right">
          <button
            onClick={onClose}
            className="bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-medium px-4 py-2 rounded-lg transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
