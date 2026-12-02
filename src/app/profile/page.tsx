"use client";

import React, { useState, useEffect } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import {
  User,
  Mail,
  Phone,
  ShieldCheck,
  TrendingDown,
  Car,
  Plane,
  Save,
  CheckCircle2,
  LogOut,
  MapPin,
  Navigation,
} from "lucide-react";
import InteractiveMap from "@/components/map/InteractiveMap";
import { RGIA_COORDINATES } from "@/lib/db/mock-data";
import { useRouter } from "next/navigation";

export default function ProfilePage() {
  const router = useRouter();
  const [saved, setSaved] = useState(false);
  const [user, setUser] = useState<any>(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("airpool_user") || localStorage.getItem("airportpool_user");
      if (stored) {
        try { return JSON.parse(stored); } catch {}
      }
    }
    return {
      name: "Rahul Sharma",
      email: "passenger1@airpool.in",
      role: "PASSENGER",
    };
  });

  const [formData, setFormData] = useState(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("airpool_user") || localStorage.getItem("airportpool_user");
      if (stored) {
        try {
          const u = JSON.parse(stored);
          return {
            name: u.name || "Rahul Sharma",
            phone: u.phone || "+91 98490 12345",
            emergencyContact: u.emergencyContact || "+91 98490 99999",
            luggagePreference: "1 Trolley + 1 Backpack",
            preferredLanguage: "English / Telugu",
          };
        } catch {}
      }
    }
    return {
      name: "Rahul Sharma",
      phone: "+91 98490 12345",
      emergencyContact: "+91 98490 99999",
      luggagePreference: "1 Trolley + 1 Backpack",
      preferredLanguage: "English / Telugu",
    };
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (user) {
      const updated = { ...user, ...formData };
      localStorage.setItem("airpool_user", JSON.stringify(updated));
      localStorage.removeItem("airportpool_user");
      setUser(updated);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("airpool_user");
    localStorage.removeItem("airportpool_user");
    router.push("/login");
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#070b12]">
      <Navbar />

      <main className="flex-1 max-w-4xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10">
        <div className="space-y-6">
          <div className="aviation-card rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-[#246BFD] to-[#7cc4ff] text-white font-extrabold text-2xl flex items-center justify-center shadow-md">
                {user?.name ? user.name.charAt(0) : "R"}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl font-bold text-white">{user?.name}</h1>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#0f1722] text-[#34d399] border border-[#34d399]/20 flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Sample Passenger Profile
                  </span>
                </div>
                <p className="text-sm text-slate-300">{user?.email}</p>
                <p className="text-xs text-[#7cc4ff] font-medium mt-0.5">
                  Primary Airport Hub: Rajiv Gandhi International Airport (HYD)
                </p>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-red-200 bg-red-950/40 hover:bg-red-900/50 border border-red-500/25 transition flex items-center gap-1.5"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-[#0f1722] p-5 rounded-2xl border border-[#f7c948]/10 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-300">Shared Trips Taken</span>
                <Car className="w-4 h-4 text-[#7cc4ff]" />
              </div>
              <div className="text-2xl font-bold text-white mt-2">14 Rides</div>
              <p className="text-xs text-slate-400 mt-1">100% On-Time RGIA Pickups</p>
            </div>

            <div className="bg-[#0f1722] p-5 rounded-2xl border border-[#f7c948]/10 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-300">Total Savings (INR)</span>
                <TrendingDown className="w-4 h-4 text-[#34d399]" />
              </div>
              <div className="text-2xl font-bold text-[#34d399] mt-2">₹12,450</div>
              <p className="text-xs text-slate-400 mt-1">vs Solo Airport Cabs</p>
            </div>

            <div className="bg-[#0f1722] p-5 rounded-2xl border border-[#f7c948]/10 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-300">Carbon Saved</span>
                <Plane className="w-4 h-4 text-[#7cc4ff]" />
              </div>
              <div className="text-2xl font-bold text-white mt-2">184 kg CO₂</div>
              <p className="text-xs text-slate-400 mt-1">By pooling with fellow flyers</p>
            </div>
          </div>

          <div className="aviation-card rounded-3xl p-6 sm:p-8">
            <h2 className="text-lg font-bold text-white mb-6">
              Passenger Preferences & Safety Information
            </h2>

            {saved && (
              <div className="mb-6 p-3 bg-emerald-950/40 border border-emerald-500/20 text-emerald-200 text-xs rounded-xl flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                <span>Profile updated successfully!</span>
              </div>
            )}

            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-200 mb-1">
                    Display Name
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2.5 bg-[#0f1722] border border-[#f7c948]/15 rounded-xl text-sm text-white focus:ring-2 focus:ring-[#7cc4ff] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-200 mb-1">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-2.5 bg-[#0f1722] border border-[#f7c948]/15 rounded-xl text-sm text-white focus:ring-2 focus:ring-[#7cc4ff] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-200 mb-1">
                    Emergency Contact Number
                  </label>
                  <input
                    type="tel"
                    value={formData.emergencyContact}
                    onChange={(e) => setFormData({ ...formData, emergencyContact: e.target.value })}
                    className="w-full px-4 py-2.5 bg-[#0f1722] border border-[#f7c948]/15 rounded-xl text-sm text-white focus:ring-2 focus:ring-[#7cc4ff] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-200 mb-1">
                    Luggage Typically Carried
                  </label>
                  <select
                    value={formData.luggagePreference}
                    onChange={(e) => setFormData({ ...formData, luggagePreference: e.target.value })}
                    className="w-full px-4 py-2.5 bg-[#0f1722] border border-[#f7c948]/15 rounded-xl text-sm text-white focus:ring-2 focus:ring-[#7cc4ff] focus:outline-none"
                  >
                    <option value="1 Cabin Bag Only">1 Cabin Bag Only</option>
                    <option value="1 Trolley + 1 Backpack">1 Trolley + 1 Backpack</option>
                    <option value="2 Check-in Suitcases">2 Check-in Suitcases</option>
                  </select>
                </div>
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-[#f7c948] hover:bg-[#ffd769] text-[#081218] font-semibold text-sm shadow transition flex items-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Preferences</span>
                </button>
              </div>
            </form>
          </div>

          <div className="aviation-card rounded-3xl p-6 sm:p-8 space-y-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
              <div>
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-[#34d399]" />
                  <span>Saved Frequent Airport Drop-off Points</span>
                </h2>
                <p className="text-xs text-slate-300">
                  Pre-configured Google Maps locations for quick matching from RGIA Shamshabad
                </p>
              </div>
              <span className="text-xs font-semibold text-[#7cc4ff] bg-[#0f1722] px-3 py-1 rounded-full border border-[#7cc4ff]/20">
                Outer Ring Road Corridor
              </span>
            </div>

            <InteractiveMap
              originLat={RGIA_COORDINATES.lat}
              originLng={RGIA_COORDINATES.lng}
              originName="RGIA Terminal 1 (Pillar 14)"
              destinationLat={17.4401}
              destinationLng={78.3489}
              destinationName="Home (DLF Cybercity, Gachibowli)"
              waypoints={[
                { name: "Office (Mindspace, Madhapur)", lat: 17.4483, lng: 78.3915, area: "IT Corridor" },
              ]}
              height="300px"
            />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
