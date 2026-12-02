"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Plane,
  MapPin,
  Navigation,
  ExternalLink,
  Layers,
  Compass,
  CheckCircle2,
} from "lucide-react";

interface Waypoint {
  name: string;
  lat: number;
  lng: number;
  area?: string;
  order?: number;
}

interface InteractiveMapProps {
  originLat?: number;
  originLng?: number;
  originName?: string;
  destinationLat?: number;
  destinationLng?: number;
  destinationName?: string;
  waypoints?: Waypoint[];
  height?: string;
  showRoute?: boolean;
}

export default function InteractiveMap({
  originLat = 17.2403,
  originLng = 78.4294,
  originName = "RGIA Hyderabad (Pillar 14)",
  destinationLat = 17.4401,
  destinationLng = 78.3489,
  destinationName = "Gachibowli, Hyderabad",
  waypoints = [],
  height = "380px",
  showRoute = true,
}: InteractiveMapProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const [mapMode, setMapMode] = useState<"GOOGLE" | "VECTOR">("GOOGLE");
  const [googleMapType, setGoogleMapType] = useState<"m" | "k">("m"); // 'm' for standard roadmap, 'k' for satellite
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  // Leaflet map initialization for VECTOR mode
  useEffect(() => {
    if (!isClient || mapMode !== "VECTOR" || !mapContainerRef.current) return;

    let mapInstance: any = null;

    import("leaflet").then((L) => {
      if (!mapContainerRef.current) return;

      if ((mapContainerRef.current as any)._leaflet_id) {
        return;
      }

      const centerLat = (originLat + destinationLat) / 2;
      const centerLng = (originLng + destinationLng) / 2;

      mapInstance = L.map(mapContainerRef.current).setView([centerLat, centerLng], 11);

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        maxZoom: 18,
      }).addTo(mapInstance);

      // Airport Marker
      const airportIcon = L.divIcon({
        className: "custom-airport-pin",
        html: `
          <div style="position: relative; width: 38px; height: 38px; display: flex; align-items: center; justify-content: center;">
            <div style="position: absolute; inset: 0; border-radius: 50%; background: rgba(247, 201, 72, 0.25); animation: pulse-ring-glow 2.5s ease-in-out infinite;"></div>
            <div style="background-color: #070b12; color: #f7c948; width: 34px; height: 34px; border-radius: 50%; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 15px rgba(0,0,0,0.5); border: 2px solid #f7c948; font-size: 15px; position: relative; z-index: 2;">
              ✈️
            </div>
          </div>
        `,
        iconSize: [38, 38],
        iconAnchor: [19, 19],
      });

      L.marker([originLat, originLng], { icon: airportIcon })
        .addTo(mapInstance)
        .bindPopup(`<b>Pickup:</b> ${originName}`)
        .openPopup();

      // Destination Marker
      const destIcon = L.divIcon({
        className: "custom-dest-pin",
        html: `
          <div style="position: relative; width: 36px; height: 36px; display: flex; align-items: center; justify-content: center;">
            <div style="position: absolute; inset: 0; border-radius: 50%; background: rgba(52, 211, 153, 0.25); animation: pulse-ring-glow 2.5s ease-in-out infinite;"></div>
            <div style="background-color: #070b12; color: #34d399; width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 15px rgba(0,0,0,0.5); border: 2px solid #34d399; font-size: 14px; position: relative; z-index: 2;">
              📍
            </div>
          </div>
        `,
        iconSize: [36, 36],
        iconAnchor: [18, 18],
      });

      L.marker([destinationLat, destinationLng], { icon: destIcon })
        .addTo(mapInstance)
        .bindPopup(`<b>Destination:</b> ${destinationName}`);

      const routePoints: [number, number][] = [[originLat, originLng]];

      if (waypoints && waypoints.length > 0) {
        waypoints.forEach((wp, index) => {
          const wpIcon = L.divIcon({
            className: "custom-wp-pin",
            html: `
              <div style="background-color: #070b12; color: #7cc4ff; width: 28px; height: 28px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: bold; border: 2px solid #7cc4ff; box-shadow: 0 2px 10px rgba(0,0,0,0.4);">
                ${index + 1}
              </div>
            `,
            iconSize: [28, 28],
            iconAnchor: [14, 14],
          });

          L.marker([wp.lat, wp.lng], { icon: wpIcon })
            .addTo(mapInstance)
            .bindPopup(`<b>Stop ${index + 1}:</b> ${wp.name} (${wp.area || ""})`);

          routePoints.push([wp.lat, wp.lng]);
        });
      }

      routePoints.push([destinationLat, destinationLng]);

      if (showRoute) {
        // Glowing base line
        L.polyline(routePoints, {
          color: "#f7c948",
          weight: 6,
          opacity: 0.35,
        }).addTo(mapInstance);

        // Animated dashed primary path
        const polyline = L.polyline(routePoints, {
          color: "#f7c948",
          weight: 4,
          opacity: 0.95,
          className: "animated-route-path",
        }).addTo(mapInstance);

        mapInstance.fitBounds(polyline.getBounds(), { padding: [40, 40] });
      }
    });

    return () => {
      if (mapInstance) {
        mapInstance.remove();
      }
    };
  }, [
    isClient,
    mapMode,
    originLat,
    originLng,
    originName,
    destinationLat,
    destinationLng,
    destinationName,
    waypoints,
    showRoute,
  ]);

  // Construct direct Google Maps navigation URL
  const googleMapsDirectionsUrl = `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(
    "Rajiv Gandhi International Airport, Shamshabad, Hyderabad"
  )}&destination=${encodeURIComponent(destinationName)}&travelmode=driving`;

  // Construct high-fidelity Google Maps responsive embed URL
  const googleMapsEmbedUrl = `https://maps.google.com/maps?q=${destinationLat},${destinationLng}&t=${googleMapType}&z=12&ie=UTF8&iwloc=&output=embed`;

  return (
    <div className="relative w-full rounded-2xl overflow-hidden border border-[#f7c948]/20 shadow-[0_16px_40px_rgba(0,0,0,0.6)] bg-[#070b12] animate-page-enter">
      {/* Top Controls Bar */}
      <div className="absolute top-3 left-3 right-3 z-[400] flex flex-wrap items-center justify-between gap-2 pointer-events-none">
        {/* Status Badge */}
        <div className="pointer-events-auto bg-[#090e17]/95 backdrop-blur-md px-3 py-1.5 rounded-xl border border-[#f7c948]/25 shadow-lg flex items-center gap-2 text-xs font-semibold text-[#f5f7fa]">
          <div className="w-2 h-2 rounded-full bg-[#34d399] animate-pulse" />
          <span className="font-mono">RGIA ➔ {destinationName.split(",")[0]}</span>
        </div>

        {/* View Switcher & Actions */}
        <div className="pointer-events-auto flex items-center gap-1.5 bg-[#090e17]/95 backdrop-blur-md p-1 rounded-xl border border-[#f7c948]/25 shadow-lg text-xs">
          <button
            type="button"
            onClick={() => setMapMode("GOOGLE")}
            className={`interactive-btn px-2.5 py-1 rounded-lg font-bold transition flex items-center gap-1 ${
              mapMode === "GOOGLE"
                ? "bg-[#f7c948] text-[#081218] shadow-sm"
                : "text-[#9aa8ba] hover:text-[#f5f7fa]"
            }`}
          >
            <span>Google Maps</span>
          </button>

          <button
            type="button"
            onClick={() => setMapMode("VECTOR")}
            className={`interactive-btn px-2.5 py-1 rounded-lg font-bold transition flex items-center gap-1 ${
              mapMode === "VECTOR"
                ? "bg-[#f7c948] text-[#081218] shadow-sm"
                : "text-[#9aa8ba] hover:text-[#f5f7fa]"
            }`}
          >
            <span>Vector View</span>
          </button>

          {mapMode === "GOOGLE" && (
            <button
              type="button"
              onClick={() => setGoogleMapType(googleMapType === "m" ? "k" : "m")}
              className="interactive-btn px-2 py-1 rounded-lg text-[#9aa8ba] hover:text-[#f5f7fa] hover:bg-white/5 transition"
              title="Toggle Satellite Imagery"
            >
              {googleMapType === "m" ? "Satellite" : "Roadmap"}
            </button>
          )}

          <a
            href={googleMapsDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="interactive-btn px-2.5 py-1 rounded-lg bg-[#34d399] hover:bg-[#4ade80] text-[#081218] font-bold transition flex items-center gap-1 ml-1 shadow-sm"
            title="Open in Google Maps Mobile App or Browser"
          >
            <span>Directions</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>

      {/* Map Body with Smooth Fade Transition */}
      {mapMode === "GOOGLE" ? (
        <div style={{ height }} className="w-full relative transition-opacity duration-300">
          <iframe
            title="Google Maps Location & Route"
            width="100%"
            height="100%"
            src={googleMapsEmbedUrl}
            className="border-0 w-full h-full"
            loading="lazy"
            allowFullScreen
          />
        </div>
      ) : (
        <div
          ref={mapContainerRef}
          style={{ height }}
          className="w-full bg-[#0b1220] transition-opacity duration-300"
        />
      )}

      {/* Bottom Info Bar Overlay */}
      <div className="absolute bottom-3 left-3 right-3 z-[400] flex flex-wrap items-center justify-between gap-2 pointer-events-none">
        <div className="pointer-events-auto bg-[#090e17]/95 backdrop-blur-md px-3.5 py-1.5 rounded-xl border border-[#f7c948]/25 shadow-lg flex items-center gap-3 text-xs text-[#9aa8ba]">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#f7c948] inline-block shadow-[0_0_8px_#f7c948]" />
            <span className="font-semibold text-[#f5f7fa]">ORR Expressway Corridor</span>
          </div>
          <span className="hidden sm:inline text-slate-600">•</span>
          <span className="hidden sm:inline font-mono text-[11px]">Pillar 14 Pickup (Terminal 1)</span>
        </div>

        <a
          href={googleMapsDirectionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="interactive-btn pointer-events-auto bg-[#f7c948] hover:bg-[#ffd76a] text-[#081218] font-black px-3.5 py-1.5 rounded-xl shadow-[0_4px_16px_rgba(247,201,72,0.3)] text-xs flex items-center gap-1.5 transition"
        >
          <Navigation className="w-3.5 h-3.5 text-[#081218]" />
          <span>Launch GPS Navigation</span>
        </a>
      </div>
    </div>
  );
}
