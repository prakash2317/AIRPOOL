"use client";

import React, { useState, useEffect, Suspense, useCallback } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import confetti from "canvas-confetti";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { AirplaneLoader } from "@/components/ui";
import {
  CreditCard,
  QrCode,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Car,
  MapPin,
  ArrowRight,
  TrendingDown,
  AlertCircle,
  Copy,
  Download,
  Share2,
  Sparkles,
  Lock,
} from "lucide-react";
import { RGIA_COORDINATES } from "@/lib/db/mock-data";

function PaymentContent() {
  const router = useRouter();
  const params = useParams();
  const bookingId = (params?.bookingId as string) || "book-84920";

  const [bookingData, setBookingData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [paymentMethod, setPaymentMethod] = useState<"UPI" | "CARD" | "NETBANKING" | "RAZORPAY_TEST">("UPI");
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [transactionId, setTransactionId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const fetchBookingDetails = useCallback(async () => {
    try {
      const res = await fetch(`/api/bookings/${bookingId}`);
      if (!res.ok) throw new Error("Could not load booking");
      const data = await res.json();
      setBookingData(data);
      if (data.booking?.paymentStatus === "PAID") {
        setPaymentSuccess(true);
        setTransactionId(data.booking.transactionId || "pay_rzp_test_prev");
      }
    } catch (err: any) {
      setError(err.message || "Failed to load booking");
    } finally {
      setLoading(false);
    }
  }, [bookingId]);

  useEffect(() => {
    void fetchBookingDetails();
  }, [fetchBookingDetails]);

  const handleProcessTestPayment = async () => {
    setIsProcessing(true);
    setError(null);

    try {
      const res = await fetch(`/api/payments`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          bookingId,
          paymentMethod,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Payment simulation failed");

      setPaymentSuccess(true);
      setTransactionId(data.transactionId);

      // Trigger celebratory confetti in aviation yellow & emerald
      confetti({
        particleCount: 90,
        spread: 80,
        origin: { y: 0.6 },
        colors: ["#f7c948", "#34d399", "#38bdf8", "#ffffff"],
      });
    } catch (err: any) {
      setError(err.message || "Payment processing failed");
    } finally {
      setIsProcessing(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col bg-[#070b12] text-slate-100">
        <Navbar />
        <div className="flex-1 flex items-center justify-center p-8">
          <AirplaneLoader message="Securing RGIA Gateway & Invoicing..." />
        </div>
        <Footer />
      </div>
    );
  }

  const booking = bookingData?.booking;
  const fare = booking?.fareAmountINR || 350;

  return (
    <div className="min-h-screen flex flex-col bg-[#070b12] text-slate-100">
      <Navbar />

      <main className="flex-1 max-w-4xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-page-enter">
        {/* Banner */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-400/10 text-amber-300 border border-amber-400/25 text-xs font-semibold backdrop-blur-md">
            <Lock className="w-3.5 h-3.5" />
            <span>Razorpay Secure Test Gateway • 256-bit Encrypted Settlement</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            {paymentSuccess ? "Ride Booking Confirmed!" : "Complete Shared Ride Payment"}
          </h1>
          <p className="text-xs text-slate-400">
            Booking Reference: <span className="font-mono font-bold text-amber-300">{booking?.bookingReference || "AP-HYD-84920"}</span>
          </p>
        </div>

        {error && (
          <div className="p-4 bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs rounded-2xl flex items-center gap-2.5 animate-card-enter">
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
            <span>{error}</span>
          </div>
        )}

        {/* If Payment Successful, Show Boarding Pass */}
        {paymentSuccess ? (
          <div className="bg-[#0f1722] rounded-3xl border border-amber-400/25 shadow-2xl overflow-hidden space-y-6 animate-card-enter">
            {/* Header Badge */}
            <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 p-6 text-white text-center space-y-1 relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(#ffffff15_1px,transparent_1px)] [background-size:12px_12px] opacity-40" />
              <CheckCircle2 className="w-12 h-12 mx-auto drop-shadow-md text-white" />
              <h2 className="text-xl font-bold tracking-tight">Demo Payment Complete • Sample Slot Reserved</h2>
              <p className="text-xs text-emerald-100 font-mono">
                Demo transaction ID: {transactionId || "pay_rzp_test_84920"}
              </p>
            </div>

            {/* Boarding Pass Body */}
            <div className="p-6 sm:p-8 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pb-6 border-b border-slate-800">
                <div className="space-y-1.5">
                  <div className="text-[11px] font-bold text-amber-400/80 uppercase tracking-wider">
                    Pickup Zone at RGIA
                  </div>
                  <div className="text-base font-bold text-white flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-emerald-400" />
                    <span>{RGIA_COORDINATES.pickupZone}</span>
                  </div>
                  <div className="text-xs text-slate-400">
                    Proceed outside Terminal 1 Arrivals towards Pillars 12–16.
                  </div>
                  <a
                    href="https://maps.google.com/?q=Rajiv+Gandhi+International+Airport+Shamshabad+Hyderabad"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-sky-400 hover:text-sky-300 transition mt-1"
                  >
                    <span>Open RGIA Pillar in Google Maps</span>
                    <MapPin className="w-3 h-3" />
                  </a>
                </div>

                <div className="space-y-1.5">
                  <div className="text-[11px] font-bold text-amber-400/80 uppercase tracking-wider">
                    Assigned Cab & Driver
                  </div>
                  <div className="text-base font-bold text-white flex items-center gap-1.5">
                    <Car className="w-4 h-4 text-amber-400" />
                    <span>Toyota Innova Crysta (TS 08 UB 7712)</span>
                  </div>
                  <div className="text-xs text-slate-400">
                    Driver: Ramesh Kumar • RGIA Commercial Badge #0429
                  </div>
                </div>
              </div>

              {/* Fare Paid Badge */}
              <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
                <div>
                  <div className="text-xs font-semibold text-slate-400">
                    Amount Paid (Individual Split)
                  </div>
                  <div className="text-2xl font-black text-amber-400">
                    ₹{fare}
                  </div>
                </div>
                <div className="text-right">
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                    PAID • ₹1,050 Saved
                  </span>
                </div>
              </div>

              {/* Digital Boarding Pass QR Mockup */}
              <div className="p-5 rounded-2xl border border-dashed border-amber-400/30 flex flex-col sm:flex-row items-center justify-between gap-4 bg-amber-400/5">
                <div className="space-y-1 text-center sm:text-left">
                  <div className="text-sm font-bold text-white flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-amber-400" />
                    <span>Digital Airport Gate Pass & Boarding QR</span>
                  </div>
                  <div className="text-xs text-slate-400">
                    Show this QR code to the airport ground dispatcher at RGIA Pillar 14 to board your assigned cab.
                  </div>
                </div>
                <div className="p-3 bg-white rounded-2xl shadow-xl flex items-center justify-center transition-transform hover:scale-105 duration-300">
                  <QrCode className="w-16 h-16 text-slate-950" />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
                <Link
                  href="/dashboard"
                  className="interactive-btn w-full sm:w-auto px-6 py-3 rounded-xl border border-slate-700 bg-slate-800/80 hover:bg-slate-700 text-slate-200 font-semibold text-xs text-center transition"
                >
                  Return to Dashboard
                </Link>

                <Link
                  href="/bookings"
                  className="interactive-btn w-full sm:w-auto px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs text-center shadow-lg transition flex items-center justify-center gap-2"
                >
                  <span>View All Bookings</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        ) : (
          /* Payment Form */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Payment Method Selector */}
            <div className="lg:col-span-7 bg-[#0f1722] rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-6 animate-card-enter stagger-1">
              <h2 className="text-lg font-bold text-white">
                Select Payment Method
              </h2>

              <div className="space-y-3">
                {/* UPI Option */}
                <div
                  onClick={() => setPaymentMethod("UPI")}
                  className={`interactive-card p-4 rounded-2xl border cursor-pointer transition flex items-center justify-between ${
                    paymentMethod === "UPI"
                      ? "bg-amber-400/10 border-amber-400 ring-1 ring-amber-400"
                      : "bg-slate-900/60 border-slate-800 hover:border-slate-700"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 flex items-center justify-center text-xs font-black">
                      UPI
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white">
                        Instant UPI (Google Pay, PhonePe, Paytm)
                      </div>
                      <div className="text-[11px] text-slate-400">
                        Zero transaction fees • Instant verification
                      </div>
                    </div>
                  </div>
                  <input
                    type="radio"
                    name="method"
                    checked={paymentMethod === "UPI"}
                    onChange={() => setPaymentMethod("UPI")}
                    className="accent-amber-400 w-4 h-4 cursor-pointer"
                  />
                </div>

                {/* Card Option */}
                <div
                  onClick={() => setPaymentMethod("CARD")}
                  className={`interactive-card p-4 rounded-2xl border cursor-pointer transition flex items-center justify-between ${
                    paymentMethod === "CARD"
                      ? "bg-amber-400/10 border-amber-400 ring-1 ring-amber-400"
                      : "bg-slate-900/60 border-slate-800 hover:border-slate-700"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-sky-500/20 border border-sky-500/30 text-sky-300 flex items-center justify-center">
                      <CreditCard className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white">
                        Credit / Debit Card
                      </div>
                      <div className="text-[11px] text-slate-400">
                        Visa, Mastercard, RuPay & Corporate cards
                      </div>
                    </div>
                  </div>
                  <input
                    type="radio"
                    name="method"
                    checked={paymentMethod === "CARD"}
                    onChange={() => setPaymentMethod("CARD")}
                    className="accent-amber-400 w-4 h-4 cursor-pointer"
                  />
                </div>

                {/* Razorpay Simulator */}
                <div
                  onClick={() => setPaymentMethod("RAZORPAY_TEST")}
                  className={`interactive-card p-4 rounded-2xl border cursor-pointer transition flex items-center justify-between ${
                    paymentMethod === "RAZORPAY_TEST"
                      ? "bg-amber-400/10 border-amber-400 ring-1 ring-amber-400"
                      : "bg-slate-900/60 border-slate-800 hover:border-slate-700"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-amber-400/20 border border-amber-400/30 text-amber-300 flex items-center justify-center text-xs font-bold">
                      RZP
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white">
                        Razorpay Sandbox Simulator
                      </div>
                      <div className="text-[11px] text-slate-400">
                        Direct test checkout emulation
                      </div>
                    </div>
                  </div>
                  <input
                    type="radio"
                    name="method"
                    checked={paymentMethod === "RAZORPAY_TEST"}
                    onChange={() => setPaymentMethod("RAZORPAY_TEST")}
                    className="accent-amber-400 w-4 h-4 cursor-pointer"
                  />
                </div>
              </div>

              {/* Security info */}
              <div className="p-3.5 bg-slate-900/80 rounded-xl text-[11px] text-slate-400 border border-slate-800/80 flex items-center gap-2.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>
                  Testing Mode Active: Safe sandbox simulation. No actual money will be charged.
                </span>
              </div>

              <button
                type="button"
                disabled={isProcessing}
                onClick={handleProcessTestPayment}
                className="interactive-btn w-full py-4 rounded-2xl bg-amber-400 hover:bg-amber-300 disabled:opacity-50 text-slate-950 font-bold text-sm shadow-xl transition flex items-center justify-center gap-2 cursor-pointer"
              >
                {isProcessing ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                    <span>Processing Test Payment...</span>
                  </div>
                ) : (
                  <>
                    <span>Pay ₹{fare} & Confirm Ride</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>

            {/* Right: Transparent Fare Card */}
            <div className="lg:col-span-5 bg-[#0f1722] rounded-3xl p-6 border border-slate-800 shadow-xl space-y-5 animate-card-enter stagger-2">
              <h3 className="font-bold text-white text-sm flex items-center justify-between">
                <span>Transparent Fare Breakdown</span>
                <span className="text-xs font-normal text-amber-400">RGIA Corridor</span>
              </h3>

              <div className="space-y-3 text-xs text-slate-300">
                <div className="flex justify-between">
                  <span className="text-slate-400">Total Vehicle Fare (Innova):</span>
                  <span className="font-semibold text-white">₹1,200</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Outer Ring Road (ORR) Toll:</span>
                  <span className="font-semibold text-emerald-400">Included</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Matched Co-Passengers:</span>
                  <span className="font-semibold text-white">4 Passengers</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Airport Pickup Surcharge:</span>
                  <span className="font-semibold text-white">₹0</span>
                </div>
                <div className="pt-3 border-t border-slate-800 flex justify-between items-baseline text-base font-black text-white">
                  <span>Your Individual Share:</span>
                  <span className="text-amber-400 text-2xl font-black">₹{fare}</span>
                </div>
              </div>

              <div className="p-4 bg-emerald-500/10 rounded-2xl border border-emerald-500/25 space-y-1">
                <div className="text-xs font-bold text-emerald-300 flex items-center gap-1.5">
                  <TrendingDown className="w-4 h-4 text-emerald-400" />
                  <span>You Saved ₹1,050!</span>
                </div>
                <p className="text-[11px] text-emerald-200/80">
                  A solo app cab from RGIA Shamshabad to Gachibowli costs ~₹1,400.
                </p>
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default function PaymentPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#070b12] text-slate-400 font-semibold text-sm">
          <AirplaneLoader message="Connecting to RGIA Payment Terminal..." />
        </div>
      }
    >
      <PaymentContent />
    </Suspense>
  );
}
