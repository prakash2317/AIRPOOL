"use client";

import React, { useState, useEffect, useCallback } from "react";
import {
  Users, Car, TrendingUp, ShieldCheck, CheckCircle2, XCircle,
  RefreshCw, Search, AlertTriangle, Clock, Sparkles, HelpCircle,
  BarChart3, DollarSign, MapPin, Settings, ArrowUp, ArrowDown,
  Activity, Zap, FileText,
} from "lucide-react";
import { DashboardShell } from "@/components/layout/Sidebar";
import {
  StatCard, Card, SectionCard, PrimaryButton, SecondaryButton,
  PageHeader, StatusBadge, EmptyState, LoadingSkeleton,
  SearchField, Modal, ConfirmDialog, useToast,
} from "@/components/ui";

export default function AdminDashboardPage() {
  const { addToast } = useToast();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState<"OVERVIEW" | "DRIVERS" | "BOOKINGS" | "PARAMETERS" | "TICKETS">("OVERVIEW");
  const [weights, setWeights] = useState({
    routeSimilarityWeight: 40,
    timeCompatibilityWeight: 25,
    detourToleranceWeight: 20,
    capacityFitWeight: 15,
  });
  const [resetConfirm, setResetConfirm] = useState(false);
  const [resetting, setResetting] = useState(false);

  const fetchAdminData = useCallback(async () => {
    try {
      const res = await fetch("/api/admin");
      if (res.ok) {
        const json = await res.json();
        setData(json);
        if (json.matchingParams) {
          setWeights((prev) => ({ ...prev, ...json.matchingParams }));
        }
      }
    } catch {
      addToast({ type: "error", message: "Failed to load admin data." });
    } finally {
      setLoading(false);
    }
  }, [addToast]);

  useEffect(() => { void fetchAdminData(); }, [fetchAdminData]);

  const handleVerifyDriver = async (driverId: string, status: "VERIFIED" | "REJECTED") => {
    try {
      const res = await fetch("/api/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "verify-driver", driverId, status }),
      });
      if (res.ok) {
        addToast({ type: "success", message: `Driver ${status === "VERIFIED" ? "approved" : "rejected"} successfully.` });
        fetchAdminData();
      }
    } catch {
      addToast({ type: "error", message: "Action failed." });
    }
  };

  const handleSaveWeights = async () => {
    try {
      await fetch("/api/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "update-matching-parameters", params: weights }),
      });
      addToast({ type: "success", title: "Saved!", message: "SmartMatch AI algorithm weights updated." });
    } catch {
      addToast({ type: "error", message: "Failed to save weights." });
    }
  };

  const handleReset = async () => {
    setResetting(true);
    try {
      await fetch("/api/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "reset-demo" }),
      });
      addToast({ type: "success", message: "Demo data restored to initial state." });
      fetchAdminData();
    } catch {
      addToast({ type: "error", message: "Reset failed." });
    } finally {
      setResetting(false);
      setResetConfirm(false);
    }
  };

  const metrics = data?.metrics || {};
  const drivers = data?.drivers || [];
  const bookings = data?.bookings || [];
  const tickets = data?.tickets || [];

  const filteredDrivers = drivers.filter(
    (d: any) =>
      !search ||
      d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.licenseNumber?.toLowerCase().includes(search.toLowerCase())
  );

  const filteredBookings = bookings.filter(
    (b: any) =>
      !search ||
      b.bookingReference?.toLowerCase().includes(search.toLowerCase()) ||
      b.passengerId?.toLowerCase().includes(search.toLowerCase())
  );

  const tabs = [
    { id: "OVERVIEW",    label: "Overview",    icon: <BarChart3 className="w-4 h-4" /> },
    { id: "DRIVERS",     label: "Drivers",     icon: <Car className="w-4 h-4" /> },
    { id: "BOOKINGS",    label: "Bookings",    icon: <FileText className="w-4 h-4" /> },
    { id: "PARAMETERS",  label: "AI Config",   icon: <Sparkles className="w-4 h-4" /> },
    { id: "TICKETS",     label: `Support (${tickets.length})`, icon: <HelpCircle className="w-4 h-4" /> },
  ] as const;

  const statCards = [
    { label: "Sample Passengers",  value: metrics.totalPassengers ?? 5,   icon: <Users className="w-4 h-4" />,     color: "blue"   as const },
    { label: "Sample Driver Profiles", value: metrics.totalDrivers ?? 2,      icon: <Car className="w-4 h-4" />,       color: "blue"   as const },
    { label: "Sample Profiles Marked Verified",   value: metrics.verifiedDrivers ?? 2,   icon: <ShieldCheck className="w-4 h-4" />, color: "green" as const },
    { label: "Sample Bookings",     value: metrics.totalBookings ?? 2,      icon: <FileText className="w-4 h-4" />,  color: "blue"   as const },
    { label: "Sample Active Rides",       value: metrics.activeRides ?? 2,        icon: <Activity className="w-4 h-4" />,  color: "purple" as const },
    { label: "Sample Completed Rides",          value: metrics.completedRides ?? 14,    icon: <CheckCircle2 className="w-4 h-4" />, color: "green" as const },
    { label: "Sample Revenue",   value: `₹${metrics.totalRevenueINR ?? 700}`, icon: <DollarSign className="w-4 h-4" />, color: "green" as const },
    { label: "Sample Avg. Occupancy",      value: `${metrics.avgPassengersPerRide ?? 3.4}/4`, icon: <Users className="w-4 h-4" />, color: "orange" as const },
  ];

  return (
    <DashboardShell
      role="ADMIN"
      title="Airpool Operations"
      subtitle="RGIA Hyderabad • Simulated demo data"
      action={
        <SecondaryButton
          onClick={() => setResetConfirm(true)}
          icon={<RefreshCw className="w-3.5 h-3.5" />}
          size="sm"
        >
          Reset Demo
        </SecondaryButton>
      }
    >
      {/* Header */}
      <PageHeader
        title="Operations Dashboard"
        subtitle="Sample metrics and driver records • Not connected to live airport systems • Verification not validated"
        badge="Airpool Demo Operations"
        action={
          <div className="flex items-center gap-2 text-xs">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#16A879] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#16A879]" />
            </span>
            <span className="text-[#16A879] font-semibold">Demo data</span>
            <span className="text-[#667085]">Simulated metrics • Not live</span>
          </div>
        }
      />

      {/* Stats Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
        {statCards.map((s, i) => (
          <StatCard key={i} loading={loading} {...s} />
        ))}
      </div>

      {/* Tabs */}
      <div className="border-b border-[#E4E9F0] overflow-x-auto">
        <div className="flex gap-0.5 min-w-max">
          {tabs.map(({ id, label, icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`flex items-center gap-2 px-4 py-2.5 text-sm font-semibold border-b-2 transition whitespace-nowrap ${
                activeTab === id
                  ? "border-[#246BFD] text-[#246BFD]"
                  : "border-transparent text-[#667085] hover:text-[#182230] hover:bg-[#F5F7FB]"
              }`}
            >
              {icon}
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* ── OVERVIEW TAB ── */}
      {activeTab === "OVERVIEW" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Daily Bookings Chart */}
            <SectionCard title="Daily Bookings" subtitle="Last 7 days — Hyderabad RGIA">
              <div className="flex items-end gap-2 h-32">
                {[12, 18, 15, 22, 19, 28, 24].map((h, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1">
                    <div
                      className="w-full rounded-t-lg bg-[#246BFD]/80 hover:bg-[#246BFD] transition-all cursor-pointer"
                      style={{ height: `${(h / 28) * 100}%` }}
                      title={`${h} bookings`}
                    />
                    <span className="text-[10px] text-[#667085]">
                      {["M", "T", "W", "T", "F", "S", "S"][i]}
                    </span>
                  </div>
                ))}
              </div>
            </SectionCard>

            {/* Revenue Chart */}
            <SectionCard title="Weekly Revenue" subtitle="Platform commission — Hyderabad">
              <div className="flex items-end gap-2 h-32">
                {[2400, 3600, 3000, 4400, 3800, 5600, 4800].map((v, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1">
                    <div
                      className="w-full rounded-t-lg bg-[#16A879]/80 hover:bg-[#16A879] transition-all cursor-pointer"
                      style={{ height: `${(v / 5600) * 100}%` }}
                      title={`₹${v}`}
                    />
                    <span className="text-[10px] text-[#667085]">
                      {["M", "T", "W", "T", "F", "S", "S"][i]}
                    </span>
                  </div>
                ))}
              </div>
            </SectionCard>
          </div>

          {/* Quick Stats Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { label: "Match Success Rate",     val: "92.3%",    icon: <Sparkles className="w-4 h-4" />,    color: "text-[#f7c948] bg-[#f7c948]/10" },
              { label: "Avg Fare Savings",        val: "₹875",     icon: <TrendingUp className="w-4 h-4" />,  color: "text-[#34d399] bg-[#34d399]/10" },
              { label: "Avg Group Size",          val: "3.4 pax",  icon: <Users className="w-4 h-4" />,       color: "text-[#7cc4ff] bg-[#7cc4ff]/10" },
            ].map(({ label, val, icon, color }) => (
              <div key={label} className="interactive-card bg-[#0f1722] rounded-2xl border border-[#f7c948]/20 p-5 shadow-sm flex items-center gap-4">
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${color}`}>
                  {icon}
                </div>
                <div>
                  <div className="text-xl font-extrabold text-white">{val}</div>
                  <div className="text-xs text-[#9aa8ba] font-medium">{label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── DRIVERS TAB ── */}
      {activeTab === "DRIVERS" && (
        <SectionCard
          title="Registered Commercial Drivers"
          subtitle="RGIA police verification & commercial transport permit"
          action={
            <SearchField
              value={search}
              onChange={setSearch}
              placeholder="Search drivers…"
              className="w-56"
            />
          }
        >
          {loading ? (
            <LoadingSkeleton rows={3} />
          ) : filteredDrivers.length === 0 ? (
            <EmptyState
              icon={<Car className="w-6 h-6" />}
              title="No drivers found"
              description={search ? "Try a different search term." : "No drivers registered yet."}
            />
          ) : (
            <div className="overflow-x-auto">
              <table className="ap-table">
                <thead>
                  <tr>
                    <th>Driver</th>
                    <th>Licence & Badge</th>
                    <th>Vehicle</th>
                    <th>Performance</th>
                    <th>Status</th>
                    <th className="text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredDrivers.map((d: any) => (
                    <tr key={d.id}>
                      <td>
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-xl bg-[#101D35] text-white font-bold text-sm flex items-center justify-center shrink-0">
                            {d.name?.[0]}
                          </div>
                          <div>
                            <div className="font-semibold text-[#182230] text-sm">{d.name}</div>
                            <div className="text-xs text-[#667085]">{d.phone}</div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <div className="font-mono text-sm text-[#182230]">{d.licenseNumber}</div>
                        <div className="text-xs text-[#16A879] font-semibold">
                          Badge: {d.badgeNumber || "RGIA-CAB-0429"}
                        </div>
                      </td>
                      <td>
                        <div className="font-semibold text-[#182230] text-sm">
                          {d.vehicle?.make} {d.vehicle?.model}
                        </div>
                        <div className="text-xs font-mono text-[#667085]">{d.vehicle?.licensePlate}</div>
                      </td>
                      <td>
                        <div className="font-bold text-[#182230] text-sm">★ {d.rating}</div>
                        <div className="text-xs text-[#667085]">{d.totalRides} trips</div>
                      </td>
                      <td>
                        <StatusBadge
                          variant={d.verificationStatus === "VERIFIED" ? "success" : d.verificationStatus === "REJECTED" ? "danger" : "warning"}
                          dot
                        >
                          {d.verificationStatus}
                        </StatusBadge>
                      </td>
                      <td className="text-right">
                        <div className="flex items-center gap-2 justify-end">
                          {d.verificationStatus !== "VERIFIED" && (
                            <button
                              onClick={() => handleVerifyDriver(d.id, "VERIFIED")}
                              className="px-3 py-1.5 rounded-lg bg-[#16A879] text-white font-semibold text-xs hover:bg-green-700 transition"
                            >
                              Approve
                            </button>
                          )}
                          {d.verificationStatus === "VERIFIED" && (
                            <button
                              onClick={() => handleVerifyDriver(d.id, "REJECTED")}
                              className="px-3 py-1.5 rounded-lg bg-red-50 text-[#E34D59] font-semibold text-xs hover:bg-red-100 transition border border-red-200"
                            >
                              Revoke
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </SectionCard>
      )}

      {/* ── BOOKINGS TAB ── */}
      {activeTab === "BOOKINGS" && (
        <SectionCard
          title="All Bookings"
          subtitle="Sample passenger bookings • Demo data"
          action={
            <SearchField
              value={search}
              onChange={setSearch}
              placeholder="Search bookings…"
              className="w-56"
            />
          }
        >
          {loading ? (
            <LoadingSkeleton rows={3} />
          ) : filteredBookings.length === 0 ? (
            <EmptyState
              icon={<FileText className="w-6 h-6" />}
              title="No bookings found"
              description={search ? "Try a different search." : "No bookings yet."}
            />
          ) : (
            <div className="overflow-x-auto">
              <table className="ap-table">
                <thead>
                  <tr>
                    <th>Reference</th>
                    <th>Passenger</th>
                    <th>Fare (INR)</th>
                    <th>Pickup Pillar</th>
                    <th>Ride Status</th>
                    <th>Payment</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredBookings.map((b: any) => (
                    <tr key={b.id}>
                      <td>
                        <span className="font-mono font-bold text-[#182230] text-xs">{b.bookingReference}</span>
                      </td>
                      <td>
                        <span className="text-sm text-[#667085] font-mono">{b.passengerId?.slice(-6)}</span>
                      </td>
                      <td>
                        <span className="font-bold text-[#182230]">₹{b.fareAmountINR}</span>
                      </td>
                      <td>
                        <span className="text-sm text-[#667085]">{b.pickupPillar}</span>
                      </td>
                      <td>
                        <StatusBadge
                          variant={
                            b.status === "CONFIRMED" ? "success"
                            : b.status === "COMPLETED" ? "neutral"
                            : b.status === "CANCELLED" ? "danger"
                            : "info"
                          }
                        >
                          {b.status}
                        </StatusBadge>
                      </td>
                      <td>
                        <StatusBadge variant={b.paymentStatus === "PAID" ? "success" : "warning"}>
                          {b.paymentStatus}
                        </StatusBadge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </SectionCard>
      )}

      {/* ── AI PARAMETERS TAB ── */}
      {activeTab === "PARAMETERS" && (
        <div className="max-w-2xl space-y-6">
          <Card>
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-1">
                <Sparkles className="w-5 h-5 text-[#246BFD]" />
                <h2 className="text-base font-bold text-[#182230]">SmartMatch AI Algorithm Weights</h2>
              </div>
              <p className="text-sm text-[#667085]">
                Fine-tune the recommendation model for passenger compatibility, detour limits and fare splitting.
              </p>
            </div>

            <div className="space-y-6">
              {[
                { key: "routeSimilarityWeight",   label: "Route & Corridor Similarity",         color: "#246BFD" },
                { key: "timeCompatibilityWeight", label: "Flight Arrival Time Compatibility",    color: "#246BFD" },
                { key: "detourToleranceWeight",   label: "Detour Tolerance Limit (Max 15 min)", color: "#16A879" },
                { key: "capacityFitWeight",       label: "Vehicle Capacity & Seating",          color: "#F2A541" },
              ].map(({ key, label, color }) => {
                const val = weights[key as keyof typeof weights];
                return (
                  <div key={key}>
                    <div className="flex justify-between text-xs font-semibold mb-2">
                      <span className="text-[#182230]">{label}</span>
                      <span style={{ color }} className="font-bold">{val}%</span>
                    </div>
                    <input
                      type="range"
                      min="5"
                      max="60"
                      value={val}
                      onChange={(e) =>
                        setWeights({ ...weights, [key]: parseInt(e.target.value, 10) })
                      }
                      className="w-full h-2 rounded-full appearance-none cursor-pointer"
                      style={{ accentColor: color }}
                    />
                  </div>
                );
              })}
            </div>

            <div className="flex items-center justify-between pt-6 border-t border-[#E4E9F0] mt-6">
              <div className="text-xs text-[#667085]">
                Total: {Object.values(weights).reduce((a, b) => a + b, 0)}%
                {Object.values(weights).reduce((a, b) => a + b, 0) !== 100 && (
                  <span className="text-[#E34D59] ml-2 font-semibold">⚠ Should sum to 100%</span>
                )}
              </div>
              <PrimaryButton onClick={handleSaveWeights} size="sm">
                Save Parameters
              </PrimaryButton>
            </div>
          </Card>

          {/* Platform Settings */}
          <SectionCard title="Platform Configuration" subtitle="Matching rules and commission settings">
            <div className="space-y-4">
              {[
                { label: "Matching Time Window",  val: "30 min",   hint: "Flight arrival grouping window" },
                { label: "Maximum Detour",        val: "15 min",   hint: "Max acceptable route detour" },
                { label: "Max Group Size",         val: "4 pax",    hint: "Maximum co-passengers per cab" },
                { label: "Platform Commission",    val: "8%",       hint: "Commission on total cab fare" },
                { label: "Free Cancellation",      val: "2 hrs",    hint: "Before flight arrival" },
              ].map(({ label, val, hint }) => (
                <div key={label} className="flex items-center justify-between py-2.5 border-b border-[#F5F7FB] last:border-0">
                  <div>
                    <div className="text-sm font-semibold text-[#182230]">{label}</div>
                    <div className="text-xs text-[#667085]">{hint}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-[#246BFD] bg-[#EAF2FF] px-3 py-1 rounded-lg">
                      {val}
                    </span>
                    <button className="p-1.5 text-[#667085] hover:text-[#246BFD] hover:bg-[#EAF2FF] rounded-lg transition">
                      <Settings className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>
      )}

      {/* ── TICKETS TAB ── */}
      {activeTab === "TICKETS" && (
        <SectionCard title="Customer Support Tickets" subtitle="Passenger queries and flight reschedule requests">
          {tickets.length === 0 ? (
            <EmptyState
              icon={<HelpCircle className="w-6 h-6" />}
              title="No open tickets"
              description="All passenger queries have been resolved."
            />
          ) : (
            <div className="space-y-3">
              {tickets.map((t: any) => (
                <div
                  key={t.id}
                  className="p-4 rounded-xl bg-[#F5F7FB] border border-[#E4E9F0] space-y-2 hover:bg-white hover:shadow-sm transition"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-[#182230]">{t.userName}</span>
                      <span className="text-xs text-[#667085] px-2 py-0.5 bg-white rounded-full border border-[#E4E9F0]">
                        {t.category}
                      </span>
                    </div>
                    <StatusBadge variant={t.status === "OPEN" ? "warning" : "success"}>
                      {t.status}
                    </StatusBadge>
                  </div>
                  <div className="font-semibold text-sm text-[#182230]">{t.subject}</div>
                  <p className="text-sm text-[#667085]">{t.message}</p>
                  <div className="flex items-center gap-2 pt-1">
                    <button className="text-xs font-semibold text-[#246BFD] hover:text-blue-700 transition">
                      Reply →
                    </button>
                    {t.status === "OPEN" && (
                      <button className="text-xs font-semibold text-[#667085] hover:text-[#182230] transition">
                        Mark Resolved
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </SectionCard>
      )}

      {/* Reset Confirm Dialog */}
      <ConfirmDialog
        open={resetConfirm}
        onClose={() => setResetConfirm(false)}
        onConfirm={handleReset}
        title="Reset Demo Data?"
        description="This will restore all demo data to the initial RGIA Hyderabad state. This action cannot be undone."
        confirmLabel="Reset Demo"
        danger
        loading={resetting}
      />
    </DashboardShell>
  );
}
