<<<<<<< HEAD
# Airpool – AI-Powered Airport Shared Cab Booking Platform

> **"Your Flight. Your Route. Shared Fare."**  
> Initial Launch Hub: **Rajiv Gandhi International Airport (RGIA), Hyderabad, Telangana, India (HYD)**

---

## 🛫 Overview

**Airpool** is a modern, production-oriented full-stack web application designed to connect passengers arriving at Rajiv Gandhi International Airport (RGIA) travelling towards similar destinations. 

By intelligently grouping passengers arriving within compatible time windows along major expressway corridors (such as the Hyderabad Outer Ring Road towards Cyberabad, Gachibowli, Kondapur, and Madhapur), Airpool:
- Slashes airport cab transportation costs by **up to 75%** (solo ₹1,400 reduced to ~₹350/person).
- Eliminates taxi line delays by coordinating pickup at dedicated airport zones (Terminal 1, Pillar 14–16).
- Enforces strict safety standards through verified commercial drivers and transparent route sequences.
- Powers recommendations using **Airpool SmartMatch AI** with Gemini AI natural language explanations.

---

## ⚡ Technology Stack

- **Frontend**: Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS, Lucide React icons, Canvas Confetti.
- **Backend & APIs**: Next.js API Routes, TypeScript, RESTful endpoints.
- **Maps & Visualization**: Interactive Leaflet map engine with OpenStreetMap tiles, custom RGIA airport pins, waypoints, and Outer Ring Road route polylines.
- **AI Recommendation Engine**: Google Gemini API (`@google/genai`) combined with deterministic 4-factor scoring.
- **Database & Persistence**: Normalized 15-model schema ready for PostgreSQL & PostGIS with Prisma ORM; includes an instantaneous, persistent, zero-dependency in-memory repository pre-seeded with realistic Hyderabad demo data.
- **Payments**: Razorpay integration-ready architecture with an interactive sandbox test payment simulator (UPI, Cards, NetBanking).

---

## 🚕 Key Feature Highlights

### 1. SmartMatch AI Recommendation Engine
Uses a weighted deterministic scoring formula combined with Gemini AI explanations:
1. **Route & Corridor Similarity (40%)**: Compares destination coordinates along expressway exits.
2. **Flight Arrival-Time Compatibility (25%)**: Synchronizes passengers landing within a configurable ±30–45 minute window.
3. **Detour Tolerance Limit (20%)**: Enforces a strict maximum detour threshold (typically ≤ 15 mins).
4. **Vehicle Seating & Luggage Capacity (15%)**: Ensures Sedan (max 4) or SUV (max 6) limits are never breached.
5. **Gemini AI Explanations**: Generates natural language explanations reassuring travelers of safety, timing, and transparent savings.

### 2. End-to-End Passenger Journey
- **Landing Page (`/`)**: Real-time RGIA status, live fare savings calculator, FAQ, and quick flight search.
- **Flight Registration (`/book/flight`)**: Pre-populated with popular arrivals into HYD (IndiGo 6E 532, Air India AI 839, Vistara UK 871, Akasa Air QP 1420).
- **Destination Selection (`/book/destination`)**: Interactive map with Hyderabad corridor chips (Gachibowli, Kondapur, Madhapur, Hitec City, Jubilee Hills, Secunderabad) and detour slider.
- **AI Passenger Matching (`/book/matching`)**: Radar scan animation, compatibility scores, co-passenger profiles, and Gemini recommendations.
- **Shared Ride Review (`/book/confirm/[groupId]`)**: Explicit consent verification, route waypoint sequence, and transparent fare split.
- **Payment & Boarding Pass (`/book/payment/[bookingId]`)**: Razorpay test mode payment with confetti, dynamic QR code, driver assignment, and RGIA Pillar 14 directions.
- **Booking History (`/bookings`)**: Detailed filterable past, active, and upcoming trips.

