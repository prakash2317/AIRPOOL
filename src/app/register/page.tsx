"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Plane, User, Mail, Phone, Lock, HeartHandshake, ArrowRight, AlertCircle, Shield } from "lucide-react";

export default function RegisterPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    gender: "Prefer not to say",
    emergencyContact: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters.");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "register",
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          password: formData.password,
          gender: formData.gender,
          emergencyContact: formData.emergencyContact,
          role: "PASSENGER",
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Registration failed");
      }

      localStorage.setItem("airpool_user", JSON.stringify(data.user));
      router.push("/dashboard");
    } catch (err: any) {
      setError(err.message || "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#070b12]">
      <Navbar />

      <main className="flex-1 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="aviation-card max-w-lg w-full space-y-6 p-8 sm:p-10 rounded-3xl">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-[#101d35] text-[#7cc4ff] mx-auto flex items-center justify-center font-bold border border-[#f7c948]/10">
              <Plane className="w-6 h-6 transform -rotate-45" />
            </div>
            <h2 className="text-2xl font-extrabold text-white tracking-tight">
              Create Your Airpool Account
            </h2>
            <p className="text-xs text-slate-300">
              Start sharing airport rides from Rajiv Gandhi Intl Airport (HYD)
            </p>
          </div>

          {error && (
            <div className="p-3 bg-red-950/40 border border-red-500/30 text-red-200 text-xs rounded-xl flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-200 mb-1">
                Full Name *
              </label>
              <div className="relative">
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full pl-10 pr-4 py-2.5 bg-[#0f1722] border border-[#f7c948]/15 rounded-xl text-sm text-white focus:ring-2 focus:ring-[#7cc4ff] focus:outline-none"
                  placeholder="e.g. Ananya Reddy"
                />
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3 pointer-events-none" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-200 mb-1">
                  Email Address *
                </label>
                <div className="relative">
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full pl-10 pr-4 py-2.5 bg-[#0f1722] border border-[#f7c948]/15 rounded-xl text-sm text-white focus:ring-2 focus:ring-[#7cc4ff] focus:outline-none"
                    placeholder="name@example.com"
                  />
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3 pointer-events-none" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-200 mb-1">
                  Mobile Number *
                </label>
                <div className="relative">
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full pl-10 pr-4 py-2.5 bg-[#0f1722] border border-[#f7c948]/15 rounded-xl text-sm text-white focus:ring-2 focus:ring-[#7cc4ff] focus:outline-none"
                    placeholder="+91 98490 00000"
                  />
                  <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-3 pointer-events-none" />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-200 mb-1">
                  Password *
                </label>
                <div className="relative">
                  <input
                    type="password"
                    required
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="w-full pl-10 pr-4 py-2.5 bg-[#0f1722] border border-[#f7c948]/15 rounded-xl text-sm text-white focus:ring-2 focus:ring-[#7cc4ff] focus:outline-none"
                    placeholder="Min 6 characters"
                  />
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3 pointer-events-none" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-200 mb-1">
                  Gender (Optional)
                </label>
                <select
                  value={formData.gender}
                  onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                  className="w-full py-2.5 px-3 bg-[#0f1722] border border-[#f7c948]/15 rounded-xl text-sm text-white focus:ring-2 focus:ring-[#7cc4ff] focus:outline-none"
                >
                  <option value="Female">Female</option>
                  <option value="Male">Male</option>
                  <option value="Non-binary">Non-binary</option>
                  <option value="Prefer not to say">Prefer not to say</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-200 mb-1">
                Emergency Contact Number (Optional)
              </label>
              <div className="relative">
                <input
                  type="tel"
                  value={formData.emergencyContact}
                  onChange={(e) => setFormData({ ...formData, emergencyContact: e.target.value })}
                  className="w-full pl-10 pr-4 py-2.5 bg-[#0f1722] border border-[#f7c948]/15 rounded-xl text-sm text-white focus:ring-2 focus:ring-[#7cc4ff] focus:outline-none"
                  placeholder="Family or emergency contact"
                />
                <HeartHandshake className="w-4 h-4 text-slate-400 absolute left-3.5 top-3 pointer-events-none" />
              </div>
            </div>

            <div className="flex items-start gap-2 pt-2">
              <Shield className="w-4 h-4 text-[#34d399] shrink-0 mt-0.5" />
              <p className="text-[11px] text-slate-300 leading-normal">
                Your contact details are encrypted and only shared with your assigned commercial driver upon confirmed booking.
              </p>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-xl bg-[#f7c948] hover:bg-[#ffd769] text-[#081218] font-semibold text-sm shadow-md transition flex items-center justify-center gap-2"
            >
              {loading ? (
                <span>Creating Account...</span>
              ) : (
                <>
                  <span>Create Account & Join Pool</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <div className="text-center text-xs text-slate-300">
            Already registered?{" "}
            <Link href="/login" className="font-semibold text-[#7cc4ff] hover:text-[#a8d7ff]">
              Sign In
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
