"use client";

import React, { useState, useEffect, Suspense, useCallback } from "react";
import { useRouter, useParams } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import InteractiveMap from "@/components/map/InteractiveMap";
import {
  Car,
  Plane,
  ShieldCheck,
  MapPin,
  Clock,
  ArrowRight,
  ArrowLeft,
  Users,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Sparkles,
} from "lucide-react";
import { RGIA_COORDINATES } from "@/lib/db/mock-data";

function BookingConfirmationContent() {
  const router = useRouter();
  const params = useParams();
  const groupId = (params?.groupId as string) || "group-hyd-cyberabad";

  const [groupData, setGroupData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [confirmedByPassenger, setConfirmedByPassenger] = useState(false);
  const [isCreatingBooking, setIsCreatingBooking] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchGroupDetails = useCallback(async () => {
    try {
      const res = await fetch(`/api/groups/${groupId}`);
      if (!res.ok) throw new Error("Could not load group details");
      const data = await res.json();
      setGroupData(data);
    } catch (err: any) {
      setError(err.message || "Failed to load group details");
    } finally {
      setLoading(false);
    }
  }, [groupId]);

  useEffect(() => {
    void fetchGroupDetails();
  }, [fetchGroupDetails]);

  const handleConfirmAndPay = async () => {
    if (!confirmedByPassenger) {
      setError("Please check the confirmation box to agree to pool with co-passengers.");
      return;
    }

    setIsCreatingBooking(true);
    setError(null);

    try {
      const storedUser = localStorage.getItem("airpool_user") || localStorage.getItem("airportpool_user");
      const user = storedUser ? JSON.parse(storedUser) : { id: "user-passenger-1" };

      const res = await fetch(`/api/groups/${groupId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          passengerId: user.id,
          passengerName: user.name || "Rahul Sharma",
          destinationName: "Gachibowli",
          fareINR: groupData?.group?.perPassengerFareINR || 350,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Booking failed");

      // Redirect to Payment Page
      router.push(`/book/payment/${data.booking.id}`);
    } catch (err: any) {
      setError(err.message || "Could not complete booking");
      setIsCreatingBooking(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col bg-[#070b12]">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <div className="flex flex-col items-center gap-4 text-center">
            <div className="relative w-16 h-16 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border border-[#f7c948]/30 animate-pulse-ring" />
              <div className="w-10 h-10 rounded-full border-2 border-[#f7c948] border-t-transparent animate-spin" />
            </div>
            <span className="text-sm font-semibold text-[#f5f7fa]">Loading Ride Group Details...</span>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const group = groupData?.group;
  const members = groupData?.members || [];
  const driver = groupData?.driver;
  const vehicle = groupData?.vehicle;

  return (
    <div className="min-h-screen flex flex-col bg-[#070b12] text-[#f5f7fa]">
      <Navbar />

      <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-page-enter">
        <div className="flex items-center justify-between max-w-md mx-auto mb-8">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-[#34d399] text-[#081218] font-bold text-xs flex items-center justify-center shadow-[0_0_12px_rgba(52,211,153,0.35)]">
              ✓
            </span>
            <span className="text-xs font-semibold text-slate-300">Flight</span>
          </div>
          <div className="flex-1 h-0.5 bg-[#34d399] mx-3" />
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-[#34d399] text-[#081218] font-bold text-xs flex items-center justify-center shadow-[0_0_12px_rgba(52,211,153,0.35)]">
              ✓
            </span>
            <span className="text-xs font-semibold text-slate-300">Destination</span>
          </div>
          <div className="flex-1 h-0.5 bg-[#34d399] mx-3" />
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-[#34d399] text-[#081218] font-bold text-xs flex items-center justify-center shadow-[0_0_12px_rgba(52,211,153,0.35)]">
              ✓
            </span>
            <span className="text-xs font-semibold text-slate-300">SmartMatch</span>
          </div>
          <div className="flex-1 h-0.5 bg-[#f7c948]/35 mx-3" />
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-[#f7c948] text-[#081218] font-bold text-xs flex items-center justify-center shadow-[0_0_16px_rgba(247,201,72,0.4)]">
              4
            </span>
            <span className="text-xs font-bold text-[#f7c948]">Review & Confirm</span>
          </div>
        </div>

        {error && (
          <div className="p-4 bg-red-950/40 border border-red-500/30 text-red-200 text-xs rounded-2xl flex items-center gap-2 animate-slide-up">
            <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
            <span>{error}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div className="aviation-card rounded-3xl p-6 sm:p-8 space-y-6 animate-card-enter">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#f7c948]/15 text-[#f7c948] border border-[#f7c948]/30 font-mono">
                      GROUP ID: {group?.id || "group-hyd-cyberabad"}
                    </span>
                    <span className="text-xs font-bold text-[#34d399]">
                      {group?.matchScore || 96}% AI Compatibility
                    </span>
                  </div>
                  <h1 className="text-2xl font-black text-[#f5f7fa] mt-1.5 tracking-tight">
                    {group?.destinationSummary || "Cyberabad Express Pool"}
                  </h1>
                </div>

                <div className="text-right">
                  <div className="text-2xl font-black text-[#f7c948]">
                    ₹{group?.perPassengerFareINR || 350}
                  </div>
                  <div className="text-xs text-[#9aa8ba]">Your Individual Share</div>
                </div>
              </div>

              {/* Pickup & Vehicle Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="p-4 rounded-2xl bg-[#070b12] border border-[#f7c948]/15 space-y-2">
                  <div className="font-bold text-[#9aa8ba] uppercase tracking-wider">
                    RGIA Pickup Location
                  </div>
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-[#f7c948] shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-[#f5f7fa] text-sm">
                        {group?.pickupPoint || "Terminal 1 Pillar 14"}
                      </div>
                      <div className="text-[#9aa8ba]">Shared Cab Zone Outside Arrivals</div>
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[#070b12] border border-[#f7c948]/15 space-y-2">
                  <div className="font-bold text-[#9aa8ba] uppercase tracking-wider">
                    Vehicle Details
                  </div>
                  <div className="flex items-start gap-2">
                    <Car className="w-4 h-4 text-[#7cc4ff] shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-[#f5f7fa] text-sm">
                        Toyota Innova Crysta (TS 08 UB 7712)
                      </div>
                      <div className="text-[#34d399] font-semibold">
                        Commercial Permit • AC Included
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Co-Passengers List */}
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-[#9aa8ba] uppercase tracking-wider">
                    Passengers in This Group ({members.length + 1} of {group?.totalSeats || 4} Seats):
                  </span>
                  <span className="text-[#34d399] font-bold">1 Seat Reserved for You</span>
                </div>

                <div className="space-y-2">
                  {members.map((m: any, index: number) => (
                    <div
                      key={m.id || index}
                      className="p-3.5 rounded-2xl bg-[#070b12] border border-white/5 flex items-center justify-between text-xs"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-7 h-7 rounded-full bg-[#121c2b] text-[#f7c948] border border-[#f7c948]/20 font-bold flex items-center justify-center text-[10px]">
                          {index + 1}
                        </div>
                        <div>
                          <div className="font-bold text-[#f5f7fa]">{m.passengerName}</div>
                          <div className="text-[#9aa8ba]">{m.destinationName}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-[#f5f7fa]">
                          Est. Drop: {m.estimatedDropoffTime}
                        </div>
                        <div className="text-[#34d399] font-medium">Confirmed</div>
                      </div>
                    </div>
                  ))}

                  <div className="p-3.5 rounded-2xl bg-[#121c2b] border border-[#f7c948]/30 flex items-center justify-between text-xs shadow-sm">
                    <div className="flex items-center gap-3">
                      <div className="w-7 h-7 rounded-full bg-[#f7c948] text-[#081218] font-black flex items-center justify-center text-[10px]">
                        {members.length + 1}
                      </div>
                      <div>
                        <div className="font-bold text-[#f5f7fa]">You (Pending Confirmation)</div>
                        <div className="text-[#9aa8ba]">Gachibowli (DLF Cybercity)</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-[#f7c948]">Est. Drop: 11:35 AM</div>
                      <div className="text-[#34d399] font-medium">Your Reserved Seat</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Explicit Confirmation Checkbox */}
              <div className="p-4 rounded-2xl bg-[#070b12] border border-[#f7c948]/25 space-y-3">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={confirmedByPassenger}
                    onChange={(e) => setConfirmedByPassenger(e.target.checked)}
                    className="mt-1 w-4 h-4 rounded text-[#f7c948] focus:ring-[#f7c948] accent-[#f7c948]"
                  />
                  <span className="text-xs text-slate-200 leading-normal">
                    I explicitly confirm participation in this shared ride group, agree to split the fare transparently (₹{group?.perPassengerFareINR || 350}), and will meet at <b className="text-[#f7c948]">RGIA Terminal 1, Pillar 14</b>.
                  </span>
                </label>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => router.back()}
                  className="interactive-btn px-4 py-2.5 rounded-xl border border-[#f7c948]/25 bg-[#0f1722] text-[#f5f7fa] hover:bg-[#162131] text-xs font-semibold flex items-center gap-1.5 transition"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Choose Another Group</span>
                </button>

                <button
                  type="button"
                  disabled={isCreatingBooking}
                  onClick={handleConfirmAndPay}
                  className="interactive-btn px-8 py-3.5 rounded-2xl bg-[#f7c948] hover:bg-[#ffd76a] active:bg-[#f1bc2f] text-[#081218] font-black text-sm shadow-[0_12px_30px_rgba(247,201,72,0.35)] transition flex items-center gap-2"
                >
                  {isCreatingBooking ? (
                    <span>Allocating Seat...</span>
                  ) : (
                    <>
                      <span>Confirm Booking & Pay</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Route Map & Transparent Fare Breakdown */}
          <div className="lg:col-span-5 space-y-6">
            <div className="aviation-card rounded-3xl p-6 border border-[#f7c948]/20 shadow-2xl space-y-4 animate-card-enter stagger-1">
              <h3 className="font-bold text-[#f5f7fa] text-sm">
                Shared Ride Route & Waypoints
              </h3>

              <InteractiveMap
                originLat={RGIA_COORDINATES.lat}
                originLng={RGIA_COORDINATES.lng}
                destinationLat={17.4401}
                destinationLng={78.3489}
                destinationName="Gachibowli Drop-off"
                waypoints={[
                  { name: "Kondapur", lat: 17.4699, lng: 78.3578, area: "Botanical Garden" },
                  { name: "Madhapur", lat: 17.4483, lng: 78.3915, area: "Inorbit Mall" },
                ]}
                height="320px"
              />

              {/* Transparent Fare Split Card */}
              <div className="p-4 rounded-2xl bg-[#070b12] border border-[#f7c948]/20 space-y-2 text-xs">
                <div className="font-bold text-[#f5f7fa] mb-1">
                  Transparent Fare Breakdown
                </div>
                <div className="flex justify-between text-[#9aa8ba]">
                  <span>Total Vehicle Fare (Innova):</span>
                  <span className="font-semibold text-[#f5f7fa]">₹1,200</span>
                </div>
                <div className="flex justify-between text-[#9aa8ba]">
                  <span>ORR Expressway Toll:</span>
                  <span className="font-semibold text-[#34d399]">₹120 (Included)</span>
                </div>
                <div className="flex justify-between text-[#9aa8ba]">
                  <span>Split Across 4 Passengers:</span>
                  <span className="font-semibold text-[#f5f7fa]">÷ 4</span>
                </div>
                <div className="pt-2 border-t border-white/10 flex justify-between items-center text-sm font-black text-[#f5f7fa]">
                  <span>Your Share to Pay:</span>
                  <span className="text-[#f7c948] text-xl font-black">
                    ₹{group?.perPassengerFareINR || 350}
                  </span>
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

export default function BookingConfirmationPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#070b12]">
          <div className="w-8 h-8 rounded-full border-2 border-[#f7c948] border-t-transparent animate-spin" />
        </div>
      }
    >
      <BookingConfirmationContent />
    </Suspense>
  );
}
