import React, { useEffect, useRef, useState } from "react";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";

type Vessel = { id: string; name: string; status: "match" | "dark"; lat: number; lon: number };

interface Props {
  vessels: Vessel[];
  selectedId?: string | null;
}

export default function MapView({ vessels, selectedId }: Props) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<mapboxgl.Map | null>(null);
  const markersRef = useRef<Record<string, mapboxgl.Marker>>({});
  const [token, setToken] = useState<string>(() => localStorage.getItem("mapbox_token") || "");

  const formatCoord = (lat: number, lon: number) => {
    const ns = lat >= 0 ? "N" : "S";
    const ew = lon >= 0 ? "E" : "W";
    const alat = Math.abs(lat).toFixed(5);
    const alon = Math.abs(lon).toFixed(5);
    return `LAT ${alat}°${ns}  LON ${alon}°${ew}`;
  };

  useEffect(() => {
    if (!token) return;
    if (!containerRef.current) return;
    if (mapRef.current) return;

    mapboxgl.accessToken = token;
    mapRef.current = new mapboxgl.Map({
      container: containerRef.current,
      style: "mapbox://styles/mapbox/dark-v11",
      projection: "globe",
      zoom: 2,
      center: [0, 10],
      pitch: 45,
    });

    mapRef.current.addControl(new mapboxgl.NavigationControl({ visualizePitch: true }), "top-right");
    mapRef.current.scrollZoom.disable();
    mapRef.current.on("style.load", () => {
      mapRef.current?.setFog({ color: "rgb(10, 10, 12)", "high-color": "rgb(60, 60, 70)", "horizon-blend": 0.2 });
    });

    return () => {
      mapRef.current?.remove();
      mapRef.current = null;
      markersRef.current = {};
    };
  }, [token]);

  useEffect(() => {
    if (!mapRef.current) return;

    // remove markers no longer present
    Object.keys(markersRef.current).forEach((id) => {
      if (!vessels.find((v) => v.id === id)) {
        markersRef.current[id].remove();
        delete markersRef.current[id];
      }
    });

    vessels.forEach((v) => {
      // Recreate marker to reflect selected state
      const existing = markersRef.current[v.id];
      if (existing) {
        existing.remove();
        delete markersRef.current[v.id];
      }

      const el = document.createElement("div");
      el.className = "group relative";
      const coordText = formatCoord(v.lat, v.lon);
      el.innerHTML = `
        <span class="absolute -translate-x-1/2 -translate-y-1/2 block h-3 w-3 rounded-full bg-[hsl(var(--primary))] shadow" style="left:50%;top:50%"></span>
        ${selectedId === v.id ? '<span class="absolute -translate-x-1/2 -translate-y-1/2 h-12 w-12 rounded-full bg-[hsl(var(--primary))/0.25] animate-ping" style="left:50%;top:50%"></span>' : ''}
        ${selectedId === v.id ? '<div class="absolute left-1/2 top-[calc(50%+14px)] -translate-x-1/2 whitespace-nowrap rounded border border-sidebar-border bg-sidebar/80 px-2 py-1 text-[10px] text-sidebar-foreground retro-text shadow-sm">' + coordText + '</div>' : ''}
      `;
      const marker = new mapboxgl.Marker({ element: el, anchor: "center" })
        .setLngLat([v.lon, v.lat])
        .addTo(mapRef.current!);
      markersRef.current[v.id] = marker;
    });
  }, [vessels, selectedId]);

  useEffect(() => {
    if (!mapRef.current || !selectedId) return;
    const v = vessels.find((x) => x.id === selectedId);
    if (!v) return;
    mapRef.current.easeTo({ center: [v.lon, v.lat], zoom: 6, duration: 800 });
  }, [selectedId, vessels]);

  const handleSaveToken = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const t = String(data.get("token") || "");
    setToken(t);
    if (t) localStorage.setItem("mapbox_token", t);
  };

  return (
    <section aria-label="Map View" className="relative h-full w-full">
      {!token && (
        <div className="absolute z-10 left-4 top-4 max-w-sm rounded-md border border-sidebar-border bg-sidebar p-3">
          <p className="text-xs text-muted-foreground">
            Enter your Mapbox public token to enable the radar map. Get a token from mapbox.com (Tokens).
          </p>
          <form onSubmit={handleSaveToken} className="mt-2 flex gap-2">
            <input
              name="token"
              placeholder="pk.eyJ..."
              className="flex-1 rounded-md border border-sidebar-border bg-background px-2 py-1 text-xs"
              aria-label="Mapbox public token"
            />
            <button type="submit" className="rounded-md border border-sidebar-border bg-background px-2 text-xs">
              Save
            </button>
          </form>
        </div>
      )}
      <div ref={containerRef} className="absolute inset-0 rounded-lg border border-dashed border-sidebar-border/80" />
    </section>
  );
}