### 3. Role-Based Portals & Quick Demo Switcher
- **Passenger Portal (`/dashboard`)**: Active trip status, savings analytics (₹12,450 saved), profile settings.
- **Driver Hub (`/driver`)**: Commercial driver profile (Ramesh Kumar - Badge #0429), vehicle details (Toyota Innova Crysta TS 08 UB 7712), live ride manifest, start/complete ride triggers, and earnings telemetry.
- **Admin Operations (`/admin`)**: Real-time operations room with 8 platform KPIs, driver verification actions (Approve/Revoke), bookings oversight, and configurable SmartMatch algorithm weight sliders.
- **Global 1-Click Role Switcher**: Located in the top navigation bar to seamlessly toggle between Passenger, Driver, and Admin roles.

---

## 🗄️ Database Schema (15 Normalized Models)

Defined in [`prisma/schema.prisma`](file:///c:/Users/BHANU%20PRAKASH/OneDrive/Desktop/AIRPORT%20POOL/prisma/schema.prisma):
1. `User` (Passengers, Drivers, Admins)
2. `PassengerProfile` (Luggage preference, rides count, savings)
3. `DriverProfile` (License, badge, verification status, rating, total earnings)
4. `Vehicle` (Make, model, year, plate, seating capacity, AC status)
5. `Flight` (Flight number, airline, RGIA terminal, scheduled arrival)
6. `Destination` (Hyderabad locality, latitude, longitude, landmark, zone category)
7. `PassengerTrip` (Trip request, flight link, destination, time window)
8. `RideGroup` (Active pool, driver, vehicle, status, total seats, base fare, detour)
9. `RideMember` (Passenger in group, pickup order, dropoff order, individual fare)
10. `Booking` (Booking reference e.g. `AP-HYD-84920`, status, fare amount, payment status)
11. `Route` (Origin RGIA coordinates, waypoints JSON, total distance, duration)
12. `Payment` (Transaction ID, method, amount, status, mode: TEST_MODE)
13. `Notification` (In-app notifications for matches and booking confirmations)
14. `Review` (Ratings and feedback)
15. `SupportTicket` (Flight delay rescheduling and support)

---

## 🔑 Demo Accounts & Pre-seeded Data

Password for all demo accounts: `demo123`

| Role | Name | Email | Details |
|---|---|---|---|
| **Passenger A** | Rahul Sharma | `passenger1@airpool.in` | Arriving on 6E 532 from DEL → Gachibowli |
| **Passenger B** | Priya Patel | `passenger2@airpool.in` | Arriving on AI 839 from BOM → Kondapur |
| **Passenger C** | Vikram Rao | `passenger3@airpool.in` | Arriving on UK 871 from BLR → Madhapur |
| **Driver Partner** | Ramesh Kumar | `driver1@airpool.in` | Toyota Innova Crysta (`TS 08 UB 7712`), Badge #0429 |
| **Driver Partner** | Mohammed Arif | `driver2@airpool.in` | Maruti Suzuki Dzire (`TS 09 EC 3450`), Badge #0891 |
| **Operations Admin** | Rajesh Varma | `admin@airpool.in` | RGIA Operations Lead |

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ (tested on Node v25.8.0)
- npm or yarn

### 1. Installation
Clone the repository and install dependencies:
\`\`\`bash
npm install
\`\`\`

### 2. Environment Configuration
Copy `.env.example` to `.env.local`:
\`\`\`bash
cp .env.example .env.local
\`\`\`
*(Optional)* Add your Google Gemini API key to `GEMINI_API_KEY` in `.env.local` to enable live Gemini AI generation. The app includes a high-fidelity local fallback if no key is provided.

### 3. Run Development Server
\`\`\`bash
npm run dev
\`\`\`
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Build for Production
\`\`\`bash
npm run build
npm run start
\`\`\`

---

## 📡 REST API Endpoints

- `GET /api/auth?email=...` - Retrieve user profile & notifications
- `POST /api/auth` - Login, register, or switch demo user
- `GET /api/flights` - Search RGIA arrival flights
- `POST /api/flights` - Register flight arrival
- `GET /api/destinations` - Get Hyderabad destinations and RGIA coordinates
- `POST /api/matching` - Compute SmartMatch AI passenger clusters and detour scores
- `GET /api/groups/:id` - Fetch group details, route, driver, and members
- `POST /api/groups/:id` - Join ride group & reserve seat
- `GET /api/bookings?passengerId=...` - Fetch user bookings
- `GET /api/bookings/:id` - Fetch single booking pass with driver details
- `POST /api/payments` - Process Razorpay test mode payment
- `GET /api/driver?userId=...` - Fetch driver manifest, vehicle, and earnings
- `POST /api/driver` - Update trip state (Start Ride, Complete Drop-offs)
- `GET /api/admin` - Operations telemetry, platform KPIs, driver verifications
- `POST /api/admin` - Verify/reject driver documents, adjust matching parameters
=======
# AIRPOOL
Airpool is an AI-powered airport shared cab booking platform that connects passengers arriving at similar times and travelling to nearby destinations. Built with Next.js, TypeScript, PostgreSQL, Prisma, Gemini AI, and Supabase, it enables intelligent passenger matching, transparent fare splitting, and secure shared airport transportation.
>>>>>>> de2d851372dd0a23729cb3577668fb3286280d95
