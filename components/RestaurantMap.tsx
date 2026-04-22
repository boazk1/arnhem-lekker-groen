"use client";

import { useEffect, useState, useMemo } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import { restaurants, Restaurant } from "@/lib/restaurants";
import { MapPin } from "lucide-react";
import "leaflet/dist/leaflet.css";

const createCustomIcon = (isActive: boolean) => {
  const color = isActive ? "#2d5c27" : "#4a8c3f";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="36" height="44" viewBox="0 0 36 44">
    <path d="M18 0C8.059 0 0 8.059 0 18c0 13.5 18 26 18 26s18-12.5 18-26C36 8.059 27.941 0 18 0z" fill="${color}"/>
    <circle cx="18" cy="16" r="6" fill="white" opacity="0.9"/>
  </svg>`;
  return L.divIcon({
    html: svg,
    className: "custom-marker",
    iconSize: [36, 44],
    iconAnchor: [18, 44],
    popupAnchor: [0, -44],
  });
};

function FlyToMarker({ restaurant }: { restaurant: Restaurant | null }) {
  const map = useMap();
  useEffect(() => {
    if (restaurant) {
      map.flyTo([restaurant.lat, restaurant.lng], 16, { duration: 1.5 });
    }
  }, [restaurant, map]);
  return null;
}

export default function RestaurantMap() {
  const [mounted, setMounted] = useState(false);
  const [active, setActive] = useState<Restaurant | null>(null);

  useEffect(() => { setMounted(true); }, []);

  const defaultIcon = useMemo(() => createCustomIcon(false), []);
  const activeIcon = useMemo(() => createCustomIcon(true), []);

  if (!mounted) {
    return (
      <div className="w-full h-[500px] rounded-2xl bg-green-100/50 animate-pulse flex items-center justify-center">
        <MapPin className="w-8 h-8 text-green-400/40 animate-bounce" />
      </div>
    );
  }

  return (
    <div className="relative w-full h-[500px] rounded-2xl overflow-hidden border border-green-200/50 shadow-xl shadow-green-900/5">
      <MapContainer
        center={[51.9825, 5.9050]}
        zoom={13}
        scrollWheelZoom={false}
        style={{ height: "100%", width: "100%" }}
        zoomControl={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
        />
        <FlyToMarker restaurant={active} />
        {restaurants.map((r) => (
          <Marker
            key={r.id}
            position={[r.lat, r.lng]}
            icon={active?.id === r.id ? activeIcon : defaultIcon}
            eventHandlers={{ click: () => setActive(r) }}
          >
            <Popup>
              <div className="p-4 min-w-[200px]">
                <h3 className="font-sans font-semibold text-base text-green-900 mb-1">{r.name}</h3>
                <p className="font-mono text-xs text-text-muted mb-2">{r.address}, Arnhem</p>
                {r.category && (
                  <span className="inline-flex px-2 py-0.5 rounded-full bg-green-100 font-mono text-[10px] tracking-wider uppercase text-green-700">
                    {r.category}
                  </span>
                )}
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
