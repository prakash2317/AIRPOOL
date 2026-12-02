"use client";

import React, { useState, useEffect, Suspense, useMemo, useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import {
  Sparkles,
  Users,
  Clock,
  MapPin,
  TrendingDown,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  Car,
  Navigation,
  Check,
  Plane,
} from "lucide-react";
import { MatchRecommendation } from "@/lib/ai/smart-match";
import { AirplaneLoader } from "@/components/ui";

function MatchingContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const flightNumber = searchParams.get("flight") || "6E 532";
  const arrivalTime = searchParams.get("time") || "10:00 AM";
  const destinationId = searchParams.get("dest") || "dest-gachibowli";
  const passengers = parseInt(searchParams.get("passengers") || "1", 10);

  const [isSearching, setIsSearching] = useState(true);
  const [scanStep, setScanStep] = useState(0);
  const [scanProgress, setScanProgress] = useState(15);
  const [matches, setMatches] = useState<MatchRecommendation[]>([]);
  const [selectedMatch, setSelectedMatch] = useState<MatchRecommendation | null>(null);
  const [error, setError] = useState<string | null>(null);

  const scanStages = useMemo(
    () => [
      {
        title: `Tracking Flight ${flightNumber} arrival slot at RGIA`,
        detail: "Verifying live landing runway & baggage reclaim at Terminal 1",
      },
      {
        title: "Scanning Outer Ring Road (ORR) corridor waypoints",
        detail: "Mapping Gachibowli, Financial District & Cyberabad exits",
      },
      {
        title: "Evaluating co-passenger route detour tolerances",
        detail: "Strict limit: maximum +12 mins additional travel time",
      },
      {
        title: "Synthesizing 75% shared fare SmartMatch clusters",
        detail: "Pairing with verified commercial Innova Crysta cabs at Pillar 14",
      },
    ],
    [flightNumber]
  );

  const executeMatching = useCallback(async () => {
    setIsSearching(true);
    setScanStep(0);
    setScanProgress(15);
    setError(null);

    // Smoothly step through AI telemetry scanning stages
    const timer1 = setTimeout(() => { setScanStep(1); setScanProgress(40); }, 500);
    const timer2 = setTimeout(() => { setScanStep(2); setScanProgress(72); }, 1100);
    const timer3 = setTimeout(() => { setScanStep(3); setScanProgress(94); }, 1700);

    try {
      const [res] = await Promise.all([
        fetch("/api/matching", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            destinationId,
            flightNumber,
            arrivalTimeStr: arrivalTime,
            passengerCount: passengers,
          }),
        }),
        new Promise((resolve) => setTimeout(resolve, 2200)),
      ]);

      if (!res.ok) {
        throw new Error("Unable to fetch AI matches");
      }

      const data = await res.json();
      setMatches(data.matches || []);
      if (data.matches && data.matches.length > 0) {
        setSelectedMatch(data.matches[0]);
      }
    } catch (err: any) {
      setError(err.message || "Failed to find matching groups");
    } finally {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      setIsSearching(false);
    }
  }, [arrivalTime, destinationId, flightNumber, passengers]);

  useEffect(() => {
    void executeMatching();
  }, [executeMatching]);

  const handleSelectGroup = (match: MatchRecommendation) => {
    setSelectedMatch(match);
  };

  const handleProceedToConfirmation = () => {
    if (!selectedMatch) return;
    router.push(`/book/confirm/${selectedMatch.groupId}`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#070b12] text-[#f5f7fa]">
      <Navbar />

      <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-page-enter">
        {/* Step Indicator */}
        <div className="flex items-center justify-between max-w-md mx-auto mb-8">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-[#34d399] text-[#081218] font-bold text-xs flex items-center justify-center shadow-[0_0_12px_rgba(52,211,153,0.35)]">
              ✓
            </span>
            <span className="text-xs font-semibold text-slate-300">Flight</span>
          </div>
          <div className="flex-1 h-0.5 bg-[#f7c948]/30 mx-3" />
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-[#34d399] text-[#081218] font-bold text-xs flex items-center justify-center shadow-[0_0_12px_rgba(52,211,153,0.35)]">
              ✓
            </span>
            <span className="text-xs font-semibold text-slate-300">Destination</span>
          </div>
          <div className="flex-1 h-0.5 bg-[#f7c948] mx-3" />
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-[#f7c948] text-[#081218] font-bold text-xs flex items-center justify-center shadow-[0_0_16px_rgba(247,201,72,0.4)]">
              3
            </span>
            <span className="text-xs font-bold text-[#f7c948]">SmartMatch AI</span>
          </div>
          <div className="flex-1 h-0.5 bg-[#f7c948]/20 mx-3" />
          <div className="flex items-center gap-2 opacity-50">
            <span className="w-8 h-8 rounded-full bg-[#182230] text-slate-400 font-bold text-xs flex items-center justify-center">
              4
            </span>
            <span className="text-xs font-semibold text-slate-400">Confirm</span>
          </div>
        </div>

        {/* Searching Animated State */}
        {isSearching ? (
          <div className="aviation-card rounded-3xl p-8 sm:p-14 text-center max-w-2xl mx-auto space-y-8 relative overflow-hidden border border-[#f7c948]/30 shadow-[0_24px_60px_rgba(0,0,0,0.7)] animate-card-enter">
            {/* Holographic Laser Scan Beam */}
            <div className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#f7c948] to-transparent shadow-[0_0_15px_#f7c948] animate-laser-scan pointer-events-none" />

            {/* Radar Visual HUD */}
            <div className="relative w-36 h-36 mx-auto flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border border-[#f7c948]/25 animate-pulse-ring" />
              <div className="absolute inset-3 rounded-full border border-[#f7c948]/35" />
              <div className="absolute inset-6 rounded-full border border-dashed border-[#7cc4ff]/40 animate-radar" />
              <div className="absolute inset-10 rounded-full border border-[#34d399]/30" />

              {/* Sweeping Center Core */}
              <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-[#090e17] via-[#101b2a] to-[#1c2e47] flex items-center justify-center text-white relative shadow-[0_0_35px_rgba(247,201,72,0.25)] border border-[#f7c948]/50">
                <div className="animate-plane-fly">
                  <Plane className="w-8 h-8 text-[#f7c948]" />
                </div>
              </div>

              {/* Orbital Target Blips */}
              <div className="absolute top-2 right-4 w-2.5 h-2.5 rounded-full bg-[#34d399] shadow-[0_0_10px_#34d399] animate-ping" />
              <div className="absolute bottom-4 left-3 w-2 h-2 rounded-full bg-[#7cc4ff] shadow-[0_0_8px_#7cc4ff] animate-pulse" />
            </div>

            {/* Live Telemetry Progress */}
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f7c948]/10 border border-[#f7c948]/30 text-xs font-mono text-[#f7c948] uppercase tracking-wider">
                <span className="w-2 h-2 rounded-full bg-[#34d399] animate-pulse" />
                Live RGIA SmartMatch Engine
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#f5f7fa] tracking-tight">
                Synthesizing Flight Groups...
              </h2>
              <p className="text-sm text-[#9aa8ba] max-w-lg mx-auto leading-relaxed">
                Evaluating RGIA runway arrivals, Outer Ring Road expressway waypoints, and vehicle capacities for optimal passenger grouping.
              </p>
            </div>

            {/* Progress Bar & Telemetry */}
            <div className="space-y-2 max-w-md mx-auto">
              <div className="flex justify-between text-xs font-mono text-[#9aa8ba]">
                <span className="text-[#f7c948] font-bold">SCAN PROGRESS</span>
                <span>{scanProgress}%</span>
              </div>
              <div className="w-full bg-[#0a101b] h-2 rounded-full overflow-hidden p-0.5 border border-[#f7c948]/20">
                <div
                  className="bg-gradient-to-r from-[#f7c948] to-[#34d399] h-full rounded-full transition-all duration-500 ease-out shadow-[0_0_10px_rgba(247,201,72,0.4)]"
                  style={{ width: `${scanProgress}%` }}
                />
              </div>
            </div>

            {/* Step-by-Step Scan Stages */}
            <div className="space-y-2.5 text-xs text-left max-w-md mx-auto pt-2">
              {scanStages.map((stage, idx) => {
                const isDone = idx < scanStep;
                const isCurrent = idx === scanStep;
                return (
                  <div
                    key={idx}
                    className={`flex items-start gap-3 p-3 rounded-2xl border transition-all duration-300 ${
                      isCurrent
                        ? "bg-[#101b2a] border-[#f7c948]/40 shadow-[0_4px_16px_rgba(247,201,72,0.12)] translate-x-1"
                        : isDone
                        ? "bg-[#0c1320] border-[#34d399]/20 opacity-80"
                        : "bg-[#070b12] border-white/5 opacity-40"
                    }`}
                  >
                    <div className="mt-0.5 shrink-0">
                      {isDone ? (
                        <CheckCircle2 className="w-4 h-4 text-[#34d399]" />
                      ) : isCurrent ? (
                        <div className="w-4 h-4 rounded-full border-2 border-[#f7c948] border-t-transparent animate-spin" />
                      ) : (
                        <div className="w-4 h-4 rounded-full border border-slate-600" />
                      )}
                    </div>
                    <div>
                      <div
                        className={`font-semibold ${
                          isCurrent ? "text-[#f7c948]" : isDone ? "text-[#f5f7fa]" : "text-slate-400"
                        }`}
                      >
                        {stage.title}
                      </div>
                      <div className="text-[11px] text-[#9aa8ba] mt-0.5">{stage.detail}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="space-y-8 animate-page-enter">
            {/* Results Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-2 border-b border-[#f7c948]/15">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#34d399]/15 text-[#34d399] border border-[#34d399]/30 text-xs font-bold mb-2">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Matches Found ({matches.length} Compatible Groups Forming)</span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-[#f5f7fa] tracking-tight">
                  Recommended Shared Cab Groups
                </h1>
                <p className="text-xs text-[#9aa8ba] mt-1 font-mono">
                  Arriving at RGIA Terminal 1 between 10:00 AM – 10:30 AM
                </p>
              </div>

              <button
                type="button"
                onClick={executeMatching}
                className="interactive-btn px-4 py-2.5 rounded-xl border border-[#f7c948]/30 bg-[#0f1722] text-[#f7c948] hover:bg-[#152336] text-xs font-semibold flex items-center gap-2 transition"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Re-scan Flights</span>
              </button>
            </div>

            {error && (
              <div className="p-4 bg-rose-950/50 border border-rose-500/40 text-rose-200 text-xs rounded-2xl flex items-center gap-2 animate-slide-up">
                <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
                <span>{error}</span>
              </div>
            )}

            {/* Matches Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Group Recommendation Cards */}
              <div className="lg:col-span-7 space-y-4">
                {matches.map((match, idx) => {
                  const isSelected = selectedMatch?.groupId === match.groupId;
                  return (
                    <div
                      key={match.groupId}
                      onClick={() => handleSelectGroup(match)}
                      className={`interactive-card p-6 rounded-3xl border cursor-pointer relative overflow-hidden transition-all duration-200 animate-card-enter stagger-${
                        (idx % 5) + 1
                      } ${
                        isSelected
                          ? "bg-[#121c2c] border-[#f7c948] shadow-[0_20px_45px_rgba(247,201,72,0.18)] ring-2 ring-[#f7c948]/40"
                          : "bg-[#0b1220] border-[#f7c948]/15 hover:border-[#f7c948]/35 shadow-sm"
                      }`}
                    >
                      {/* Top Match Badge */}
                      <div className="flex items-center justify-between pb-3.5 border-b border-white/5 mb-4">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#090e17] via-[#101b2a] to-[#1c2e47] border border-[#f7c948]/40 text-[#f7c948] font-extrabold flex items-center justify-center text-sm shadow-[0_0_20px_rgba(247,201,72,0.2)]">
                            {match.compatibilityScore}%
                          </div>
                          <div>
                            <div className="text-xs font-bold text-[#f7c948] uppercase tracking-wider">
                              SmartMatch Score
                            </div>
                            <h3 className="font-bold text-[#f5f7fa] text-base">
                              {match.groupTitle}
                            </h3>
                          </div>
                        </div>

                        <div className="text-right">
                          <div className="text-2xl font-black text-[#f7c948]">
                            ₹{match.sharedFareINR}
                          </div>
                          <div className="text-[11px] font-bold text-[#34d399]">
                            Save {match.savingsPercentage}% vs ₹{match.soloFareINR}
                          </div>
                        </div>
                      </div>

                      {/* Co-Passengers Strip */}
                      <div className="space-y-3">
                        <div className="text-xs font-bold text-[#9aa8ba] uppercase tracking-wider">
                          Co-Passengers Traveling With You:
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                          {match.existingPassengers.map((p, pIdx) => (
                            <div
                              key={pIdx}
                              className="p-3 rounded-2xl bg-[#070b12] border border-[#f7c948]/10 text-xs space-y-1 hover:border-[#f7c948]/25 transition"
                            >
                              <div className="font-bold text-[#f5f7fa]">
                                {p.passengerName}
                              </div>
                              <div className="text-[11px] text-[#9aa8ba]">
                                {p.destination.areaName}
                              </div>
                              <div className="text-[10px] text-[#7cc4ff] font-mono mt-0.5">
                                Arr: {p.arrivalTime} ({p.flightNumber})
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Route & Vehicle Stats */}
                      <div className="grid grid-cols-3 gap-3 pt-4 border-t border-white/5 mt-4 text-center text-xs">
                        <div className="p-2.5 rounded-xl bg-[#070b12] border border-white/5">
                          <span className="text-[#9aa8ba] block text-[10px]">Vehicle</span>
                          <span className="font-bold text-[#f5f7fa]">{match.vehicleType}</span>
                        </div>
                        <div className="p-2.5 rounded-xl bg-[#070b12] border border-white/5">
                          <span className="text-[#9aa8ba] block text-[10px]">Detour Added</span>
                          <span className="font-bold text-[#7cc4ff]">
                            +{match.estimatedDetourMinutes} mins
                          </span>
                        </div>
                        <div className="p-2.5 rounded-xl bg-[#070b12] border border-white/5">
                          <span className="text-[#9aa8ba] block text-[10px]">Pickup Pillar</span>
                          <span className="font-bold text-[#34d399]">Pillar 14 (RGIA)</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Right Column: AI Explanation & Confirmation Panel */}
              <div className="lg:col-span-5 space-y-6">
                {selectedMatch && (
                  <div className="aviation-card rounded-3xl p-6 sm:p-7 border border-[#f7c948]/30 shadow-2xl space-y-6 sticky top-24 animate-card-enter">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#f7c948]">
                      <Sparkles className="w-4 h-4 text-[#f7c948] animate-spin" />
                      <span>Gemini AI Group Assessment</span>
                    </div>

                    <div className="bg-[#070b12] rounded-2xl p-4 border border-[#f7c948]/20 text-xs text-[#f5f7fa] leading-relaxed space-y-2 shadow-inner">
                      <p className="font-medium italic">
                        &quot;{selectedMatch.aiExplanation}&quot;
                      </p>
                    </div>

                    {/* Planned Drop-off Sequence */}
                    <div className="space-y-3">
                      <div className="text-xs font-bold text-[#9aa8ba] uppercase tracking-wider">
                        Optimized Drop-Off Sequence:
                      </div>
                      <div className="space-y-2 text-xs">
                        <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-[#121c2b] border border-[#f7c948]/20 font-semibold text-[#f5f7fa]">
                          <span className="w-5 h-5 rounded-full bg-[#f7c948] text-[#081218] flex items-center justify-center text-[10px] font-bold">
                            1
                          </span>
                          <span>Pickup: RGIA Terminal 1, Pillar 14</span>
                        </div>
                        <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-[#070b12] border border-white/5 text-[#f5f7fa]">
                          <span className="w-5 h-5 rounded-full bg-[#7cc4ff] text-[#081218] flex items-center justify-center text-[10px] font-bold">
                            2
                          </span>
                          <span>Drop 1: Gachibowli (DLF Cybercity)</span>
                        </div>
                        <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-[#070b12] border border-white/5 text-[#f5f7fa]">
                          <span className="w-5 h-5 rounded-full bg-[#7cc4ff] text-[#081218] flex items-center justify-center text-[10px] font-bold">
                            3
                          </span>
                          <span>Drop 2: Kondapur (Botanical Garden)</span>
                        </div>
                        <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-[#070b12] border border-white/5 text-[#f5f7fa]">
                          <span className="w-5 h-5 rounded-full bg-[#34d399] text-[#081218] flex items-center justify-center text-[10px] font-bold">
                            4
                          </span>
                          <span>Drop 3: Madhapur (Inorbit Mall)</span>
                        </div>
                      </div>
                    </div>

                    {/* Fare Summary Breakdown */}
                    <div className="p-4 rounded-2xl bg-[#070b12] border border-[#f7c948]/20 space-y-2.5 text-xs">
                      <div className="flex justify-between text-[#9aa8ba]">
                        <span>Total Commercial Cab Fare:</span>
                        <span className="font-semibold text-[#f5f7fa]">₹1,200</span>
                      </div>
                      <div className="flex justify-between text-[#9aa8ba]">
                        <span>Number of Co-Passengers:</span>
                        <span className="font-semibold text-[#f5f7fa]">4 Passengers</span>
                      </div>
                      <div className="flex justify-between text-[#9aa8ba]">
                        <span>Expressway Toll (ORR):</span>
                        <span className="font-semibold text-[#34d399]">Included</span>
                      </div>
                      <div className="pt-2.5 border-t border-white/10 flex justify-between items-center text-sm font-bold text-[#f5f7fa]">
                        <span>Your Individual Share:</span>
                        <span className="text-[#f7c948] text-xl font-black">
                          ₹{selectedMatch.sharedFareINR}
                        </span>
                      </div>
                    </div>

                    {/* Explicit Passenger Consent Button */}
                    <div className="space-y-2 pt-2">
                      <button
                        type="button"
                        onClick={handleProceedToConfirmation}
                        className="interactive-btn w-full py-4 rounded-2xl bg-[#f7c948] hover:bg-[#ffd76a] active:bg-[#f1bc2f] text-[#081218] font-black text-sm shadow-[0_12px_30px_rgba(247,201,72,0.35)] transition flex items-center justify-center gap-2"
                      >
                        <span>Join Group & Review Ride</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                      <p className="text-[11px] text-center text-[#9aa8ba]">
                        Explicit passenger confirmation required before seat reservation.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default function MatchingPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#070b12]">
          <AirplaneLoader message="Calibrating SmartMatch AI..." />
        </div>
      }
    >
      <MatchingContent />
    </Suspense>
  );
}
