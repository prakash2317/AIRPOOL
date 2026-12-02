"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import {
  Plane,
  Calendar,
  Clock,
  Users,
  Briefcase,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  Info,
} from "lucide-react";

function FlightRegistrationContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [flightNumber, setFlightNumber] = useState(searchParams.get("flight") || "6E 532");
  const [airline, setAirline] = useState("IndiGo");
  const [scheduledDate, setScheduledDate] = useState("2026-10-30");
  const [scheduledTime, setScheduledTime] = useState("10:00 AM");
  const [originAirport, setOriginAirport] = useState("DEL (Indira Gandhi Intl, New Delhi)");
  const [passengerCount, setPassengerCount] = useState(1);
  const [luggageCount, setLuggageCount] = useState("1 Trolley + 1 Backpack");
  const [bookingReference, setBookingReference] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Pre-configured popular flights into Hyderabad (RGIA)
  const popularFlights = [
    {
      flightNumber: "6E 532",
      airline: "IndiGo",
      origin: "DEL (New Delhi)",
      time: "10:00 AM",
    },
    {
      flightNumber: "AI 839",
      airline: "Air India",
      origin: "BOM (Mumbai)",
      time: "10:15 AM",
    },
    {
      flightNumber: "UK 871",
      airline: "Vistara",
      origin: "BLR (Bengaluru)",
      time: "10:20 AM",
    },
    {
      flightNumber: "QP 1420",
      airline: "Akasa Air",
      origin: "MAA (Chennai)",
      time: "10:25 AM",
    },
    {
      flightNumber: "6E 214",
      airline: "IndiGo",
      origin: "CCU (Kolkata)",
      time: "10:30 AM",
    },
  ];

  const handleSelectPopular = (item: typeof popularFlights[0]) => {
    setFlightNumber(item.flightNumber);
    setAirline(item.airline);
    setScheduledTime(item.time);
    setOriginAirport(item.origin);
  };

  const handleContinue = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const flightData = {
      flightNumber,
      airline,
      scheduledDate,
      scheduledTime,
      originAirport,
      passengerCount,
      luggageCount,
      bookingReference,
      arrivalAirport: "HYD - Rajiv Gandhi International Airport",
    };

    localStorage.setItem("airpool_flight_booking", JSON.stringify(flightData));
    localStorage.removeItem("airportpool_flight_booking");

    // Move to Step 2: Destination Selection
    router.push(
      `/book/destination?flight=${encodeURIComponent(flightNumber)}&time=${encodeURIComponent(
        scheduledTime
      )}&passengers=${passengerCount}`
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#070b12]">
      <Navbar />

      <main className="flex-1 max-w-4xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-page-enter">
        <div className="flex items-center justify-between max-w-md mx-auto mb-8">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-[#f7c948] text-[#081218] font-bold text-xs flex items-center justify-center shadow-[0_0_12px_rgba(247,201,72,0.35)]">
              1
            </span>
            <span className="text-xs font-bold text-white">Flight</span>
          </div>
          <div className="flex-1 h-0.5 bg-[#f7c948]/20 mx-3" />
          <div className="flex items-center gap-2 opacity-50">
            <span className="w-8 h-8 rounded-full bg-[#182230] text-slate-300 font-bold text-xs flex items-center justify-center">
              2
            </span>
            <span className="text-xs font-semibold text-slate-300">Destination</span>
          </div>
          <div className="flex-1 h-0.5 bg-[#f7c948]/20 mx-3" />
          <div className="flex items-center gap-2 opacity-50">
            <span className="w-8 h-8 rounded-full bg-[#182230] text-slate-300 font-bold text-xs flex items-center justify-center">
              3
            </span>
            <span className="text-xs font-semibold text-slate-300">SmartMatch</span>
          </div>
          <div className="flex-1 h-0.5 bg-[#f7c948]/20 mx-3" />
          <div className="flex items-center gap-2 opacity-50">
            <span className="w-8 h-8 rounded-full bg-[#182230] text-slate-300 font-bold text-xs flex items-center justify-center">
              4
            </span>
            <span className="text-xs font-semibold text-slate-300">Confirm</span>
          </div>
        </div>

        <div className="aviation-card rounded-3xl p-6 sm:p-10 space-y-8 animate-card-enter">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f7c948]/10 text-[#f7c948] text-xs font-semibold mb-2 border border-[#f7c948]/20">
              <Plane className="w-3.5 h-3.5 transform -rotate-45" />
              <span>Step 1 of 4 • Arrival Details</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
              Register Your Arrival Flight
            </h1>
            <p className="text-sm text-slate-300 mt-1">
              Airpool synchronizes with your landing time at Rajiv Gandhi International Airport to find passengers stepping out of Terminal 1 at the same time.
            </p>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Popular Arriving Flights Today (Click to Auto-fill):
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              {popularFlights.map((item) => (
                <button
                  key={item.flightNumber}
                  type="button"
                  onClick={() => handleSelectPopular(item)}
                  className={`interactive-btn p-2.5 rounded-xl text-left border transition text-xs ${
                    flightNumber === item.flightNumber
                      ? "bg-[#f7c948] text-[#081218] border-[#f7c948] shadow-[0_4px_16px_rgba(247,201,72,0.3)] font-bold"
                      : "bg-[#0f1722] hover:bg-[#162131] border-[#f7c948]/15 text-slate-200 hover:border-[#f7c948]/30"
                  }`}
                >
                  <div className="font-bold">{item.flightNumber}</div>
                  <div className="text-[11px] opacity-75">{item.airline}</div>
                  <div className="text-[10px] opacity-75 mt-0.5">{item.time}</div>
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleContinue} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-200 mb-1">
                  Flight Number *
                </label>
                <input
                  type="text"
                  required
                  value={flightNumber}
                  onChange={(e) => setFlightNumber(e.target.value.toUpperCase())}
                  className="w-full px-4 py-2.5 bg-[#0f1722] border border-[#f7c948]/15 rounded-xl text-sm font-semibold text-white focus:ring-2 focus:ring-[#7cc4ff] focus:outline-none"
                  placeholder="e.g. 6E 532"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-200 mb-1">
                  Airline Name *
                </label>
                <input
                  type="text"
                  required
                  value={airline}
                  onChange={(e) => setAirline(e.target.value)}
                  className="w-full px-4 py-2.5 bg-[#0f1722] border border-[#f7c948]/15 rounded-xl text-sm text-white focus:ring-2 focus:ring-[#7cc4ff] focus:outline-none"
                  placeholder="e.g. IndiGo, Air India, Vistara"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-200 mb-1">
                  Arrival Airport
                </label>
                <div className="w-full px-4 py-2.5 bg-[#111d2b] border border-[#f7c948]/15 rounded-xl text-sm text-slate-200 font-semibold flex items-center justify-between">
                  <span>RGIA (HYD)</span>
                  <span className="text-[10px] bg-[#162131] px-1.5 py-0.5 rounded text-[#f7c948]">
                    Terminal 1
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-200 mb-1">
                  Scheduled Arrival Date *
                </label>
                <input
                  type="date"
                  required
                  value={scheduledDate}
                  onChange={(e) => setScheduledDate(e.target.value)}
                  className="w-full px-4 py-2.5 bg-[#0f1722] border border-[#f7c948]/15 rounded-xl text-sm text-white focus:ring-2 focus:ring-[#7cc4ff] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-200 mb-1">
                  Scheduled Arrival Time *
                </label>
                <input
                  type="text"
                  required
                  value={scheduledTime}
                  onChange={(e) => setScheduledTime(e.target.value)}
                  className="w-full px-4 py-2.5 bg-[#0f1722] border border-[#f7c948]/15 rounded-xl text-sm text-white focus:ring-2 focus:ring-[#7cc4ff] focus:outline-none"
                  placeholder="e.g. 10:00 AM"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-200 mb-1">
                  Passenger Count (Seats needed)
                </label>
                <select
                  value={passengerCount}
                  onChange={(e) => setPassengerCount(parseInt(e.target.value, 10))}
                  className="w-full px-4 py-2.5 bg-[#0f1722] border border-[#f7c948]/15 rounded-xl text-sm text-white focus:ring-2 focus:ring-[#7cc4ff] focus:outline-none"
                >
                  <option value={1}>1 Passenger (Solo Seat)</option>
                  <option value={2}>2 Passengers (Double Seat)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-200 mb-1">
                  Luggage Quantity
                </label>
                <select
                  value={luggageCount}
                  onChange={(e) => setLuggageCount(e.target.value)}
                  className="w-full px-4 py-2.5 bg-[#0f1722] border border-[#f7c948]/15 rounded-xl text-sm text-white focus:ring-2 focus:ring-[#7cc4ff] focus:outline-none"
                >
                  <option value="1 Cabin Bag Only">1 Cabin Bag Only</option>
                  <option value="1 Trolley + 1 Backpack">1 Trolley + 1 Backpack</option>
                  <option value="2 Large Suitcases">2 Large Suitcases</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-200 mb-1">
                  Flight PNR / Ref (Optional)
                </label>
                <input
                  type="text"
                  value={bookingReference}
                  onChange={(e) => setBookingReference(e.target.value.toUpperCase())}
                  className="w-full px-4 py-2.5 bg-[#0f1722] border border-[#f7c948]/15 rounded-xl text-sm text-white focus:ring-2 focus:ring-[#7cc4ff] focus:outline-none"
                  placeholder="e.g. W8X4K2"
                />
              </div>
            </div>

            {/* Flight Delay Protection Banner */}
            <div className="p-4 rounded-2xl bg-[#0f1722] border border-[#f7c948]/20 flex items-start gap-3 text-xs text-slate-200">
              <Info className="w-5 h-5 text-[#f7c948] shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-[#f7c948]">Automated Flight Delay Protection:</span> If your flight is delayed or lands ahead of schedule, our SmartMatch algorithm dynamically updates your pickup pillar and matches you with current arriving travelers.
              </div>
            </div>

            <div className="pt-4 flex justify-between items-center">
              <span className="text-xs text-slate-400 font-mono">
                Next: Select Drop-off Location in Hyderabad
              </span>
              <button
                type="submit"
                disabled={isSubmitting}
                className="interactive-btn px-8 py-3.5 rounded-2xl bg-[#f7c948] hover:bg-[#ffd76a] active:bg-[#f1bc2f] text-[#081218] font-bold text-sm shadow-[0_10px_25px_rgba(247,201,72,0.35)] transition flex items-center gap-2"
              >
                <span>Continue to Destination</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default function FlightRegistrationPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#070b12]">
          <div className="w-8 h-8 rounded-full border-2 border-[#f7c948] border-t-transparent animate-spin" />
        </div>
      }
    >
      <FlightRegistrationContent />
    </Suspense>
  );
}
