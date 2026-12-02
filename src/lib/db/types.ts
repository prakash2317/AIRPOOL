// Data Types matching Prisma Schema for Airpool

export type UserRole = "PASSENGER" | "DRIVER" | "ADMIN";
export type VerificationStatus = "PENDING" | "VERIFIED" | "REJECTED";
export type VehicleType = "SEDAN" | "SUV" | "XL";
export type FlightStatus = "ON_TIME" | "DELAYED" | "LANDED";
export type TripStatus = "SEARCHING" | "MATCHED" | "BOOKED" | "COMPLETED" | "CANCELLED";
export type GroupStatus = "FORMING" | "CONFIRMED" | "IN_PROGRESS" | "COMPLETED" | "CANCELLED";
export type MemberStatus = "PENDING_CONFIRMATION" | "CONFIRMED" | "DECLINED";
export type BookingStatus = "PENDING_PAYMENT" | "CONFIRMED" | "IN_TRANSIT" | "COMPLETED" | "CANCELLED";
export type PaymentStatus = "UNPAID" | "PAID" | "REFUNDED";
export type PaymentMethod = "UPI" | "CARD" | "NETBANKING" | "RAZORPAY_TEST";
export type NotificationType = "MATCH_FOUND" | "BOOKING_CONFIRMED" | "RIDE_STATUS" | "SYSTEM";
export type TicketStatus = "OPEN" | "RESOLVED";

export interface User {
  id: string;
  email: string;
  passwordHash: string;
  name: string;
  phone: string;
  role: UserRole;
  gender?: string;
  emergencyContact?: string;
  avatarUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export interface PassengerProfile {
  id: string;
  userId: string;
  preferredLanguage: string;
  luggagePreference: string;
  ridesCount: number;
  totalSavingsINR: number;
  isVerified: boolean;
}

export interface DriverProfile {
  id: string;
  userId: string;
  licenseNumber: string;
  badgeNumber: string;
  verificationStatus: VerificationStatus;
  rating: number;
  totalRides: number;
  totalEarningsINR: number;
  activeVehicleId?: string;
}

export interface Vehicle {
  id: string;
  driverId: string;
  make: string;
  model: string;
  year: number;
  licensePlate: string;
  type: VehicleType;
  seatingCapacity: number;
  acAvailable: boolean;
  isApproved: boolean;
}

export interface Flight {
  id: string;
  flightNumber: string;
  airline: string;
  arrivalAirportCode: string;
  originAirport: string;
  scheduledDate: string;
  scheduledTime: string;
  status: FlightStatus;
  terminal: string;
  gate: string;
}

export interface Destination {
  id: string;
  name: string;
  address: string;
  areaName: string;
  latitude: number;
  longitude: number;
  popularLandmark: string;
  zoneCategory: string;
  estimatedSoloFareINR: number;
}

export interface PassengerTrip {
  id: string;
  passengerId: string;
  flightId: string;
  destinationId: string;
  preferredWindowStart: string;
  preferredWindowEnd: string;
  passengerCount: number;
  luggagePieces: number;
  maxDetourMinutes: number;
  status: TripStatus;
  createdAt: string;
}

export interface RideGroup {
  id: string;
  driverId?: string;
  vehicleId?: string;
  flightArrivalWindow: string;
  pickupPoint: string;
  status: GroupStatus;
  totalSeats: number;
  bookedSeats: number;
  baseFareINR: number;
  perPassengerFareINR: number;
  routeDetourMinutes: number;
  matchScore: number;
  destinationSummary: string;
  createdAt: string;
  updatedAt: string;
}

export interface RideMember {
  id: string;
  rideGroupId: string;
  passengerTripId: string;
  passengerId: string;
  passengerName: string;
  destinationName: string;
  pickupOrder: number;
  dropoffOrder: number;
  estimatedDropoffTime: string;
  individualFareINR: number;
  status: MemberStatus;
}

export interface Booking {
  id: string;
  bookingReference: string;
  rideGroupId: string;
  passengerId: string;
  status: BookingStatus;
  fareAmountINR: number;
  paymentStatus: PaymentStatus;
  paymentMethod?: PaymentMethod;
  transactionId?: string;
  pickupPillar: string;
  createdAt: string;
}

export interface RouteData {
  id: string;
  rideGroupId: string;
  originLat: number;
  originLng: number;
  originName: string;
  waypoints: {
    name: string;
    area: string;
    lat: number;
    lng: number;
    order: number;
    estimatedArrival: string;
  }[];
  totalDistanceKm: number;
  totalDurationMinutes: number;
}

export interface NotificationItem {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: NotificationType;
  isRead: boolean;
  linkUrl?: string;
  createdAt: string;
}

export interface SupportTicket {
  id: string;
  userId: string;
  userName: string;
  subject: string;
  category: string;
  message: string;
  status: TicketStatus;
  priority: "LOW" | "NORMAL" | "HIGH";
  createdAt: string;
}
