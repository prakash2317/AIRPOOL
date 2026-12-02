"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  Car,
  Plane,
  TrendingDown,
  Clock,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  MapPin,
  Calendar,
  Users,
  Navigation,
  ChevronRight,
  CreditCard,
  Star,
} from "lucide-react";
import { DashboardShell } from "@/components/layout/Sidebar";
import InteractiveMap from "@/components/map/InteractiveMap";
import { RGIA_COORDINATES } from "@/lib/db/mock-data";
import {
  StatCard,
  Card,
  SectionCard,
  PrimaryButton,
  SecondaryButton,
  PageHeader,
  StatusBadge,
  EmptyState,
  LoadingSkeleton,
  useToast,
} from "@/components/ui";

export default function PassengerDashboard() {
  const [user, setUser] = useState<any>(null);
  const [activeBooking, setActiveBooking] = useState<any>(null);
  const [recentBookings, setRecentBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { addToast } = useToast();

  const [greeting, setGreeting] = useState("Welcome back");

  const fetchBookings = useCallback(
    async (userId: string) => {
      try {
        const res = await fetch(`/api/bookings?passengerId=${userId}`);
        if (res.ok) {
          const data = await res.json();
          setRecentBookings(data.bookings || []);
          if (data.bookings?.length) setActiveBooking(data.bookings[0]);
        }
      } catch {
        addToast({ type: "error", message: "Failed to load bookings. Showing demo data." });
      } finally {
        setLoading(false);
      }
    },
    [addToast]
  );

  useEffect(() => {
    const hour = new Date().getHours();
    setGreeting(hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening");

    const stored = localStorage.getItem("airpool_user") || localStorage.getItem("airportpool_user");
    const u = stored ? JSON.parse(stored) : { id: "user-passenger-1", name: "Rahul Sharma", role: "PASSENGER" };
    setUser(u);
    void fetchBookings(u.id);
  }, [fetchBookings]);

  const stats = [
    { label: "Sample Upcoming Rides",     value: "2",       change: "Demo estimate",  icon: <Calendar className="w-4 h-4" />,    color: "blue"   as const },
    { label: "Sample Completed Rides",    value: "14",      change: "Demo rating: 4.92",    icon: <CheckCircle2 className="w-4 h-4" />, color: "green"  as const },
    { label: "Sample Savings",        value: "₹12,450", change: "Illustrative estimate",   icon: <TrendingDown className="w-4 h-4" />, color: "green" as const },
    { label: "Demo RGIA Pool",   value: activeBooking ? "1" : "0", change: "Sample Pillar 14 status", icon: <Car className="w-4 h-4" />, color: "orange" as const },
  ];

  const quickActions = [
    {
      href: "/book/flight",
      icon: <Car className="w-5 h-5 text-[#090d14]" />,
      label: "Book a Shared Cab",
      sub: "Match flight & corridor",
      bg: "bg-[#f7c948]",
      accent: "border-[#f7c948]/30",
    },
    {
      href: "/book/matching?flight=6E%20532&dest=dest-gachibowli",
      icon: <Sparkles className="w-5 h-5 text-[#f7c948]" />,
      label: "AI SmartMatcher",
      sub: "Explore sample ORR matches",
      bg: "bg-[#101b2a] border border-[#f7c948]/25",
      accent: "border-[#f7c948]/25",
    },
    {
      href: "/bookings",
      icon: <Calendar className="w-5 h-5 text-[#7cc4ff]" />,
      label: "Boarding Passes & QR",
      sub: "Digital Pillar 14 gate pass",
      bg: "bg-[#0d2033] border border-[#7cc4ff]/25",
      accent: "border-[#7cc4ff]/25",
    },
    {
      href: "/profile",
      icon: <ShieldCheck className="w-5 h-5 text-[#34d399]" />,
      label: "Passenger Profile",
      sub: "Luggage & preferences",
      bg: "bg-[#11261d] border border-[#34d399]/25",
      accent: "border-[#34d399]/25",
    },
  ];

  const recommendations = [
    { dest: "Gachibowli (Cybercity)",  time: "Next: 10:00 AM", fare: "₹350", passengers: 3, icon: "🏢", detour: "+6m" },
    { dest: "Kondapur (Botanical)",    time: "Next: 10:15 AM", fare: "₹380", passengers: 2, icon: "🌿", detour: "+8m" },
    { dest: "Madhapur (Hitec City)",   time: "Next: 10:30 AM", fare: "₹360", passengers: 4, icon: "💻", detour: "+9m" },
  ];

  return (
    <DashboardShell
      role="PASSENGER"
      title="Airpool Passenger Dashboard"
      subtitle="RGIA Hyderabad • Simulated demo data"
    >
      {/* Greeting Banner */}
      <div className="relative overflow-hidden rounded-3xl border border-[#f7c948]/20 bg-gradient-to-br from-[#0c1322] via-[#0f1722] to-[#141f30] p-6 sm:p-8 text-white shadow-[0_20px_50px_rgba(0,0,0,0.5)] animate-card-enter">
        <div className="absolute right-0 top-0 h-full w-96 bg-[radial-gradient(ellipse_at_top_right,_rgba(247,201,72,0.15),_transparent_65%)] pointer-events-none" />
        <div className="absolute -left-12 -bottom-12 h-64 w-64 bg-[#7cc4ff]/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#f7c948]/10 border border-[#f7c948]/25 text-[#f7c948] text-xs font-semibold">
              <Plane className="w-3.5 h-3.5 transform -rotate-45" />
              <span>RGIA Hyderabad Demo Hub • Sample ORR Corridor</span>
            </div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-white">
              {greeting}, {user?.name?.split(" ")[0] ?? "Passenger"}! 👋
            </h1>
            <p className="text-sm text-[#9aa8ba] max-w-xl leading-relaxed">
              Arriving at Rajiv Gandhi International Airport? Connect with co-passengers heading along your corridor, split fares up to 75%, and walk straight to Pillar 14.
            </p>
          </div>
          <div className="flex flex-wrap sm:flex-col lg:flex-row gap-3 shrink-0">
            <Link
              href="/book/flight"
              className="interactive-btn px-5 py-3 rounded-2xl bg-[#f7c948] hover:bg-[#ffd76a] text-[#090d14] font-bold text-sm shadow-[0_12px_28px_-10px_rgba(247,201,72,0.6)] flex items-center gap-2 transition"
            >
              <Sparkles className="w-4 h-4" />
              <span>Book a Shared Cab</span>
            </Link>
            <Link
              href="/bookings"
              className="interactive-btn px-5 py-3 rounded-2xl bg-[#121c2b] hover:bg-[#18253a] text-[#f5f7fa] border border-[#f7c948]/20 font-semibold text-sm transition"
            >
              My Bookings
            </Link>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 animate-card-enter stagger-1">
        {stats.map((s, i) => (
          <StatCard key={i} loading={loading} {...s} />
        ))}
      </div>

      {/* Quick Actions */}
      <Card className="animate-card-enter stagger-2">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xs font-bold uppercase tracking-wider text-[#f7c948]">
            Quick Actions
          </h2>
          <span className="text-[11px] text-[#9aa8ba] font-mono">1-Tap Shortcuts</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {quickActions.map((qa, i) => (
            <Link
              key={i}
              href={qa.href}
              className={`interactive-card p-4 rounded-2xl bg-[#090e17] hover:bg-[#0f1722] border ${qa.accent} text-left transition group`}
            >
              <div className={`w-10 h-10 rounded-xl ${qa.bg} flex items-center justify-center mb-3 group-hover:scale-105 transition-transform`}>
                {qa.icon}
              </div>
              <div className="font-bold text-white text-sm group-hover:text-[#f7c948] transition-colors">
                {qa.label}
              </div>
              <p className="text-xs text-[#9aa8ba] mt-0.5">{qa.sub}</p>
            </Link>
          ))}
        </div>
      </Card>

      {/* Active Booking */}
      {loading ? (
        <LoadingSkeleton rows={1} />
      ) : activeBooking ? (
        <Card className="space-y-6 border border-[#f7c948]/25 bg-[#0f1722] animate-card-enter stagger-3">
          {/* Active Booking Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-5 border-b border-[#f7c948]/15">
            <div className="space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <StatusBadge variant="success" dot>DEMO • CONFIRMED & READY</StatusBadge>
                <span className="text-xs font-mono font-bold text-[#f7c948]">
                  Ref: {activeBooking.bookingReference}
                </span>
                <span className="text-xs text-[#9aa8ba]">• Terminal 1 Arrivals</span>
              </div>
              <h3 className="text-xl font-black text-white tracking-tight">Cyberabad Express Shared Ride</h3>
              <p className="text-xs text-[#9aa8ba]">
                IndiGo 6E 532 • Arrival: 10:00 AM → 10:30 AM Slot Window
              </p>
            </div>
            <div className="text-right shrink-0">
              <div className="text-3xl font-black text-[#f7c948]">
                ₹{activeBooking.fareAmountINR}
              </div>
              <div className="text-xs text-[#34d399] font-bold">Paid (Test Mode) • ₹1,050 Saved</div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Pickup Location */}
            <div className="space-y-3 p-4 rounded-2xl bg-[#090e17] border border-[#f7c948]/15">
              <div className="text-[11px] font-bold text-[#f7c948] uppercase tracking-wider">
                Pickup Zone at RGIA
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-5 h-5 text-[#34d399] shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-white text-sm">
                    {activeBooking.pickupPillar || "Terminal 1, Pillar 14"}
                  </div>
                  <div className="text-xs text-[#9aa8ba]">Shared Cab Zone, Outside Arrivals</div>
                </div>
              </div>
              <div className="p-3 rounded-xl bg-[#0c1320] border border-slate-800 text-xs space-y-1.5">
                <div className="text-[#9aa8ba]">Assigned Cab:</div>
                <div className="font-bold text-white">Toyota Innova Crysta (TS 08 UB 7712)</div>
                <div className="text-[#9aa8ba]">Driver: Ramesh Kumar • ★ 4.92 • Commercial Badge #0429</div>
              </div>
            </div>

            {/* Co-Passengers */}
            <div className="space-y-3 p-4 rounded-2xl bg-[#090e17] border border-[#f7c948]/15">
              <div className="text-[11px] font-bold text-[#f7c948] uppercase tracking-wider">
                Matched Co-Passengers (3 Seats)
              </div>
              <div className="space-y-2">
                {[
                  { name: "Rahul Sharma (You)", dest: "Gachibowli", order: 1, tag: "1st Drop" },
                  { name: "Priya Patel",         dest: "Kondapur",   order: 2, tag: "2nd Drop" },
                  { name: "Vikram Rao",           dest: "Madhapur",   order: 3, tag: "3rd Drop" },
                ].map(({ name, dest, order, tag }) => (
                  <div
                    key={order}
                    className="flex items-center justify-between text-xs p-2.5 rounded-xl bg-[#0c1320] border border-slate-800"
                  >
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-[#f7c948]/15 text-[#f7c948] text-[10px] font-bold flex items-center justify-center">
                        {order}
                      </span>
                      <span className="font-semibold text-white">{name}</span>
                    </div>
                    <span className="text-xs text-[#9aa8ba] font-mono">{dest} ({tag})</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Timing & Actions */}
            <div className="space-y-3 p-4 rounded-2xl bg-[#090e17] border border-[#f7c948]/15 flex flex-col justify-between">
              <div>
                <div className="text-[11px] font-bold text-[#f7c948] uppercase tracking-wider mb-1">
                  Flight & Landing Window
                </div>
                <div className="text-sm font-bold text-white">10:00 AM – 10:30 AM</div>
                <div className="text-xs text-[#9aa8ba] mt-1">Route: RGIA Shamshabad → ORR Exit 19 → Cyberabad</div>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-xs font-bold text-[#34d399] bg-[#34d399]/10 px-2.5 py-1 rounded-full border border-[#34d399]/25">
                    34.2 km • ~48 min total journey
                  </span>
                </div>
              </div>
              <Link
                href={`/book/payment/${activeBooking.id || "book-84920"}`}
                className="interactive-btn w-full py-3 rounded-xl bg-[#f7c948] hover:bg-[#ffd76a] text-[#090d14] font-bold text-xs text-center shadow-lg transition block"
              >
                View Boarding Pass & QR Code
              </Link>
            </div>
          </div>

          {/* Route Map */}
          <div className="pt-5 border-t border-[#f7c948]/15 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Navigation className="w-4 h-4 text-[#f7c948]" />
                <span className="text-xs font-bold text-white">Sample Route Preview – Outer Ring Road Corridor</span>
              </div>
              <span className="text-xs font-mono text-[#34d399]">No live GPS • Demo route</span>
            </div>
            <InteractiveMap
              originLat={RGIA_COORDINATES.lat}
              originLng={RGIA_COORDINATES.lng}
              originName="RGIA Terminal 1 (Pillar 14)"
              destinationLat={17.4401}
              destinationLng={78.3489}
              destinationName="Gachibowli (DLF Cybercity)"
              waypoints={[
                { name: "Kondapur",  lat: 17.4699, lng: 78.3578, area: "Botanical Garden" },
                { name: "Madhapur", lat: 17.4483, lng: 78.3915, area: "Inorbit Mall" },
              ]}
              height="300px"
            />
          </div>
        </Card>
      ) : (
        <Card className="animate-card-enter">
          <EmptyState
            icon={<Car className="w-8 h-8 text-[#f7c948]" />}
            title="No Active Shared Bookings"
            description="Book a shared cab from RGIA Hyderabad to your destination in under 2 minutes and save up to 75%."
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
      )}

      {/* Travel Recommendations */}
      <div className="space-y-4 animate-card-enter stagger-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-white">Available Shared Rides Now</h2>
            <p className="text-xs text-[#9aa8ba]">High-fit groups leaving RGIA Terminal 1 shortly</p>
          </div>
          <Link href="/book/flight" className="text-xs font-bold text-[#f7c948] hover:text-[#ffd76a] transition flex items-center gap-1">
            <span>Explore all corridors</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {recommendations.map((r, i) => (
            <Link key={i} href="/book/flight" className="block">
              <Card className="hover:border-[#f7c948]/40 transition-all cursor-pointer group p-5 bg-[#090e17]">
                <div className="flex items-start justify-between mb-3">
                  <div className="text-2xl p-2 rounded-xl bg-[#0c1320] border border-slate-800">{r.icon}</div>
                  <StatusBadge variant="info">Open Seats</StatusBadge>
                </div>
                <div className="font-bold text-white text-sm group-hover:text-[#f7c948] transition-colors">{r.dest}</div>
                <div className="text-xs text-[#9aa8ba] mt-0.5">{r.time} • Detour: {r.detour}</div>
                <div className="flex items-center justify-between mt-4 pt-3 border-t border-[#f7c948]/10">
                  <div className="flex items-center gap-1.5 text-xs text-[#9aa8ba]">
                    <Users className="w-3.5 h-3.5 text-[#f7c948]" />
                    <span>{r.passengers}/4 seats filled</span>
                  </div>
                  <div className="text-base font-black text-[#34d399]">{r.fare}<span className="text-xs font-normal text-[#9aa8ba]">/seat</span></div>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      {/* Recent Bookings */}
      {recentBookings.length > 0 && (
        <SectionCard
          title="Recent Bookings"
          subtitle="Your travel history and completed airport trips"
          action={
            <Link href="/bookings" className="text-xs font-bold text-[#f7c948] hover:text-[#ffd76a] transition">
              View all bookings →
            </Link>
          }
          className="animate-card-enter stagger-5"
        >
          <div className="space-y-3">
            {recentBookings.slice(0, 3).map((b: any) => (
              <div
                key={b.id}
                className="interactive-card flex items-center justify-between p-4 rounded-2xl bg-[#090e17] border border-[#f7c948]/15 hover:border-[#f7c948]/35 transition cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#0c1320] border border-[#f7c948]/20 flex items-center justify-center text-[#f7c948]">
                    <Car className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-mono font-bold text-white">{b.bookingReference}</div>
                    <div className="text-[11px] text-[#9aa8ba]">
                      RGIA → Gachibowli Corridor • {new Date(b.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                </div>
                <div className="text-right flex items-center gap-4">
                  <div>
                    <div className="text-sm font-black text-[#f7c948]">₹{b.fareAmountINR}</div>
                    <div className="text-[10px] text-[#9aa8ba]">Seat Share</div>
                  </div>
                  <StatusBadge variant={b.status === "CONFIRMED" ? "success" : b.status === "COMPLETED" ? "neutral" : "warning"}>
                    {b.status}
                  </StatusBadge>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>
      )}
    </DashboardShell>
  );
}
