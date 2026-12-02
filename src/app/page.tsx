"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import {
  Plane,
  Car,
  ShieldCheck,
  TrendingDown,
  Sparkles,
  ArrowRight,
  Clock,
  MapPin,
  CheckCircle2,
  Star,
  Users,
  Zap,
  HelpCircle,
} from "lucide-react";
import { AirportPlaneLoader } from "@/components/ui";

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.08, ease: "easeOut" as const },
  }),
};

export default function LandingPage() {
  const router = useRouter();
  const [selectedFlight, setSelectedFlight] = useState("6E 532");
  const [selectedDestination, setSelectedDestination] = useState("dest-gachibowli");
  const [poolSize, setPoolSize] = useState(4);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const soloFare = 1400;
  const sharedFare = Math.round(soloFare / poolSize + 30);
  const savings = soloFare - sharedFare;
  const savingsPercent = Math.round((savings / soloFare) * 100);

  const hyderabadDestinations = [
    { id: "dest-gachibowli", name: "Gachibowli (Financial District)", time: "35 mins", solo: 1350 },
    { id: "dest-kondapur", name: "Kondapur (Botanical Garden)", time: "42 mins", solo: 1400 },
    { id: "dest-madhapur", name: "Madhapur (Hitec City)", time: "40 mins", solo: 1380 },
    { id: "dest-jubileehills", name: "Jubilee Hills", time: "38 mins", solo: 1250 },
    { id: "dest-secunderabad", name: "Secunderabad Junction", time: "55 mins", solo: 1550 },
  ];

  const features = [
    { icon: <Sparkles className="w-5 h-5" />, title: "SmartMatch AI", desc: "AI matches you with travellers on the same corridor with minimal detour and the highest route fit.", color: "bg-[#f7c948]/10 text-[#f7c948]" },
    { icon: <ShieldCheck className="w-5 h-5" />, title: "Sample Driver Profiles", desc: "Explore example driver profiles and verification states. No driver documents are validated in this demo.", color: "bg-[#34d399]/10 text-[#34d399]" },
    { icon: <TrendingDown className="w-5 h-5" />, title: "Illustrative Savings", desc: "Sample fares demonstrate how splitting a ride could reduce each passenger's share.", color: "bg-[#fbbf24]/10 text-[#fbbf24]" },
    { icon: <Clock className="w-5 h-5" />, title: "Illustrative Pickup Flow", desc: "Preview a sample airport pickup journey. Live pickup availability is not provided.", color: "bg-[#7cc4ff]/10 text-[#7cc4ff]" },
  ];

  const steps = [
    { n: "01", title: "Register Your Flight", desc: "Enter a flight number to explore the demo flow using sample arrival data. No live RGIA feed is connected.", icon: <Plane className="w-6 h-6" /> },
    { n: "02", title: "Choose Destination", desc: "Pick your corridor from Gachibowli, Kondapur, Madhapur and more in a single tap.", icon: <MapPin className="w-6 h-6" /> },
    { n: "03", title: "AI Matches Your Group", desc: "SmartMatch groups compatible travellers and explains the route fit before you commit.", icon: <Sparkles className="w-6 h-6" /> },
    { n: "04", title: "Preview Your Ride", desc: "Review a sample pickup at Pillar 14 with a demo driver profile.", icon: <Car className="w-6 h-6" /> },
  ];

  const testimonials = [
    { text: "The cab was waiting at Pillar 14 the second I landed. It literally saved me ₹4,000 this month.", name: "Rahul Sharma", role: "Product Manager • Gachibowli", initials: "RS", color: "bg-[#0d2033] text-[#7cc4ff]", rating: 5 },
    { text: "The route was transparent and the detour stayed under 8 minutes. It felt premium and security-focused.", name: "Priya Patel", role: "Consultant • Kondapur", initials: "PP", color: "bg-[#11261d] text-[#34d399]", rating: 5 },
    { text: "I loved the clarity during booking. The AI explained my match, fare breakup and pickup instructions in a real app flow.", name: "Vikram Rao", role: "Software Architect • Madhapur", initials: "VR", color: "bg-[#2a1d2a] text-[#d8b4fe]", rating: 5 },
  ];

  const faqs = [
    { q: "Where do I meet my shared cab at RGIA?", a: "All Airpool cabs pick up in the Shared Cab Zone outside Terminal 1 Arrivals, between Pillars 12 and 16. Your booking receipt displays the exact pillar and vehicle details." },
    { q: "What happens if my flight is delayed?", a: "We automatically re-evaluate the route match and shift you to the next eligible pool group without penalty so your onward trip remains smooth." },
    { q: "Will the detour add too much travel time?", a: "SmartMatch enforces a maximum detour threshold and groups passengers along the same ORR corridor to preserve convenience and safety." },
    { q: "How does payment work?", a: "You confirm the group match, review the total fare, and pay only your share after the route is cleared. The simulator supports test UPI, cards and net banking." },
    { q: "Can I cancel my booking?", a: "Yes. Cancellations are free up to 2 hours before your flight lands. Late changes may incur a small admin fee." },
  ];

  return (
    <div className="min-h-screen bg-[#070b12] text-[#f5f7fa]">
      <Navbar />

      <main className="relative overflow-hidden">
        <section className="relative overflow-hidden bg-[#070b12] pb-20 pt-16 lg:pb-28 lg:pt-20">
          <div className="absolute inset-0 aviation-grid opacity-35" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(247,201,72,0.18),_transparent_28%),radial-gradient(circle_at_bottom_right,_rgba(124,196,255,0.14),_transparent_30%)]" />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-12">
              <motion.div initial="hidden" animate="show" custom={0} variants={fadeUp} className="space-y-7 text-center lg:col-span-7 lg:text-left">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#f7c948]/20 bg-[#101827]/85 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#f7c948]">
                  <span className="h-2 w-2 rounded-full bg-[#34d399] animate-pulse" />
                  <span>Now operating at RGIA HYD</span>
                </div>

                <h1 className="text-4xl font-black leading-[0.95] text-white sm:text-5xl lg:text-7xl">
                  Your airport ride,
                  <span className="mt-2 block bg-gradient-to-r from-[#f7c948] via-[#ffe39a] to-[#7cc4ff] bg-clip-text text-transparent">smarter shared.</span>
                </h1>

                <p className="max-w-xl text-base text-[#c5cfdb] leading-relaxed lg:text-lg">
                  Connect with passengers heading to the same corridor, split costs instantly, and travel from Rajiv Gandhi International Airport with zero friction.
                </p>

                <div className="flex flex-col items-center gap-3 pt-1 sm:flex-row lg:justify-start">
                  <Link href="/book/flight" className="inline-flex w-full items-center justify-center gap-2.5 rounded-2xl bg-[#f7c948] px-6 py-3.5 text-sm font-bold text-[#090d14] shadow-[0_18px_34px_-14px_rgba(247,201,72,0.8)] transition hover:-translate-y-0.5 hover:bg-[#ffd76a] sm:w-auto">
                    <Sparkles className="h-4 w-4" />
                    Find my shared ride
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a href="#how-it-works" className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-[#f7c948]/20 bg-[#101827]/70 px-6 py-3.5 text-sm font-semibold text-[#f5f7fa] transition hover:border-[#f7c948]/40 hover:bg-[#101827] sm:w-auto">
                    Explore how it works
                  </a>
                </div>

                <div className="grid grid-cols-3 gap-5 border-t border-[#f7c948]/10 pt-6 text-center lg:text-left">
                  {[
                    { val: "75%", label: "Avg. fare savings", col: "text-[#f5f7fa]" },
                    { val: "4.9★", label: "RGIA driver rating", col: "text-[#34d399]" },
                    { val: "<10m", label: "Pickup from pillar 14", col: "text-[#7cc4ff]" },
                  ].map(({ val, label, col }) => (
                    <div key={label}>
                      <div className={`text-2xl font-black ${col}`}>{val}</div>
                      <div className="mt-1 text-[11px] uppercase tracking-[0.12em] text-[#9aa8ba]">{label}</div>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div initial="hidden" animate="show" custom={1} variants={fadeUp} className="lg:col-span-5">
                <div className="aviation-card rounded-[28px] p-6 shadow-[0_24px_60px_rgba(0,0,0,0.3)] sm:p-8">
                  <div className="mb-6 flex items-center justify-between border-b border-[#f7c948]/10 pb-4">
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#f7c948]">RGIA Pool Matcher</div>
                      <h3 className="mt-1 text-xl font-bold text-[#f5f7fa]">Where are you landing?</h3>
                    </div>
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#f7c948]/10">
                      <Plane className="h-5 w-5 -rotate-45 text-[#f7c948]" />
                    </div>
                  </div>

                  <form className="space-y-4" onSubmit={(e) => {
                    e.preventDefault();
                    router.push(`/book/flight?flight=${encodeURIComponent(selectedFlight)}&dest=${encodeURIComponent(selectedDestination)}`);
                  }}>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-[#9aa8ba]">Flight arrival</label>
                      <select value={selectedFlight} onChange={(e) => setSelectedFlight(e.target.value)} className="ap-input appearance-none pr-8 text-sm">
                        <option value="6E 532">IndiGo 6E 532 • New Delhi DEL • 10:00 AM</option>
                        <option value="AI 839">Air India AI 839 • Mumbai BOM • 10:15 AM</option>
                        <option value="UK 871">Vistara UK 871 • Bengaluru BLR • 10:20 AM</option>
                        <option value="QP 1420">Akasa Air QP 1420 • Chennai MAA • 10:25 AM</option>
                      </select>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-[#9aa8ba]">Destination</label>
                      <select value={selectedDestination} onChange={(e) => setSelectedDestination(e.target.value)} className="ap-input appearance-none pr-8 text-sm">
                        {hyderabadDestinations.map((destination) => (
                          <option key={destination.id} value={destination.id}>{destination.name} • {destination.time}</option>
                        ))}
                      </select>
                    </div>

                    <div className="rounded-2xl border border-[#f7c948]/10 bg-[#101827] p-4">
                      <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.14em] text-[#9aa8ba]">
                        <span>Solo cab</span>
                        <span className="line-through text-[#dfe7f5]">₹{soloFare}</span>
                      </div>
                      <div className="mt-3 flex items-end justify-between gap-4">
                        <div>
                          <div className="text-sm font-bold text-[#f5f7fa]">Airpool {poolSize}-rider share</div>
                          <div className="mt-1 text-xs font-semibold text-[#34d399]">Save ~₹{savings} ({savingsPercent}%)</div>
                        </div>
                        <div className="text-right">
                          <div className="text-3xl font-black text-[#f7c948]">₹{sharedFare}</div>
                          <div className="text-[10px] uppercase tracking-[0.12em] text-[#9aa8ba]">per seat</div>
                        </div>
                      </div>
                    </div>

                    <div className="rounded-2xl border border-[#f7c948]/10 bg-[#101827] p-4">
                      <div className="mb-3 flex items-center justify-between text-[11px] uppercase tracking-[0.12em] text-[#9aa8ba]">
                        <span>Pool size</span>
                        <span>{poolSize} riders</span>
                      </div>
                      <input type="range" min="2" max="6" value={poolSize} onChange={(e) => setPoolSize(Number(e.target.value))} className="w-full accent-[#f7c948]" />
                    </div>

                    <button type="submit" className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#f7c948] px-6 py-3.5 text-sm font-bold text-[#090d14] shadow-[0_18px_34px_-14px_rgba(247,201,72,0.8)] transition hover:-translate-y-0.5 hover:bg-[#ffd76a]">
                      <AirportPlaneLoader className="!gap-1.5 !text-[#090d14]" />
                      Check AI match compatibility
                      <ArrowRight className="h-4 w-4" />
                    </button>

                    <p className="text-center text-[11px] uppercase tracking-[0.12em] text-[#9aa8ba]">Demo experience • Sample data only • Driver permits not verified</p>
                  </form>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <section id="how-it-works" className="bg-[#0b1220] py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} className="mx-auto mb-14 max-w-2xl text-center">
              <div className="inline-flex items-center rounded-full border border-[#f7c948]/20 bg-[#f7c948]/8 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#f7c948]">Simple 4-step process</div>
              <h2 className="mt-4 text-3xl font-black text-white sm:text-4xl">How Airpool works</h2>
              <p className="mt-3 text-base text-[#9aa8ba]">The premium airport ride flow keeps your arrival smooth, transparent, and low-stress from terminal to destination.</p>
            </motion.div>

            <div className="relative grid gap-6 md:grid-cols-4">
              <div className="absolute left-[12.5%] right-[12.5%] top-10 hidden h-px bg-[#f7c948]/10 md:block" />
              {steps.map((step, index) => (
                <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} custom={index} variants={fadeUp} key={step.n} className="relative z-10 rounded-[24px] border border-[#f7c948]/10 bg-[#101827] p-6 text-center shadow-[0_18px_30px_rgba(0,0,0,0.18)] transition hover:border-[#f7c948]/25 hover:-translate-y-1">
                  <div className={`mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl ${index === steps.length - 1 ? "bg-[#34d399]/10 text-[#34d399]" : "bg-[#f7c948]/10 text-[#f7c948]"}`}>
                    {step.icon}
                  </div>
                  <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#9aa8ba]">{step.n}</div>
                  <h3 className="mt-2 text-lg font-bold text-white">{step.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#9aa8ba]">{step.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#070b12] py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-12">
              <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} custom={0} variants={fadeUp} className="lg:col-span-6 space-y-6">
                <div className="inline-flex items-center rounded-full border border-[#f7c948]/20 bg-[#f7c948]/8 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#f7c948]">AI-powered routing</div>
                <h2 className="text-3xl font-black text-white sm:text-4xl">SmartMatch AI</h2>
                <p className="text-base leading-relaxed text-[#9aa8ba]">Our matching engine evaluates route similarity, flight timing, detour tolerance, and capacity to keep the extra distance minimal and the split fare transparent.</p>

                {[
                  { label: "Route & corridor similarity", pct: 40, color: "bg-[#f7c948]" },
                  { label: "Flight arrival timing", pct: 25, color: "bg-[#7cc4ff]" },
                  { label: "Detour tolerance", pct: 20, color: "bg-[#34d399]" },
                  { label: "Vehicle & luggage fit", pct: 15, color: "bg-[#d8b4fe]" },
                ].map(({ label, pct, color }) => (
                  <div key={label}>
                    <div className="mb-1 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.12em] text-[#c5cfdb]">
                      <span>{label}</span>
                      <span className="text-[#f5f7fa]">{pct}%</span>
                    </div>
                    <div className="h-2.5 overflow-hidden rounded-full bg-[#0f1722]">
                      <div className={`${color} h-full rounded-full`} style={{ width: `${pct * 2.5}%` }} />
                    </div>
                  </div>
                ))}

                <Link href="/book/flight" className="inline-flex items-center gap-2 text-sm font-semibold text-[#f7c948] transition hover:text-[#ffd76a]">
                  Experience SmartMatch with your flight
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </motion.div>

              <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} custom={1} variants={fadeUp} className="lg:col-span-6">
                <div className="rounded-[28px] border border-[#f7c948]/10 bg-[#0d1623] p-6 shadow-[0_22px_44px_rgba(0,0,0,0.28)] sm:p-8">
                  <div className="mb-5 flex items-center justify-between border-b border-[#f7c948]/10 pb-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f7c948]/10 text-xl font-black text-[#f7c948]">96%</div>
                      <div>
                        <div className="text-sm font-bold text-white">Cyberabad Express</div>
                        <div className="text-xs text-[#9aa8ba]">Gachibowli → Kondapur → Madhapur</div>
                      </div>
                    </div>
                    <span className="rounded-full border border-[#34d399]/20 bg-[#34d399]/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[#34d399]">High match</span>
                  </div>

                  <div className="space-y-4">
                    <div className="rounded-2xl border border-[#f7c948]/10 bg-[#111d2d] p-4">
                      <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#f7c948]">
                        <Sparkles className="h-4 w-4" />
                        Gemini AI smart explanation
                      </div>
                      <p className="text-sm italic leading-relaxed text-[#c5cfdb]">“Your route aligns with the ORR corridor and adds only 8 minutes of detour while reducing fare by 74% versus a solo cab.”</p>
                    </div>

                    <div className="grid grid-cols-3 gap-3 text-center">
                      {[
                        { label: "Total fare", value: "₹1,200" },
                        { label: "Your share", value: "₹350", color: "text-[#34d399]" },
                        { label: "Detour", value: "+8 min", color: "text-[#7cc4ff]" },
                      ].map(({ label, value, color }) => (
                        <div key={label} className="rounded-2xl border border-[#f7c948]/10 bg-[#101827] p-3">
                          <div className="text-[10px] uppercase tracking-[0.12em] text-[#9aa8ba]">{label}</div>
                          <div className={`mt-2 text-lg font-black ${color || "text-white"}`}>{value}</div>
                        </div>
                      ))}
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { name: "Rahul S." },
                        { name: "Priya P." },
                        { name: "Vikram R." },
                      ].map(({ name }, index) => (
                        <div key={name} className="rounded-2xl border border-[#f7c948]/10 bg-[#101827] p-2 text-center">
                          <div className="mx-auto flex h-9 w-9 items-center justify-center rounded-full bg-[#f7c948]/10 text-xs font-black text-[#f7c948]">
                            {name.split(" ")[0][0]}{name.split(" ")[1][0]}
                          </div>
                          <div className="mt-2 text-[10px] uppercase tracking-[0.12em] text-[#9aa8ba]">{name}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <section className="bg-[#0b1220] py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} className="mx-auto mb-14 max-w-2xl text-center">
              <div className="inline-flex items-center rounded-full border border-[#34d399]/20 bg-[#34d399]/8 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#34d399]">Transparent savings</div>
              <h2 className="mt-4 text-3xl font-black text-white sm:text-4xl">Calculate your airport cab savings</h2>
              <p className="mt-3 text-base text-[#9aa8ba]">See how much you save by sharing your route from RGIA Shamshabad compared to a solo taxi.</p>
            </motion.div>

            <div className="mx-auto max-w-4xl rounded-[30px] border border-[#f7c948]/10 bg-[#101827] p-6 shadow-[0_24px_60px_rgba(0,0,0,0.22)] sm:p-10">
              <div className="grid gap-8 md:grid-cols-2">
                <div className="space-y-6">
                  <div>
                    <div className="mb-3 flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.12em] text-[#9aa8ba]">
                      <span>Available destinations</span>
                      <span>{hyderabadDestinations.length} routes</span>
                    </div>
                    <div className="space-y-2">
                      {hyderabadDestinations.map((destination) => (
                        <button key={destination.id} type="button" onClick={() => setSelectedDestination(destination.id)} className={`flex w-full items-center justify-between rounded-2xl border px-4 py-3 text-left transition ${selectedDestination === destination.id ? "border-[#f7c948]/35 bg-[#f7c948]/8 text-white" : "border-[#f7c948]/10 bg-[#0b1220] text-[#dfe7f5] hover:border-[#f7c948]/20"}`}>
                          <span>
                            <span className="block text-sm font-semibold">{destination.name}</span>
                            <span className="text-[11px] uppercase tracking-[0.12em] text-[#9aa8ba]">{destination.time}</span>
                          </span>
                          <span className="text-sm font-bold text-[#f7c948]">₹{destination.solo}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="rounded-[24px] border border-[#f7c948]/10 bg-[#0b1220] p-5">
                  <div className="mb-5 flex items-center justify-between">
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#f7c948]">Fare snapshot</div>
                      <div className="mt-1 text-2xl font-black text-white">₹{sharedFare}</div>
                    </div>
                    <div className="rounded-full border border-[#34d399]/20 bg-[#34d399]/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[#34d399]">{savingsPercent}% cheaper</div>
                  </div>

                  <div className="space-y-3">
                    {[
                      { label: "Solo fare", value: `₹${soloFare}` },
                      { label: "Pool share", value: `₹${sharedFare}` },
                      { label: "Saved", value: `₹${savings}` },
                    ].map(({ label, value }) => (
                      <div key={label} className="flex items-center justify-between rounded-2xl bg-[#101827] px-3 py-2.5 text-sm">
                        <span className="text-[#9aa8ba]">{label}</span>
                        <span className="font-bold text-[#f5f7fa]">{value}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 rounded-2xl border border-[#f7c948]/10 bg-[#111d2d] p-3">
                    <div className="text-[10px] uppercase tracking-[0.12em] text-[#9aa8ba]">Estimated route time</div>
                    <div className="mt-2 flex items-center justify-between text-sm text-[#f5f7fa]">
                      <span>Airport to destination</span>
                      <span className="font-semibold text-[#f7c948]">35–42 mins</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#070b12] py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} className="mx-auto mb-14 max-w-2xl text-center">
              <div className="inline-flex items-center rounded-full border border-[#f7c948]/20 bg-[#f7c948]/8 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#f7c948]">Trusted by travellers</div>
              <h2 className="mt-4 text-3xl font-black text-white sm:text-4xl">A premium airport trip experience</h2>
            </motion.div>

            <div className="grid gap-6 lg:grid-cols-3">
              {testimonials.map((card, index) => (
                <motion.article initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} custom={index} variants={fadeUp} key={card.name} className="rounded-[26px] border border-[#f7c948]/10 bg-[#101827] p-6">
                  <div className="mb-4 flex items-center gap-1 text-[#f7c948]">
                    {Array.from({ length: card.rating }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
                  </div>
                  <p className="text-base leading-relaxed text-[#dfe7f5]">“{card.text}”</p>
                  <div className="mt-5 flex items-center gap-3 border-t border-[#f7c948]/10 pt-4">
                    <div className={`flex h-10 w-10 items-center justify-center rounded-full text-xs font-black ${card.color}`}>{card.initials}</div>
                    <div>
                      <div className="text-sm font-bold text-white">{card.name}</div>
                      <div className="text-[11px] uppercase tracking-[0.12em] text-[#9aa8ba]">{card.role}</div>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#0b1220] py-20 lg:py-28">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} className="mx-auto mb-12 max-w-2xl text-center">
              <div className="inline-flex items-center rounded-full border border-[#7cc4ff]/20 bg-[#7cc4ff]/8 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#7cc4ff]">FAQ</div>
              <h2 className="mt-4 text-3xl font-black text-white sm:text-4xl">Everything you need to know</h2>
            </motion.div>

            <div className="space-y-3">
              {faqs.map((faq, index) => (
                <div key={faq.q} className="overflow-hidden rounded-[22px] border border-[#f7c948]/10 bg-[#101827]">
                  <button type="button" onClick={() => setOpenFaq(openFaq === index ? null : index)} className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-white">
                    <span className="text-sm font-semibold sm:text-base">{faq.q}</span>
                    <span className="text-[#f7c948]">{openFaq === index ? "−" : "+"}</span>
                  </button>
                  {openFaq === index && (
                    <div className="border-t border-[#f7c948]/10 px-5 py-4 text-sm leading-relaxed text-[#b9c4d4]">
                      {faq.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
