import React from "react";
import Link from "next/link";
import { Plane, Car, Shield, MapPin, Heart, ArrowRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#070b12] text-[#9aa8ba] border-t border-[#f7c948]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#101b2a] border border-[#f7c948]/30 flex items-center justify-center text-[#f7c948] shadow-[0_0_15px_rgba(247,201,72,0.15)]">
                <Plane className="w-5 h-5 transform -rotate-45" />
              </div>
              <span className="text-2xl font-black tracking-tight text-white">
                Air<span className="text-[#f7c948]">pool</span>
              </span>
            </Link>
            <p className="text-sm text-[#9aa8ba] max-w-sm leading-relaxed">
              AI-powered airport shared cab booking platform. Connecting passengers arriving at
              Rajiv Gandhi International Airport (RGIA) Hyderabad to share verified cabs, slash waiting times, and save up to 75% on transportation.
            </p>
            <div className="flex items-center gap-2 text-xs text-[#34d399] font-medium">
              <span className="w-2 h-2 rounded-full bg-[#34d399] animate-pulse" />
              <span>Launch Hub: RGIA Shamshabad, Hyderabad, Telangana • Pillar 14</span>
            </div>
          </div>

          {/* Passengers */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#f7c948]">
              Passengers
            </h4>
            <ul className="space-y-2 text-sm text-[#9aa8ba]">
              <li>
                <Link href="/book/flight" className="hover:text-white transition">
                  Book a Shared Cab
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-white transition">
                  Passenger Dashboard
                </Link>
              </li>
              <li>
                <Link href="/bookings" className="hover:text-white transition">
                  My Bookings
                </Link>
              </li>
              <li>
                <Link href="/profile" className="hover:text-white transition">
                  Passenger Profile
                </Link>
              </li>
            </ul>
          </div>

          {/* Drivers & Fleet */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#f7c948]">
              RGIA Drivers
            </h4>
            <ul className="space-y-2 text-sm text-[#9aa8ba]">
              <li>
                <Link href="/driver" className="hover:text-white transition">
                  Driver Portal
                </Link>
              </li>
              <li>
                <span className="text-[#9aa8ba]">Commercial Badge Verification</span>
              </li>
              <li>
                <span className="text-[#9aa8ba]">RGIA Parking Reimbursement</span>
              </li>
              <li>
                <span className="text-[#9aa8ba]">Guaranteed Return Fares</span>
              </li>
            </ul>
          </div>

          {/* Operations & Platform */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#f7c948]">
              Platform
            </h4>
            <ul className="space-y-2 text-sm text-[#9aa8ba]">
              <li>
                <Link href="/admin" className="hover:text-white transition">
                  Admin Dashboard
                </Link>
              </li>
              <li>
                <span className="text-[#9aa8ba]">SmartMatch AI Algorithm</span>
              </li>
              <li>
                <span className="text-[#9aa8ba]">Outer Ring Road (ORR) Corridors</span>
              </li>
              <li>
                <span className="text-[#9aa8ba]">Razorpay Test Payments</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Corridor Hubs */}
        <div className="mt-12 pt-8 border-t border-[#f7c948]/10 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs text-[#9aa8ba]">
          <div>
            <span className="font-bold text-white block mb-1">Cyberabad Corridor</span>
            Gachibowli • Kondapur • Madhapur • Hitec City
          </div>
          <div>
            <span className="font-bold text-white block mb-1">Central Hyderabad</span>
            Jubilee Hills • Banjara Hills • Begumpet
          </div>
          <div>
            <span className="font-bold text-white block mb-1">North & East Hub</span>
            Secunderabad • Tarnaka • Uppal
          </div>
          <div>
            <span className="font-bold text-white block mb-1">RGIA Pickup Point</span>
            Terminal 1 • Pillars 12 to 16 Shared Zone
          </div>
        </div>

        {/* Disclaimer & Copyright */}
        <div className="mt-8 pt-8 border-t border-[#f7c948]/10 flex flex-col md:flex-row items-center justify-between text-xs text-[#9aa8ba] gap-4">
          <p>© 2026 Airpool Inc. All rights reserved. Initial launch at Rajiv Gandhi International Airport, Hyderabad.</p>
          <div className="flex items-center gap-4">
            <span className="bg-[#101b2a] border border-[#f7c948]/20 text-[#f7c948] px-2.5 py-1 rounded-full font-mono text-[11px]">
              RGIA Demonstration Mode
            </span>
            <span>Safety First • Police Verified Commercial Drivers</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
