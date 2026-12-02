"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Plane, Car, Lock, Mail, ArrowRight, AlertCircle, Eye, EyeOff, Sparkles } from "lucide-react";
import { InputField, PrimaryButton, useToast } from "@/components/ui";

export default function LoginPage() {
  const router = useRouter();
  const { addToast } = useToast();
  const [email, setEmail] = useState("passenger1@airpool.in");
  const [password, setPassword] = useState("demo123");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "login", email, password }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Login failed");

      localStorage.setItem("airpool_user", JSON.stringify(data.user));
      addToast({ type: "success", title: "Welcome back!", message: `Signed in as ${data.user.name}` });

      if (data.user.role === "DRIVER") router.push("/driver");
      else if (data.user.role === "ADMIN") router.push("/admin");
      else router.push("/dashboard");
    } catch (err: any) {
      setError(err.message || "An error occurred");
      addToast({ type: "error", message: err.message || "Login failed. Please try again." });
    } finally {
      setLoading(false);
    }
  };

  const handleDemoFill = (role: "PASSENGER" | "DRIVER" | "ADMIN") => {
    const accounts: Record<string, [string, string]> = {
      PASSENGER: ["passenger1@airpool.in", "demo123"],
      DRIVER:    ["driver1@airpool.in",    "demo123"],
      ADMIN:     ["admin@airpool.in",       "demo123"],
    };
    const [e, p] = accounts[role];
    setEmail(e);
    setPassword(p);
    setError(null);
  };

  return (
    <div className="min-h-screen flex bg-[#070b12]">
      <div className="hidden lg:flex lg:w-1/2 bg-[#0b1220] relative overflow-hidden flex-col justify-between p-12 border-r border-[#f7c948]/10">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-32 -left-32 w-96 h-96 bg-[#246BFD]/15 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-[#16A879]/10 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#246BFD] flex items-center justify-center">
            <Plane className="w-5 h-5 text-white transform -rotate-45" />
          </div>
          <div>
            <div className="text-xl font-bold text-white">
              Air<span className="text-[#246BFD]">pool</span>
            </div>
            <div className="text-[10px] text-slate-400 font-medium">Your Flight. Your Route. Shared Fare.</div>
          </div>
        </div>

        <div className="relative z-10 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#246BFD]/20 border border-[#246BFD]/30 text-[#246BFD] text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            AI-Powered Cab Sharing
          </div>
          <h1 className="text-4xl font-extrabold text-white leading-tight">
            Share the ride,<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#246BFD] to-[#16A879]">
              save the fare.
            </span>
          </h1>
          <p className="text-slate-300 text-base leading-relaxed max-w-sm">
            Connect with passengers arriving at RGIA Hyderabad heading in your direction.
            Split costs, save up to 75% and travel smarter.
          </p>

          <div className="grid grid-cols-3 gap-4 pt-4">
            {[
              { val: "75%", label: "Max Savings" },
              { val: "4.9★", label: "Driver Rating" },
              { val: "Pillar 14", label: "RGIA Pickup" },
            ].map(({ val, label }) => (
              <div key={label} className="text-center p-3 rounded-xl bg-white/5 border border-white/10">
                <div className="text-lg font-extrabold text-white">{val}</div>
                <div className="text-[10px] text-slate-400 mt-0.5">{label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 p-4 rounded-2xl bg-white/5 border border-white/10">
          <p className="text-slate-300 text-sm italic leading-relaxed">
            &ldquo;Saved ₹4,000 this month. The cab was right at Pillar 14 when I landed. Zero hassle.&rdquo;
          </p>
          <div className="flex items-center gap-2 mt-3">
            <div className="w-8 h-8 rounded-full bg-[#EAF2FF] text-[#246BFD] font-bold text-xs flex items-center justify-center">RS</div>
            <div>
              <div className="text-xs font-semibold text-white">Rahul Sharma</div>
              <div className="text-[10px] text-slate-400">Product Manager, Gachibowli</div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 flex flex-col justify-center items-center px-6 py-12 bg-[#070b12]">
        <div className="lg:hidden flex items-center gap-2 mb-8">
          <div className="w-9 h-9 rounded-xl bg-[#101D35] flex items-center justify-center">
            <Plane className="w-5 h-5 text-[#246BFD] transform -rotate-45" />
          </div>
          <span className="text-xl font-bold text-white">
            Air<span className="text-[#246BFD]">pool</span>
          </span>
        </div>

        <div className="w-full max-w-md">
          <div className="aviation-card rounded-3xl p-8 space-y-6">
            <div className="text-center space-y-1">
              <h2 className="text-2xl font-extrabold text-white tracking-tight">
                Sign in to Airpool
              </h2>
              <p className="text-sm text-slate-300">
                Access your shared airport cab bookings
              </p>
            </div>

            <div className="bg-[#101827] rounded-2xl p-3.5 border border-[#f7c948]/10 space-y-2">
              <span className="text-[10px] font-bold text-[#a9b5c7] uppercase tracking-wider block">
                1-Click Demo Accounts
              </span>
              <div className="grid grid-cols-3 gap-2">
                {(["PASSENGER", "DRIVER", "ADMIN"] as const).map((role) => (
                  <button
                    key={role}
                    type="button"
                    onClick={() => handleDemoFill(role)}
                    className={`py-1.5 px-2 text-xs font-semibold rounded-xl border transition ${
                      email.includes(role.toLowerCase().slice(0, 6))
                        ? "bg-[#246BFD] text-white border-[#246BFD]"
                        : "bg-[#0f1722] text-slate-200 border-[#f7c948]/10 hover:bg-[#162131]"
                    }`}
                  >
                    {role === "PASSENGER" ? "Passenger" : role === "DRIVER" ? "Driver" : "Admin"}
                  </button>
                ))}
              </div>
            </div>

            {error && (
              <div className="p-3.5 bg-red-950/40 border border-red-500/30 text-red-200 text-xs rounded-xl flex items-center gap-2 animate-slide-up">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-4">
              <InputField
                label="Email or Mobile Number"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@airpool.in"
                icon={<Mail className="w-4 h-4" />}
              />

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-semibold text-slate-200">Password</label>
                  <Link href="/forgot-password" className="text-xs font-semibold text-[#7cc4ff] hover:text-[#a8d7ff] transition">
                    Forgot password?
                  </Link>
                </div>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
                    <Lock className="w-4 h-4" />
                  </span>
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="ap-input pl-10 pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <label className="flex items-center gap-2.5 cursor-pointer">
                <div className="relative">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="sr-only"
                  />
                  <div
                    className={`w-4.5 h-4.5 rounded border-2 flex items-center justify-center transition ${
                      rememberMe ? "bg-[#246BFD] border-[#246BFD]" : "border-[#f7c948]/20 bg-[#0b1220]"
                    }`}
                  >
                    {rememberMe && (
                      <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 12 12" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2 6l3 3 5-5" />
                      </svg>
                    )}
                  </div>
                </div>
                <span className="text-xs text-slate-300 font-medium">Remember me on this device</span>
              </label>

              <PrimaryButton type="submit" loading={loading} fullWidth size="lg">
                Sign In <ArrowRight className="w-4 h-4" />
              </PrimaryButton>
            </form>

            <div className="text-center text-sm text-slate-300">
              Don&apos;t have an account?{" "}
              <Link href="/register" className="font-semibold text-[#7cc4ff] hover:text-[#a8d7ff] transition">
                Create an account
              </Link>
            </div>

          </div>

          <p className="text-center text-xs text-[#667085] mt-6">
            By signing in, you agree to our{" "}
            <span className="underline cursor-pointer hover:text-[#246BFD] transition">Terms of Service</span>{" "}
            and{" "}
            <span className="underline cursor-pointer hover:text-[#246BFD] transition">Privacy Policy</span>.
          </p>
        </div>
      </div>
    </div>
  );
}
