"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Car,
  BookOpen,
  History,
  MapPin,
  User,
  HelpCircle,
  Plane,
  X,
  ChevronRight,
  Menu,
} from "lucide-react";
import { AIAssistantWidget } from "@/components/ui";

interface SidebarProps {
  role?: "PASSENGER" | "DRIVER" | "ADMIN";
  mobileOpen?: boolean;
  onClose?: () => void;
}

const passengerNav = [
  { label: "Overview",       href: "/dashboard",  icon: LayoutDashboard },
  { label: "Book a Ride",    href: "/book/flight", icon: Car },
  { label: "My Bookings",    href: "/bookings",    icon: BookOpen },
  { label: "Saved Places",   href: "/profile#places", icon: MapPin },
  { label: "Profile",        href: "/profile",     icon: User },
  { label: "Help & Support", href: "/profile#support", icon: HelpCircle },
];

const driverNav = [
  { label: "Dashboard",   href: "/driver",         icon: LayoutDashboard },
  { label: "Ride Requests", href: "/driver",       icon: Car },
  { label: "Earnings",    href: "/driver#earnings", icon: History },
  { label: "Profile",     href: "/driver#profile",  icon: User },
  { label: "Support",     href: "/driver#support",  icon: HelpCircle },
];

const adminNav = [
  { label: "Overview",         href: "/admin",             icon: LayoutDashboard },
  { label: "Passengers",       href: "/admin#passengers",  icon: User },
  { label: "Drivers",          href: "/admin#drivers",     icon: Car },
  { label: "Bookings",         href: "/admin#bookings",    icon: BookOpen },
  { label: "Demo Monitoring",  href: "/admin#monitoring",  icon: MapPin },
  { label: "AI Analytics",     href: "/admin#ai",          icon: History },
  { label: "Payments",         href: "/admin#payments",    icon: History },
  { label: "Reports",          href: "/admin#reports",     icon: HelpCircle },
];

export function DashboardSidebar({ role = "PASSENGER", mobileOpen, onClose }: SidebarProps) {
  const pathname = usePathname();

  const navItems =
    role === "DRIVER" ? driverNav : role === "ADMIN" ? adminNav : passengerNav;

  const sidebar = (
    <aside className="flex flex-col w-64 min-h-full bg-[#090e17] border-r border-[#f7c948]/15 text-[#f5f7fa]">
      {/* Logo Area */}
      <div className="h-16 flex items-center px-5 border-b border-[#f7c948]/15 gap-3 shrink-0">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#101b2a] border border-[#f7c948]/30 flex items-center justify-center shadow-[0_0_15px_rgba(247,201,72,0.15)]">
            <div className="relative">
              <Plane className="w-4.5 h-4.5 text-[#f7c948] transform -rotate-45" />
              <Car className="w-3 h-3 text-white absolute -bottom-0.5 -right-0.5" />
            </div>
          </div>
          <div>
            <div className="text-base font-bold text-white tracking-tight">
              Air<span className="text-[#f7c948]">pool</span>
            </div>
            <div className="text-[10px] text-[#9aa8ba] font-medium tracking-tight">
              {role === "DRIVER" ? "Airpool Driver Hub" : role === "ADMIN" ? "Airpool Operations" : "Airpool Passenger"}
            </div>
          </div>
        </Link>
        {onClose && (
          <button onClick={onClose} className="ml-auto p-1.5 rounded-lg hover:bg-[#121c2b] text-[#9aa8ba] hover:text-white transition">
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Nav Items */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map(({ label, href, icon: Icon }) => {
          const isActive = pathname === href || (href !== "/dashboard" && href !== "/driver" && href !== "/admin" && pathname.startsWith(href));
          return (
            <Link
              key={href}
              href={href}
              onClick={onClose}
              className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                isActive
                  ? "bg-[#f7c948]/15 text-[#f7c948] border border-[#f7c948]/30 shadow-[0_0_12px_rgba(247,201,72,0.15)]"
                  : "text-[#9aa8ba] hover:bg-[#121c2b] hover:text-[#f5f7fa]"
              }`}
            >
              <Icon className={`w-4 h-4 shrink-0 ${isActive ? "text-[#f7c948]" : "text-[#9aa8ba]"}`} />
              <span>{label}</span>
              {isActive && <ChevronRight className="w-3.5 h-3.5 ml-auto text-[#f7c948]" />}
            </Link>
          );
        })}
      </nav>

      {/* Airport Info Badge */}
      <div className="mx-3 mb-4 p-3.5 rounded-xl bg-[#0c1320] border border-[#f7c948]/15 space-y-1">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#34d399] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#34d399]" />
          </span>
          <span className="text-xs font-bold text-[#34d399]">Airpool RGIA Demo Hub</span>
        </div>
        <p className="text-[11px] text-[#9aa8ba] leading-relaxed">
          Simulated sample data • 18 sample cabs • Not live airport information
        </p>
      </div>
    </aside>
  );

  // Mobile overlay
  if (mobileOpen !== undefined) {
    return (
      <>
        {/* Backdrop */}
        {mobileOpen && (
          <div
            className="fixed inset-0 bg-[#070b12]/80 backdrop-blur-sm z-40 lg:hidden animate-fade-in"
            onClick={onClose}
          />
        )}
        {/* Drawer */}
        <div
          className={`fixed inset-y-0 left-0 z-50 lg:hidden transition-transform duration-300 ${
            mobileOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          {sidebar}
        </div>
      </>
    );
  }

  return sidebar;
}

// ============================================================
// DASHBOARD SHELL LAYOUT
// ============================================================

export function DashboardShell({
  children,
  role = "PASSENGER",
  title,
  subtitle,
  action,
}: {
  children: React.ReactNode;
  role?: "PASSENGER" | "DRIVER" | "ADMIN";
  title?: string;
  subtitle?: string;
  action?: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = React.useState(false);

  return (
    <div className="flex min-h-screen bg-[#070b12] text-[#f5f7fa]">
      {/* Desktop Sidebar */}
      <div className="hidden lg:flex">
        <DashboardSidebar role={role} />
      </div>

      {/* Mobile Sidebar */}
      <DashboardSidebar
        role={role}
        mobileOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Dashboard Top Bar */}
        <header className="h-16 bg-[#090e17]/90 backdrop-blur-md border-b border-[#f7c948]/15 flex items-center px-4 sm:px-6 gap-4 sticky top-0 z-30">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden p-2 text-[#9aa8ba] hover:text-white hover:bg-[#121c2b] rounded-xl transition"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="flex-1">
            {title && <h2 className="text-base font-bold text-white tracking-tight">{title}</h2>}
            {subtitle && <p className="text-xs text-[#9aa8ba]">{subtitle}</p>}
          </div>

          {action && <div>{action}</div>}
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6 overflow-auto animate-page-enter">
          {children}
        </main>

        {role === "PASSENGER" && <AIAssistantWidget role={role} />}
      </div>
    </div>
  );
}
