"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Car,
  Plane,
  Bell,
  Menu,
  X,
  Sparkles,
  ChevronDown,
  LogOut,
  CheckCircle2,
  User,
  BookOpen,
} from "lucide-react";
import { NotificationPanel } from "@/components/ui";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [notificationCount] = useState(3);
  const [scrolled, setScrolled] = useState(false);

  const roleDropRef = useRef<HTMLDivElement>(null);
  const profileDropRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const savedKey = "airpool_user";
    const legacySavedKey = "airportpool_user";
    const saved = localStorage.getItem(savedKey) || localStorage.getItem(legacySavedKey);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed) {
          setCurrentUser(parsed);
          localStorage.setItem(savedKey, JSON.stringify(parsed));
          if (localStorage.getItem(legacySavedKey)) localStorage.removeItem(legacySavedKey);
        }
      } catch { /* ignore */ }
    } else {
      const defaultUser = {
        id: "user-passenger-1",
        name: "Rahul Sharma",
        email: "passenger1@airpool.in",
        role: "PASSENGER",
      };
      setCurrentUser(defaultUser);
      localStorage.setItem(savedKey, JSON.stringify(defaultUser));
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (roleDropRef.current && !roleDropRef.current.contains(e.target as Node)) {
        setRoleDropdownOpen(false);
      }
      if (profileDropRef.current && !profileDropRef.current.contains(e.target as Node)) {
        setProfileDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleRoleSwitch = (role: "PASSENGER" | "DRIVER" | "ADMIN") => {
    const users: Record<string, any> = {
      PASSENGER: { id: "user-passenger-1", name: "Rahul Sharma", email: "passenger1@airpool.in", role: "PASSENGER" },
      DRIVER: { id: "user-driver-1", name: "Ramesh Kumar", email: "driver1@airpool.in", role: "DRIVER" },
      ADMIN: { id: "user-admin-1", name: "Rajesh Varma", email: "admin@airpool.in", role: "ADMIN" },
    };
    const destinations: Record<string, string> = {
      PASSENGER: "/dashboard",
      DRIVER: "/driver",
      ADMIN: "/admin",
    };
    setCurrentUser(users[role]);
    localStorage.setItem("airpool_user", JSON.stringify(users[role]));
    localStorage.removeItem("airportpool_user");
    setRoleDropdownOpen(false);
    router.push(destinations[role]);
  };

  const handleLogout = () => {
    localStorage.removeItem("airpool_user");
    localStorage.removeItem("airportpool_user");
    setCurrentUser(null);
    setProfileDropdownOpen(false);
    router.push("/login");
  };

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Book a Ride", href: "/book/flight" },
    { label: "Dashboard", href: "/dashboard" },
    { label: "My Bookings", href: "/bookings" },
    { label: "Driver Hub", href: "/driver" },
    { label: "Admin", href: "/admin" },
  ];

  const roleColors: Record<string, string> = {
    PASSENGER: "text-[#f7c948] bg-[#f7c948]/10",
    DRIVER: "text-[#34d399] bg-[#34d399]/10",
    ADMIN: "text-[#7cc4ff] bg-[#7cc4ff]/10",
  };

  const initials = currentUser?.name
    ? currentUser.name.split(" ").map((n: string) => n[0]).slice(0, 2).join("")
    : "U";

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b transition-all duration-200 ${
        scrolled
          ? "border-[#f7c948]/15 bg-[#070b12]/80 backdrop-blur-xl shadow-[0_8px_30px_rgba(0,0,0,0.35)]"
          : "border-[#f7c948]/10 bg-[#070b12]/80 backdrop-blur-md"
      }`}
    >
      <div className="border-b border-[#f7c948]/10 bg-[#0b1220]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-1.5 text-xs sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#34d399] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#34d399]" />
            </span>
            <span className="font-semibold text-[#f7c948]">Airpool RGIA Demo Hub</span>
            <span className="hidden text-[#9aa8ba] sm:inline">Simulated demo data • 18 sample cabs • RGIA (HYD), Pillar 14–16</span>
            <span className="text-[#9aa8ba] sm:hidden">RGIA (HYD) • Demo data</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden text-[#7d8aa0] md:inline text-[11px]">Demo Mode • Sample data</span>
            <div className="relative" ref={roleDropRef}>
              <button
                onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
                className="flex items-center gap-1.5 rounded-full border border-[#f7c948]/20 bg-[#101827] px-2.5 py-1 text-[11px] font-semibold text-[#f7c948] transition hover:border-[#f7c948]/45"
              >
                <span>Role: {currentUser?.role ?? "PASSENGER"}</span>
                <ChevronDown className="h-3 w-3" />
              </button>

              {roleDropdownOpen && (
                <div className="absolute right-0 z-50 mt-2 w-60 rounded-2xl border border-[#f7c948]/10 bg-[#0b1220] py-2 shadow-[0_20px_40px_rgba(0,0,0,0.35)] animate-slide-up">
                  <div className="px-3 pb-2 pt-1 text-[10px] font-bold uppercase tracking-wider text-[#9aa8ba]">
                    Quick Demo Switcher
                  </div>
                  {[
                    { role: "PASSENGER", name: "Passenger", sub: "Rahul Sharma – Gachibowli" },
                    { role: "DRIVER", name: "Driver Partner", sub: "Ramesh Kumar – Innova Crysta" },
                    { role: "ADMIN", name: "Ops Admin", sub: "Rajesh Varma – System Lead" },
                  ].map(({ role, name, sub }) => (
                    <button
                      key={role}
                      onClick={() => handleRoleSwitch(role as any)}
                      className={`flex w-full items-center justify-between px-3 py-2.5 text-left transition hover:bg-[#111d2d] ${currentUser?.role === role ? "bg-[#111d2d]" : ""}`}
                    >
                      <div>
                        <div className="text-xs font-semibold text-[#f5f7fa]">{name}</div>
                        <div className="text-[11px] text-[#9aa8ba]">{sub}</div>
                      </div>
                      {currentUser?.role === role && <CheckCircle2 className="h-4 w-4 text-[#f7c948]" />}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-6">
          <Link href="/" className="group flex shrink-0 items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#111d2d] shadow-[0_12px_28px_-16px_rgba(247,201,72,0.5)] transition-transform group-hover:scale-105">
              <div className="relative">
                <Plane className="h-5 w-5 -rotate-45 text-[#f7c948]" />
                <Car className="absolute -bottom-1 -right-1 h-3 w-3 text-white" />
              </div>
            </div>
            <div className="hidden sm:block">
              <div className="flex items-center gap-1.5">
                <span className="text-xl font-bold tracking-tight text-[#f5f7fa]">
                  Air<span className="text-[#f7c948]">pool</span>
                </span>
                <span className="rounded bg-[#f7c948]/10 px-1.5 py-0.5 text-[10px] font-bold tracking-wide text-[#f7c948]">HYD</span>
              </div>
              <p className="-mt-0.5 text-[10px] font-medium tracking-tight text-[#9aa8ba]">Your Flight. Your Route. Shared Fare.</p>
            </div>
          </Link>

          <nav className="hidden flex-1 items-center justify-center gap-0.5 lg:flex">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-xl px-3 py-2 text-sm font-medium transition-all ${
                    isActive ? "bg-[#f7c948]/12 text-[#f7c948] font-semibold" : "text-[#9aa8ba] hover:bg-[#101827] hover:text-[#f5f7fa]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden shrink-0 items-center gap-2 sm:flex">
            <div className="relative">
              <button
                onClick={() => setNotificationOpen(!notificationOpen)}
                className="relative rounded-xl p-2 text-[#9aa8ba] transition hover:bg-[#101827] hover:text-[#f5f7fa]"
              >
                <Bell className="h-5 w-5" />
                {notificationCount > 0 && <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-[#f87171] ring-2 ring-[#070b12]" />}
              </button>
              <NotificationPanel open={notificationOpen} onClose={() => setNotificationOpen(false)} />
            </div>

            {currentUser ? (
              <div className="relative" ref={profileDropRef}>
                <button
                  onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                  className="flex items-center gap-2 rounded-xl px-2.5 py-1.5 transition hover:bg-[#101827]"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#f7c948]/20 bg-[#f7c948]/10 text-xs font-bold text-[#f7c948]">
                    {initials}
                  </div>
                  <div className="hidden text-left lg:block">
                    <div className="text-xs font-semibold text-[#f5f7fa]">{currentUser.name}</div>
                    <div className={`mt-0.5 inline-flex rounded-full px-1.5 py-0.5 text-[10px] font-bold ${roleColors[currentUser.role]}`}>
                      {currentUser.role}
                    </div>
                  </div>
                  <ChevronDown className="hidden h-3.5 w-3.5 text-[#9aa8ba] lg:block" />
                </button>

                {profileDropdownOpen && (
                  <div className="absolute right-0 z-50 mt-2 w-52 rounded-2xl border border-[#f7c948]/10 bg-[#0b1220] py-2 shadow-[0_24px_48px_rgba(0,0,0,0.35)] animate-slide-up">
                    <div className="border-b border-[#f7c948]/10 px-3 py-2">
                      <div className="text-xs font-bold text-[#f5f7fa]">{currentUser.name}</div>
                      <div className="text-[11px] text-[#9aa8ba]">{currentUser.email}</div>
                    </div>
                    <Link href="/profile" onClick={() => setProfileDropdownOpen(false)} className="flex items-center gap-2 px-3 py-2 text-sm text-[#e5edf8] transition hover:bg-[#111d2d]">
                      <User className="h-4 w-4 text-[#9aa8ba]" />
                      My Profile
                    </Link>
                    <Link href="/bookings" onClick={() => setProfileDropdownOpen(false)} className="flex items-center gap-2 px-3 py-2 text-sm text-[#e5edf8] transition hover:bg-[#111d2d]">
                      <BookOpen className="h-4 w-4 text-[#9aa8ba]" />
                      My Bookings
                    </Link>
                    <div className="mt-1 border-t border-[#f7c948]/10 pt-1">
                      <button onClick={handleLogout} className="flex w-full items-center gap-2 px-3 py-2 text-sm text-[#f87171] transition hover:bg-[#1f1112]">
                        <LogOut className="h-4 w-4" />
                        Sign Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link href="/login" className="rounded-xl px-4 py-2 text-sm font-semibold text-[#f5f7fa] transition hover:bg-[#101827]">Sign In</Link>
                <Link href="/register" className="rounded-xl bg-[#f7c948] px-4 py-2 text-sm font-semibold text-[#090d14] shadow-[0_16px_30px_-16px_rgba(247,201,72,0.8)] transition hover:bg-[#ffd76a]">Get Started</Link>
              </div>
            )}

            <Link href="/book/flight" className="inline-flex items-center gap-1.5 rounded-xl bg-[#f7c948] px-4 py-2 text-sm font-semibold text-[#090d14] shadow-[0_16px_30px_-16px_rgba(247,201,72,0.8)] transition-all hover:-translate-y-0.5 hover:bg-[#ffd76a]">
              <Sparkles className="h-4 w-4" />
              <span>Book Cab</span>
            </Link>
          </div>

          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="rounded-xl p-2 text-[#9aa8ba] transition hover:bg-[#101827] hover:text-[#f5f7fa] lg:hidden">
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-[#f7c948]/10 bg-[#070b12] px-4 pb-6 pt-3 animate-slide-up lg:hidden">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className={`block rounded-xl px-3 py-2.5 text-sm font-medium transition ${pathname === link.href ? "bg-[#f7c948]/12 text-[#f7c948]" : "text-[#9aa8ba] hover:bg-[#101827] hover:text-[#f5f7fa]"}`}
            >
              {link.label}
            </Link>
          ))}
          <div className="mt-4 flex flex-col gap-2 border-t border-[#f7c948]/10 pt-4">
            {currentUser && (
              <div className="mb-2 flex items-center gap-3 rounded-xl bg-[#101827] p-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#f7c948]/20 bg-[#f7c948]/10 text-xs font-bold text-[#f7c948]">{initials}</div>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-xs font-bold text-[#f5f7fa]">{currentUser.name}</div>
                  <div className="text-[10px] text-[#9aa8ba]">{currentUser.email}</div>
                </div>
              </div>
            )}
            <div className="flex gap-2">
              {!currentUser ? (
                <>
                  <Link href="/login" className="flex-1 rounded-xl bg-[#101827] px-3 py-2.5 text-center text-sm font-semibold text-[#f5f7fa]">Sign In</Link>
                  <Link href="/register" className="flex-1 rounded-xl bg-[#f7c948] px-3 py-2.5 text-center text-sm font-semibold text-[#090d14]">Get Started</Link>
                </>
              ) : (
                <button onClick={handleLogout} className="flex-1 rounded-xl bg-[#1f1112] px-3 py-2.5 text-center text-sm font-semibold text-[#f87171]">Sign Out</button>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
