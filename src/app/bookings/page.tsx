"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  Car,
  Plane,
  Clock,
  MapPin,
  CheckCircle2,
  FileText,
  Sparkles,
  Navigation,
  ChevronDown,
  ChevronUp,
  Download,
  X,
  Star,
  Users,
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import InteractiveMap from "@/components/map/InteractiveMap";
import { RGIA_COORDINATES } from "@/lib/db/mock-data";
import {
  PageHeader,
  Card,
  StatusBadge,
  EmptyState,
  LoadingSkeleton,
  useToast,
} from "@/components/ui";

type FilterType = "ALL" | "UPCOMING" | "ACTIVE" | "COMPLETED" | "CANCELLED";

export default function BookingsPage() {
  const { addToast } = useToast();
  const [filter, setFilter] = useState<FilterType>("ALL");
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedMapId, setExpandedMapId] = useState<string | null>("book-84920");

  const fetchBookings = useCallback(async () => {
    try {
      const stored = localStorage.getItem("airpool_user") || localStorage.getItem("airportpool_user");
      const user = stored ? JSON.parse(stored) : { id: "user-passenger-1" };
      const res = await fetch(`/api/bookings?passengerId=${user.id}`);
      if (res.ok) {
        const data = await res.json();
        setBookings(data.bookings || []);
      }
    } catch {
      addToast({ type: "error", message: "Failed to load bookings." });
    } finally {
      setLoading(false);
    }
  }, [addToast]);

  useEffect(() => {
    void fetchBookings();
  }, [fetchBookings]);

  const handleCancel = async (_bookingId: string) => {
    if (!confirm("Cancel this booking? This action cannot be undone.")) return;
    addToast({ type: "success", message: "Booking cancelled successfully." });
  };

  const handleDownload = (bookingRef: string) => {
    addToast({ type: "info", message: `Digital receipt for ${bookingRef} downloaded.` });
  };

  const filteredBookings = bookings.filter((b) => {
    if (filter === "UPCOMING") return b.status === "CONFIRMED" || b.status === "PENDING_PAYMENT";
    if (filter === "ACTIVE")   return b.status === "IN_TRANSIT";
    if (filter === "COMPLETED") return b.status === "COMPLETED";
    if (filter === "CANCELLED") return b.status === "CANCELLED";
    return true;
  });

  const tabs: { id: FilterType; label: string }[] = [
    { id: "ALL",       label: `All Trips (${bookings.length})` },
    { id: "UPCOMING",  label: "Upcoming" },
    { id: "ACTIVE",    label: "Active" },
    { id: "COMPLETED", label: "Completed" },
    { id: "CANCELLED", label: "Cancelled" },
  ];

  const statusVariant: Record<string, "success" | "warning" | "info" | "neutral" | "danger"> = {
    CONFIRMED:       "success",
    PENDING_PAYMENT: "warning",
    IN_TRANSIT:      "info",
    COMPLETED:       "neutral",
    CANCELLED:       "danger",
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#070b12] text-[#f5f7fa]">
      <Navbar />

      <main className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-page-enter">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f7c948]/10 border border-[#f7c948]/20 text-[#f7c948] text-xs font-semibold mb-2">
              <Plane className="w-3.5 h-3.5 transform -rotate-45" />
              <span>RGIA Hyderabad (HYD) Terminal 1</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
              My Bookings
            </h1>
            <p className="text-sm text-[#9aa8ba] mt-1">
              All shared cab trips, digital boarding passes, and Pillar 14 gate passes.
            </p>
          </div>
          <Link
            href="/book/flight"
            className="interactive-btn inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#f7c948] hover:bg-[#ffd76a] text-[#090d14] font-bold text-sm shadow-[0_12px_28px_-10px_rgba(247,201,72,0.6)] transition shrink-0"
          >
            <Sparkles className="w-4 h-4" />
            <span>Book New Shared Ride</span>
          </Link>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-1.5 border-b border-[#f7c948]/15 overflow-x-auto pb-px">
          {tabs.map(({ id, label }) => (
            <button
              key={id}
              onClick={() => setFilter(id)}
              className={`px-4 py-2.5 text-xs font-bold whitespace-nowrap rounded-t-xl transition-all ${
                filter === id
                  ? "bg-[#f7c948]/15 text-[#f7c948] border-b-2 border-[#f7c948]"
                  : "text-[#9aa8ba] hover:text-white hover:bg-[#0f1722]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Content */}
        {loading ? (
          <LoadingSkeleton rows={2} />
        ) : filteredBookings.length === 0 ? (
          <Card className="border border-[#f7c948]/20 bg-[#0f1722] p-12">
            <EmptyState
              icon={<Car className="w-8 h-8 text-[#f7c948]" />}
              title="No bookings found"
              description={
                filter === "ALL"
                  ? "You haven't booked an airport shared ride yet. Connect flight and corridor in 2 taps."
                  : `No ${filter.toLowerCase()} shared rides in your account.`
              }
              action={
                <Link
                  href="/book/flight"
                  className="interactive-btn inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#f7c948] text-[#090d14] font-bold text-sm hover:bg-[#ffd76a] shadow-[0_12px_28px_-10px_rgba(247,201,72,0.6)] transition"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Book a Shared Cab</span>
                </Link>
              }
            />
          </Card>
        ) : (
          <div className="space-y-6">
            {filteredBookings.map((b) => (
              <div
                key={b.id}
                className="interactive-card animate-card-enter bg-[#0f1722] rounded-3xl border border-[#f7c948]/20 shadow-[0_16px_40px_rgba(0,0,0,0.4)] transition overflow-hidden"
              >
                {/* Card Header */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-6 pb-5 border-b border-[#f7c948]/15 bg-[#090e17]/60">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-mono font-bold text-[#f7c948] text-sm tracking-wide">
                        {b.bookingReference}
                      </span>
                      <StatusBadge variant={statusVariant[b.status] ?? "neutral"} dot>
                        {b.status}
                      </StatusBadge>
                      <StatusBadge variant={b.paymentStatus === "PAID" ? "success" : "warning"}>
                        {b.paymentStatus === "PAID" ? "Paid (Test Mode)" : "Payment Pending"}
                      </StatusBadge>
                    </div>
                    <div className="text-xs text-[#9aa8ba]">
                      Booked for RGIA Arrival • {new Date(b.createdAt).toLocaleDateString("en-IN", {
                        day: "numeric", month: "short", year: "numeric"
                      })} • Terminal 1 Shamshabad
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-3xl font-black text-[#f7c948]">₹{b.fareAmountINR}</div>
                    <div className="text-xs text-[#34d399] font-bold">Individual Split Fare • 75% Saved</div>
                  </div>
                </div>

                {/* Card Body */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 p-6 text-sm">
                  {/* Airport Pickup */}
                  <div className="p-4 rounded-2xl bg-[#090e17] border border-[#f7c948]/15 space-y-1.5">
                    <div className="text-[11px] font-bold text-[#f7c948] uppercase tracking-wider">
                      Airport Pickup Zone
                    </div>
                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-[#34d399] shrink-0 mt-0.5" />
                      <div>
                        <div className="font-bold text-white">
                          {b.pickupPillar || "Terminal 1, Pillar 14"}
                        </div>
                        <div className="text-xs text-[#9aa8ba]">Dedicated Shared Cab Lane, RGIA</div>
                      </div>
                    </div>
                  </div>

                  {/* Destination */}
                  <div className="p-4 rounded-2xl bg-[#090e17] border border-[#f7c948]/15 space-y-1.5">
                    <div className="text-[11px] font-bold text-[#f7c948] uppercase tracking-wider">
                      Destination Corridor
                    </div>
                    <div className="flex items-start gap-2">
                      <Navigation className="w-4 h-4 text-[#7cc4ff] shrink-0 mt-0.5" />
                      <div>
                        <div className="font-bold text-white">Gachibowli (DLF Cybercity)</div>
                        <div className="text-xs text-[#9aa8ba]">Via Outer Ring Road (ORR) Express</div>
                      </div>
                    </div>
                  </div>

                  {/* Assigned Vehicle */}
                  <div className="p-4 rounded-2xl bg-[#090e17] border border-[#f7c948]/15 space-y-1.5">
                    <div className="text-[11px] font-bold text-[#f7c948] uppercase tracking-wider">
                      Assigned Vehicle & Driver
                    </div>
                    <div className="flex items-start gap-2">
                      <Car className="w-4 h-4 text-[#f7c948] shrink-0 mt-0.5" />
                      <div>
                        <div className="font-bold text-white">Toyota Innova Crysta</div>
                        <div className="text-xs text-[#9aa8ba]">
                          TS 08 UB 7712 • Ramesh Kumar (★ 4.92)
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card Footer */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 px-6 py-4 bg-[#090e17] border-t border-[#f7c948]/15">
                  <div className="flex items-center gap-2 text-xs text-[#9aa8ba]">
                    <CheckCircle2 className="w-4 h-4 text-[#34d399]" />
                    <span>Demo booking • Sample driver profile status (not independently verified).</span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
                    <button
                      onClick={() => setExpandedMapId(expandedMapId === b.id ? null : b.id)}
                      className="interactive-btn inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#121c2b] border border-[#f7c948]/20 text-[#f5f7fa] font-semibold text-xs hover:bg-[#18253a] transition cursor-pointer"
                    >
                      <Navigation className="w-3.5 h-3.5 text-[#f7c948]" />
                      <span>{expandedMapId === b.id ? "Hide Map" : "View Route"}</span>
                      {expandedMapId === b.id ? (
                        <ChevronUp className="w-3.5 h-3.5" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5" />
                      )}
                    </button>

                    {b.status === "CONFIRMED" && (
                      <button
                        onClick={() => handleCancel(b.id)}
                        className="interactive-btn inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 font-semibold text-xs hover:bg-rose-500/20 transition cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                        <span>Cancel</span>
                      </button>
                    )}

                    {b.paymentStatus === "UNPAID" && (
                      <Link
                        href={`/book/payment/${b.id}`}
                        className="interactive-btn inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#34d399] hover:bg-[#4ade80] text-[#090d14] font-bold text-xs shadow-md transition"
                      >
                        Pay ₹{b.fareAmountINR}
                      </Link>
                    )}

                    <Link
                      href={`/book/payment/${b.id}`}
                      className="interactive-btn inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#f7c948] hover:bg-[#ffd76a] text-[#090d14] font-bold text-xs shadow-md transition"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>Boarding Pass & QR</span>
                    </Link>

                    <button
                      onClick={() => handleDownload(b.bookingReference)}
                      className="interactive-btn inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#121c2b] border border-[#f7c948]/20 text-[#9aa8ba] hover:text-white font-semibold text-xs transition cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Receipt</span>
                    </button>
                  </div>
                </div>

                {/* Expandable Map */}
                {expandedMapId === b.id && (
                  <div className="p-6 border-t border-[#f7c948]/15 bg-[#070b12] space-y-3 animate-slide-up">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-xs font-bold text-white">
                        <MapPin className="w-3.5 h-3.5 text-[#34d399]" />
                        <span>RGIA Pillar 14 → Gachibowli / Cyberabad Corridor (ORR)</span>
                      </div>
                      <span className="text-xs font-mono text-[#f7c948]">~34.2 km • ~48 min total</span>
                    </div>
                    <InteractiveMap
                      originLat={RGIA_COORDINATES.lat}
                      originLng={RGIA_COORDINATES.lng}
                      originName="RGIA Terminal 1, Pillar 14"
                      destinationLat={17.4401}
                      destinationLng={78.3489}
                      destinationName="Gachibowli (DLF Cybercity)"
                      waypoints={[
                        { name: "Kondapur",  lat: 17.4699, lng: 78.3578, area: "Botanical Garden" },
                        { name: "Madhapur", lat: 17.4483, lng: 78.3915, area: "Inorbit Mall" },
                      ]}
                      height="280px"
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
