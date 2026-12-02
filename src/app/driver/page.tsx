"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  Car, ShieldCheck, CheckCircle2, MapPin, Clock, TrendingUp,
  DollarSign, Users, Navigation, Play, Check, X, Phone,
  ToggleLeft, ToggleRight, Star, AlertCircle, ChevronRight,
  Activity,
} from "lucide-react";
import { DashboardShell } from "@/components/layout/Sidebar";
import {
  StatCard, Card, SectionCard, PrimaryButton, SecondaryButton,
  PageHeader, StatusBadge, EmptyState, LoadingSkeleton, useToast,
} from "@/components/ui";
import { RGIA_COORDINATES } from "@/lib/db/mock-data";

type RideStatus = "READY_AT_PILLAR" | "RIDE_STARTED" | "COMPLETED";

export default function DriverDashboardPage() {
  const { addToast } = useToast();
  const [driverData, setDriverData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [rideStatus, setRideStatus] = useState<RideStatus>("READY_AT_PILLAR");
  const [isOnline, setIsOnline] = useState(true);
  const [earningsTab, setEarningsTab] = useState<"today" | "week" | "month">("today");

  const fetchDriverData = useCallback(async () => {
    try {
      const res = await fetch("/api/driver?userId=user-driver-1");
      if (res.ok) {
        const data = await res.json();
        setDriverData(data);
      }
    } catch {
      addToast({ type: "error", message: "Failed to load driver data." });
    } finally {
      setLoading(false);
    }
  }, [addToast]);

  useEffect(() => { void fetchDriverData(); }, [fetchDriverData]);

  const handleStatusUpdate = async (status: RideStatus) => {
    setRideStatus(status);
    const messages: Record<RideStatus, string> = {
      READY_AT_PILLAR: "Status: Waiting at Pillar 14",
      RIDE_STARTED:    "Ride started! Navigate safely on ORR.",
      COMPLETED:       "Trip completed. Earnings credited! 🎉",
    };
    addToast({ type: "success", message: messages[status] });

    try {
      await fetch("/api/driver", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "update-ride-status",
          groupId: "group-hyd-cyberabad",
          driverId: driverData?.driver?.id || "dp-1",
          status: status === "COMPLETED" ? "COMPLETED" : "IN_PROGRESS",
        }),
      });
    } catch { /* silent */ }
  };

  const toggleOnline = () => {
    setIsOnline(!isOnline);
    addToast({
      type: isOnline ? "info" : "success",
      message: isOnline ? "You are now offline." : "You are now online and accepting rides!",
    });
  };

  const driver   = driverData?.driver;
  const vehicle  = driverData?.vehicle;
  const earnings = driverData?.earningsSummary;

  const earningsData = {
    today: { amount: earnings?.todayINR ?? 2450,    rides: 3,  label: "Today" },
    week:  { amount: earnings?.thisWeekINR ?? 14200, rides: 18, label: "This Week" },
    month: { amount: earnings?.totalINR ?? 58000,   rides: 72, label: "This Month" },
  };

  const passengers = [
    { name: "Rahul Sharma", drop: "Gachibowli (DLF Cybercity)", flight: "6E 532 • Gate 14B", status: "Arrived",   order: 1 },
    { name: "Priya Patel",  drop: "Kondapur (Botanical Garden)",  flight: "AI 839 • Gate 08A", status: "Baggage",  order: 2 },
    { name: "Vikram Rao",   drop: "Madhapur (Inorbit Mall)",     flight: "UK 871 • Gate 11",  status: "En Route", order: 3 },
  ];

  const statusConfig: Record<RideStatus, { label: string; color: string }> = {
    READY_AT_PILLAR: { label: "Waiting at Pillar 14 – All passengers gathering", color: "text-[#F2A541]" },
    RIDE_STARTED:    { label: "Ride In Progress – Outer Ring Road (ORR)",         color: "text-[#16A879]" },
    COMPLETED:       { label: "Trip Completed – Earnings Credited",               color: "text-[#246BFD]" },
  };

  return (
    <DashboardShell
      role="DRIVER"
      title="Airpool Driver Hub"
      subtitle="RGIA Hyderabad • Simulated driver and trip data"
      action={
        <button
          onClick={toggleOnline}
          className={`interactive-btn flex items-center gap-2 px-4 py-2 rounded-xl font-semibold text-sm transition cursor-pointer ${
            isOnline
              ? "bg-[#DCFCE7] text-[#16A879] border border-green-200 hover:bg-green-100"
              : "bg-[#F5F7FB] text-[#667085] border border-[#E4E9F0] hover:bg-[#E4E9F0]"
          }`}
        >
          {isOnline ? <ToggleRight className="w-4 h-4" /> : <ToggleLeft className="w-4 h-4" />}
          {isOnline ? "Online" : "Offline"}
        </button>
      }
    >
      {/* Driver Profile Header */}
      <Card>
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-[#101b2a] border border-[#f7c948]/30 text-[#f7c948] font-extrabold text-2xl flex items-center justify-center shadow-lg shrink-0">
              {driver?.name?.[0] ?? "R"}
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1 flex-wrap">
                <h1 className="text-xl font-bold text-white">{driver?.name ?? "Ramesh Kumar"}</h1>
                <StatusBadge variant="success" dot>Sample Driver Profile</StatusBadge>
              </div>
              <p className="text-xs text-[#9aa8ba]">
                Licence: {driver?.licenseNumber ?? "TS09 19991122097"} • Badge: {driver?.badgeNumber ?? "RGIA-CAB-0429"}
              </p>
              <div className="flex items-center gap-4 text-xs text-[#9aa8ba] mt-1.5 flex-wrap">
                <span className="flex items-center gap-1">
                  <Star className="w-3 h-3 text-[#f7c948] fill-current" />
                  <strong className="text-white">{driver?.rating ?? "4.92"}</strong> Rating
                </span>
                <span>•</span>
                <span><strong className="text-white">{driver?.totalRides ?? 1420}</strong> Trips</span>
                <span>•</span>
                <span>Pillar <strong className="text-[#f7c948]">14</strong></span>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#090e17] border border-[#f7c948]/20 shrink-0 text-right">
            <div className="text-xs font-bold text-[#f7c948] uppercase tracking-wider mb-1">
              Active Vehicle
            </div>
            <div className="font-bold text-white text-sm">
              {vehicle?.make ?? "Toyota"} {vehicle?.model ?? "Innova Crysta"} ({vehicle?.year ?? 2022})
            </div>
            <div className="text-xs font-mono font-bold text-[#9aa8ba] mt-0.5">
              {vehicle?.licensePlate ?? "TS 08 UB 7712"} • 4 Seats AC
            </div>
          </div>
        </div>
      </Card>

      {/* Earnings Cards */}
      <div>
        <div className="flex items-center justify-between gap-2 mb-4">
          <h2 className="text-base font-bold text-white">Driver Earnings & Payouts</h2>
          <div className="flex items-center border border-[#f7c948]/20 rounded-xl overflow-hidden bg-[#090e17] p-0.5">
            {(["today", "week", "month"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setEarningsTab(tab)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition cursor-pointer ${
                  earningsTab === tab
                    ? "bg-[#f7c948] text-[#090d14] font-bold"
                    : "text-[#9aa8ba] hover:text-white"
                }`}
              >
                {earningsData[tab].label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="sm:col-span-1 bg-[#0f1722] rounded-2xl border border-[#f7c948]/20 p-6 shadow-sm">
            <div className="text-xs font-bold text-[#9aa8ba] uppercase tracking-wider mb-2">
              {earningsData[earningsTab].label} Earnings
            </div>
            <div className="text-3xl font-black text-[#f7c948]">
              ₹{earningsData[earningsTab].amount.toLocaleString()}
            </div>
            <div className="text-xs text-[#34d399] font-semibold mt-1">
              {earningsData[earningsTab].rides} pooled trips completed
            </div>
          </div>
          <StatCard label="ORR Toll Reimbursements" value={`₹${earnings?.airportTollReimbursed ?? 640}`} change="Direct FASTag credit" icon={<Car className="w-4 h-4" />} color="blue" />
          <StatCard label="Lifetime Earnings" value={`₹${(earnings?.totalINR ?? 284000).toLocaleString()}`} change={`${driver?.totalRides ?? 1420} total trips`} icon={<TrendingUp className="w-4 h-4" />} color="green" />
        </div>
      </div>

      {/* Active Assignment */}
      <Card className="border border-[#f7c948]/30 bg-[#0f1722] shadow-[0_16px_40px_rgba(0,0,0,0.5)]">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-5 border-b border-[#f7c948]/15">
          <div>
            <StatusBadge variant="info" dot>DEMO ASSIGNMENT • RGIA TERMINAL 1</StatusBadge>
            <h2 className="text-xl font-black text-white mt-2">
              Cyberabad Express
            </h2>
            <p className="text-xs text-[#9aa8ba] mt-0.5">
              Gachibowli → Kondapur → Madhapur • IndiGo 6E 532 & Air India AI 839
            </p>
          </div>
          <div className="text-right shrink-0">
            <div className="text-xs text-[#9aa8ba] font-semibold uppercase tracking-wider">Total Payout</div>
            <div className="text-3xl font-black text-[#f7c948]">₹1,200</div>
            <div className="text-xs text-[#34d399] font-bold">ORR Toll included</div>
          </div>
        </div>

        {/* Passenger Manifest */}
        <div className="py-5 border-b border-[#f7c948]/15">
          <h3 className="text-xs font-bold text-[#f7c948] uppercase tracking-wider mb-3">
            Passenger Manifest — Meet at Pillar 14
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {passengers.map((p) => (
              <div key={p.order} className="p-3.5 rounded-xl bg-[#090e17] border border-[#f7c948]/15 space-y-1.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-[#f7c948]/15 text-[#f7c948] text-xs font-bold flex items-center justify-center">
                      {p.order}
                    </div>
                    <span className="font-bold text-white text-sm">{p.name}</span>
                  </div>
                  <StatusBadge
                    variant={p.status === "Arrived" ? "success" : p.status === "En Route" ? "info" : "warning"}
                  >
                    {p.status}
                  </StatusBadge>
                </div>
                <div className="text-xs text-[#9aa8ba]">Drop: {p.drop}</div>
                <div className="text-[11px] text-[#f7c948]/80 font-mono">{p.flight}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Driver Controls */}
        <div className="pt-5">
          <div className="p-4 rounded-2xl bg-[#090e17] text-white border border-[#f7c948]/15">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <div className="text-xs text-[#f7c948] font-bold uppercase tracking-wider mb-1">
                  Current Status
                </div>
                <div className={`font-bold ${statusConfig[rideStatus].color}`}>
                  {statusConfig[rideStatus].label}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
                <a
                  href="https://www.google.com/maps/dir/?api=1&origin=Rajiv+Gandhi+International+Airport+Hyderabad&destination=DLF+Cybercity+Gachibowli+Hyderabad&waypoints=Botanical+Garden+Kondapur+Hyderabad%7CInorbit+Mall+Madhapur+Hyderabad&travelmode=driving"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="interactive-btn px-4 py-2.5 rounded-xl bg-[#121c2b] hover:bg-[#18253a] text-[#f7c948] border border-[#f7c948]/20 font-bold text-xs flex items-center gap-1.5 transition"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  Google Maps GPS
                </a>

                {rideStatus === "READY_AT_PILLAR" && (
                  <button
                    onClick={() => handleStatusUpdate("RIDE_STARTED")}
                    className="interactive-btn px-5 py-2.5 rounded-xl bg-[#16A879] hover:bg-green-600 font-bold text-xs flex items-center gap-1.5 transition shadow cursor-pointer text-white"
                  >
                    <Play className="w-3.5 h-3.5" />
                    Start Shared Journey
                  </button>
                )}

                {rideStatus === "RIDE_STARTED" && (
                  <button
                    onClick={() => handleStatusUpdate("COMPLETED")}
                    className="interactive-btn px-5 py-2.5 rounded-xl bg-[#246BFD] hover:bg-blue-700 font-bold text-xs flex items-center gap-1.5 transition shadow cursor-pointer text-white"
                  >
                    <Check className="w-3.5 h-3.5" />
                    Complete All Drops
                  </button>
                )}

                {rideStatus === "COMPLETED" && (
                  <button
                    onClick={() => handleStatusUpdate("READY_AT_PILLAR")}
                    className="interactive-btn px-5 py-2.5 rounded-xl bg-slate-700 hover:bg-slate-600 font-bold text-xs flex items-center gap-1.5 transition cursor-pointer text-white"
                  >
                    Reset for Next Queue
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Quick Tools */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Emergency Support",  icon: <Phone className="w-5 h-5" />,    color: "bg-red-50 text-[#E34D59] border-red-200",    action: () => addToast({ type: "info", message: "Connecting to emergency support..." }) },
          { label: "Report an Issue",    icon: <AlertCircle className="w-5 h-5" />, color: "bg-[#FEF9C3] text-[#F2A541] border-amber-200", action: () => addToast({ type: "info", message: "Opening support ticket..." }) },
          { label: "My Earnings",        icon: <DollarSign className="w-5 h-5" />,  color: "bg-[#DCFCE7] text-[#16A879] border-green-200", action: () => {} },
          { label: "Vehicle Check",      icon: <Car className="w-5 h-5" />,          color: "bg-[#EAF2FF] text-[#246BFD] border-blue-200",  action: () => {} },
        ].map(({ label, icon, color, action }) => (
          <button
            key={label}
            onClick={action}
            className={`interactive-card p-4 rounded-2xl border text-left hover:shadow-md transition cursor-pointer ${color}`}
          >
            <div className="mb-2">{icon}</div>
            <div className="text-xs font-bold">{label}</div>
          </button>
        ))}
      </div>
    </DashboardShell>
  );
}
