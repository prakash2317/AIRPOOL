"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import InteractiveMap from "@/components/map/InteractiveMap";
import {
  MapPin,
  Search,
  Navigation,
  Clock,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  Sliders,
  DollarSign,
  TrendingDown,
} from "lucide-react";
import { INITIAL_DESTINATIONS, RGIA_COORDINATES } from "@/lib/db/mock-data";

function DestinationSelectionContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const flightNumber = searchParams.get("flight") || "6E 532";
  const arrivalTime = searchParams.get("time") || "10:00 AM";
  const passengers = searchParams.get("passengers") || "1";

  const [destinations] = useState(INITIAL_DESTINATIONS);
  const [selectedDestId, setSelectedDestId] = useState("dest-gachibowli");
  const [searchQuery, setSearchQuery] = useState("");
  const [customAddress, setCustomAddress] = useState("");
  const [maxDetour, setMaxDetour] = useState(15);
  const [preferredWindow, setPreferredWindow] = useState("Immediate (Within 20 mins of landing)");

  const selectedDestination =
    destinations.find((d) => d.id === selectedDestId) || destinations[0];

  const filteredDestinations = destinations.filter(
    (d) =>
      d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.areaName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.popularLandmark.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleContinue = () => {
    // Save to localStorage
    const destinationData = {
      ...selectedDestination,
      customAddress: customAddress || selectedDestination.address,
      maxDetour,
      preferredWindow,
    };
    localStorage.setItem(
      "airpool_destination_booking",
      JSON.stringify(destinationData)
    );
    localStorage.removeItem("airportpool_destination_booking");

    // Proceed to Step 3: SmartMatch AI
    router.push(
      `/book/matching?flight=${encodeURIComponent(
        flightNumber
      )}&time=${encodeURIComponent(
        arrivalTime
      )}&dest=${encodeURIComponent(selectedDestId)}&passengers=${passengers}`
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#070b12]">
      <Navbar />

      <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-page-enter">
        <div className="flex items-center justify-between max-w-md mx-auto mb-8">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-[#34d399] text-[#081218] font-bold text-xs flex items-center justify-center shadow-[0_0_12px_rgba(52,211,153,0.35)]">
              ✓
            </span>
            <span className="text-xs font-semibold text-slate-300">Flight</span>
          </div>
          <div className="flex-1 h-0.5 bg-[#f7c948]/30 mx-3" />
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-[#f7c948] text-[#081218] font-bold text-xs flex items-center justify-center shadow-[0_0_16px_rgba(247,201,72,0.4)]">
              2
            </span>
            <span className="text-xs font-bold text-[#f7c948]">Destination</span>
          </div>
          <div className="flex-1 h-0.5 bg-[#f7c948]/20 mx-3" />
          <div className="flex items-center gap-2 opacity-50">
            <span className="w-8 h-8 rounded-full bg-[#182230] text-slate-400 font-bold text-xs flex items-center justify-center">
              3
            </span>
            <span className="text-xs font-semibold text-slate-400">SmartMatch</span>
          </div>
          <div className="flex-1 h-0.5 bg-[#f7c948]/20 mx-3" />
          <div className="flex items-center gap-2 opacity-50">
            <span className="w-8 h-8 rounded-full bg-[#182230] text-slate-400 font-bold text-xs flex items-center justify-center">
              4
            </span>
            <span className="text-xs font-semibold text-slate-400">Confirm</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 space-y-6">
            <div className="aviation-card rounded-3xl p-6 sm:p-8 space-y-6 animate-card-enter">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f7c948]/10 text-[#f7c948] text-xs font-semibold mb-2 border border-[#f7c948]/20">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Step 2 of 4 • Select Drop-off</span>
                </div>
                <h1 className="text-2xl font-extrabold text-[#f5f7fa]">
                  Where in Hyderabad are you heading?
                </h1>
                <p className="text-xs text-[#9aa8ba] mt-1">
                  Our algorithm matches passengers traveling along the same expressway corridors from Rajiv Gandhi International Airport.
                </p>
              </div>

              {/* Search Box */}
              <div className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search destination or landmark (e.g. DLF Cybercity, Inorbit, Cyber Towers)"
                  className="w-full pl-10 pr-4 py-3 bg-[#0f1722] border border-[#f7c948]/20 rounded-2xl text-sm text-[#f5f7fa] placeholder:text-[#8c98ab] focus:ring-2 focus:ring-[#f7c948] focus:outline-none transition"
                />
                <Search className="w-4 h-4 text-[#9aa8ba] absolute left-3.5 top-3.5 pointer-events-none" />
              </div>

              {/* Google Maps Quick Landmarks */}
              <div className="flex flex-wrap gap-1.5 items-center text-[11px]">
                <span className="font-bold text-[#9aa8ba] uppercase tracking-wider text-[10px]">
                  Corridor Presets:
                </span>
                {[
                  { id: "dest-gachibowli", name: "DLF Cybercity", addr: "DLF Cybercity, Gachibowli" },
                  { id: "dest-madhapur", name: "Inorbit Mall", addr: "Inorbit Mall, Madhapur" },
                  { id: "dest-hiteccity", name: "Cyber Towers", addr: "Cyber Towers, Hitec City" },
                  { id: "dest-kondapur", name: "Botanical Garden", addr: "Botanical Garden Road, Kondapur" },
                ].map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => {
                      setSelectedDestId(preset.id);
                      setCustomAddress(preset.addr);
                    }}
                    className="interactive-btn px-2.5 py-1 rounded-full bg-[#101b2a] hover:bg-[#182a42] text-[#7cc4ff] font-semibold border border-[#7cc4ff]/25 transition"
                  >
                    📍 {preset.name}
                  </button>
                ))}
              </div>

              {/* Popular Area Chips */}
              <div className="space-y-2">
                <span className="text-[11px] font-bold text-[#9aa8ba] uppercase tracking-wider block">
                  Select Corridor Destination:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-60 overflow-y-auto pr-1">
                  {filteredDestinations.map((d) => (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => {
                        setSelectedDestId(d.id);
                        setCustomAddress(d.address);
                      }}
                      className={`interactive-card p-3 rounded-2xl text-left border transition text-xs flex flex-col justify-between ${
                        selectedDestId === d.id
                          ? "bg-[#121c2b] text-[#f5f7fa] border-[#f7c948] shadow-[0_4px_20px_rgba(247,201,72,0.2)] ring-2 ring-[#f7c948]/40"
                          : "bg-[#0f1722] hover:bg-[#162131] border-[#f7c948]/15 text-[#f5f7fa]"
                      }`}
                    >
                      <div>
                        <div className="font-bold text-sm text-[#f5f7fa]">{d.name}</div>
                        <div className="text-[11px] text-[#9aa8ba] mt-0.5">{d.popularLandmark}</div>
                      </div>
                      <div className="mt-2 pt-2 border-t border-white/5 flex items-center justify-between font-semibold">
                        <span className="text-[#9aa8ba]">{d.zoneCategory}</span>
                        <span className={selectedDestId === d.id ? "text-[#f7c948] font-bold" : "text-[#34d399]"}>
                          Solo: ₹{d.estimatedSoloFareINR}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Exact Address Input */}
              <div>
                <label className="block text-xs font-semibold text-slate-200 mb-1">
                  Specific Street or Building Name (Optional)
                </label>
                <input
                  type="text"
                  value={customAddress}
                  onChange={(e) => setCustomAddress(e.target.value)}
                  placeholder={`e.g. DLF Cybercity Phase 2, ${selectedDestination.name}`}
                  className="w-full px-4 py-2.5 bg-[#0f1722] border border-[#f7c948]/20 rounded-xl text-sm text-white focus:ring-2 focus:ring-[#f7c948] focus:outline-none transition"
                />
              </div>

              {/* Detour Tolerance Slider */}
              <div className="pt-2 border-t border-white/5 space-y-2">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-slate-200">Max Acceptable Detour:</span>
                  <span className="text-[#f7c948] font-bold bg-[#f7c948]/10 px-2.5 py-0.5 rounded border border-[#f7c948]/20 font-mono">
                    +{maxDetour} minutes
                  </span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="25"
                  step="1"
                  value={maxDetour}
                  onChange={(e) => setMaxDetour(parseInt(e.target.value, 10))}
                  className="w-full accent-[#f7c948] cursor-pointer"
                />
                <p className="text-[11px] text-[#9aa8ba]">
                  Ensures co-passenger drop-offs will not add more than {maxDetour} minutes to your route.
                </p>
              </div>

              {/* Navigation CTAs */}
              <div className="pt-4 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => router.back()}
                  className="interactive-btn px-4 py-2.5 rounded-xl border border-[#f7c948]/25 bg-[#0f1722] text-[#f5f7fa] hover:bg-[#162131] text-xs font-semibold flex items-center gap-1.5 transition"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back</span>
                </button>

                <button
                  type="button"
                  onClick={handleContinue}
                  className="interactive-btn px-7 py-3.5 rounded-2xl bg-[#f7c948] hover:bg-[#ffd76a] active:bg-[#f1bc2f] text-[#081218] font-bold text-sm shadow-[0_12px_28px_rgba(247,201,72,0.35)] transition flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4 text-[#081218]" />
                  <span>Run SmartMatch AI</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Map & Illustrative Fare Estimate */}
          <div className="lg:col-span-6 space-y-6">
            <div className="aviation-card rounded-3xl p-6 border border-[#f7c948]/20 shadow-2xl space-y-4 animate-card-enter stagger-1">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-[#f5f7fa] text-sm">
                    RGIA to {selectedDestination.name} Route Preview
                  </h3>
                  <p className="text-xs text-[#9aa8ba]">
                    Calculated via Outer Ring Road (ORR) Expressway
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-xs font-semibold text-[#34d399] bg-[#34d399]/15 border border-[#34d399]/30 px-2.5 py-1 rounded-full font-mono">
                    ~35-45 mins
                  </span>
                </div>
              </div>

              {/* Interactive Map Component */}
              <InteractiveMap
                originLat={RGIA_COORDINATES.lat}
                originLng={RGIA_COORDINATES.lng}
                originName="RGIA Hyderabad Terminal 1 (Pillar 14)"
                destinationLat={selectedDestination.latitude}
                destinationLng={selectedDestination.longitude}
                destinationName={selectedDestination.name}
                height="340px"
              />

              {/* Corridor Details Card */}
              <div className="grid grid-cols-2 gap-3 pt-2 text-xs">
                <div className="p-3 rounded-xl bg-[#070b12] border border-[#f7c948]/15">
                  <span className="text-[#9aa8ba] block mb-0.5">Expressway Exit</span>
                  <span className="font-bold text-[#f5f7fa]">
                    ORR Exit 19 / Gachibowli Junction
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-[#070b12] border border-[#f7c948]/15">
                  <span className="text-[#9aa8ba] block mb-0.5">Commercial Cab Toll</span>
                  <span className="font-bold text-[#34d399]">
                    Included in Split Fare
                  </span>
                </div>
              </div>

              {/* Fare Saving Banner */}
              <div className="bg-[#0f1a26] border border-[#f7c948]/25 rounded-2xl p-4 flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-[#f5f7fa]">
                    Shared Pool Estimated Cost
                  </div>
                  <div className="text-[11px] text-[#9aa8ba]">
                    Solo taxi is ₹{selectedDestination.estimatedSoloFareINR}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xl font-black text-[#f7c948]">
                    ₹350 – ₹420
                  </div>
                  <div className="text-[10px] font-bold text-[#34d399] uppercase">
                    Save up to 74%
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default function DestinationSelectionPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-slate-50 text-slate-500 font-semibold text-sm">
          Loading Destination Selection...
        </div>
      }
    >
      <DestinationSelectionContent />
    </Suspense>
  );
}
