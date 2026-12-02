import {
  User,
  PassengerProfile,
  DriverProfile,
  Vehicle,
  Flight,
  Destination,
  RideGroup,
  RideMember,
  Booking,
  RouteData,
  NotificationItem,
  SupportTicket,
  BookingStatus,
  PaymentStatus,
  PaymentMethod,
  VerificationStatus,
} from "./types";
import {
  INITIAL_USERS,
  INITIAL_PASSENGER_PROFILES,
  INITIAL_DRIVERS,
  INITIAL_VEHICLES,
  INITIAL_FLIGHTS,
  INITIAL_DESTINATIONS,
  INITIAL_RIDE_GROUPS,
  INITIAL_RIDE_MEMBERS,
  INITIAL_BOOKINGS,
  INITIAL_ROUTES,
  INITIAL_NOTIFICATIONS,
  INITIAL_SUPPORT_TICKETS,
  RGIA_COORDINATES,
} from "./mock-data";

// Global in-memory storage to survive hot reloads in Next.js
declare global {
  var __airpoolDb: {
    users: User[];
    passengerProfiles: PassengerProfile[];
    drivers: DriverProfile[];
    vehicles: Vehicle[];
    flights: Flight[];
    destinations: Destination[];
    rideGroups: RideGroup[];
    rideMembers: RideMember[];
    bookings: Booking[];
    routes: RouteData[];
    notifications: NotificationItem[];
    tickets: SupportTicket[];
    matchingParams: {
      routeSimilarityWeight: number;
      timeCompatibilityWeight: number;
      detourToleranceWeight: number;
      capacityFitWeight: number;
      maxDetourMinutes: number;
      timeWindowMinutes: number;
    };
  } | undefined;
}

function getDb() {
  if (!globalThis.__airpoolDb) {
    globalThis.__airpoolDb = {
      users: [...INITIAL_USERS],
      passengerProfiles: [...INITIAL_PASSENGER_PROFILES],
      drivers: [...INITIAL_DRIVERS],
      vehicles: [...INITIAL_VEHICLES],
      flights: [...INITIAL_FLIGHTS],
      destinations: [...INITIAL_DESTINATIONS],
      rideGroups: [...INITIAL_RIDE_GROUPS],
      rideMembers: [...INITIAL_RIDE_MEMBERS],
      bookings: [...INITIAL_BOOKINGS],
      routes: [...INITIAL_ROUTES],
      notifications: [...INITIAL_NOTIFICATIONS],
      tickets: [...INITIAL_SUPPORT_TICKETS],
      matchingParams: {
        routeSimilarityWeight: 40,
        timeCompatibilityWeight: 25,
        detourToleranceWeight: 20,
        capacityFitWeight: 15,
        maxDetourMinutes: 18,
        timeWindowMinutes: 45,
      },
    };
  }
  return globalThis.__airpoolDb;
}

export const dbRepository = {
  // Users & Auth
  getUsers: () => getDb().users,
  getUserById: (id: string) => getDb().users.find((u) => u.id === id),
  getUserByEmail: (email: string) =>
    getDb().users.find((u) => u.email.toLowerCase() === email.toLowerCase()),
  createUser: (userData: Omit<User, "id" | "createdAt" | "updatedAt">) => {
    const db = getDb();
    const newUser: User = {
      ...userData,
      id: `user-${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    db.users.push(newUser);
    if (newUser.role === "PASSENGER") {
      db.passengerProfiles.push({
        id: `pp-${Date.now()}`,
        userId: newUser.id,
        preferredLanguage: "English",
        luggagePreference: "Standard",
        ridesCount: 0,
        totalSavingsINR: 0,
        isVerified: true,
      });
    }
    return newUser;
  },

  // Destinations & Flights
  getDestinations: () => getDb().destinations,
  getDestinationById: (id: string) =>
    getDb().destinations.find((d) => d.id === id),
  getFlights: () => getDb().flights,
  getFlightById: (id: string) => getDb().flights.find((f) => f.id === id),
  addFlight: (flight: Omit<Flight, "id">) => {
    const db = getDb();
    const newFlight: Flight = {
      ...flight,
      id: `fl-${Date.now()}`,
    };
    db.flights.unshift(newFlight);
    return newFlight;
  },

  // Groups & Members
  getRideGroups: () => getDb().rideGroups,
  getRideGroupById: (id: string) => getDb().rideGroups.find((g) => g.id === id),
  createRideGroup: (group: Omit<RideGroup, "id" | "createdAt" | "updatedAt">) => {
    const db = getDb();
    const newGroup: RideGroup = {
      ...group,
      id: `group-${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    db.rideGroups.unshift(newGroup);
    return newGroup;
  },
  updateRideGroup: (id: string, updates: Partial<RideGroup>) => {
    const db = getDb();
    const idx = db.rideGroups.findIndex((g) => g.id === id);
    if (idx !== -1) {
      db.rideGroups[idx] = {
        ...db.rideGroups[idx],
        ...updates,
        updatedAt: new Date().toISOString(),
      };
      return db.rideGroups[idx];
    }
    return null;
  },

  getRideMembers: (groupId: string) =>
    getDb().rideMembers.filter((m) => m.rideGroupId === groupId),
  addRideMember: (member: Omit<RideMember, "id">) => {
    const db = getDb();
    const newMember: RideMember = {
      ...member,
      id: `rm-${Date.now()}`,
    };
    db.rideMembers.push(newMember);
    // Update group booked count
    const group = db.rideGroups.find((g) => g.id === member.rideGroupId);
    if (group) {
      group.bookedSeats = Math.min(group.totalSeats, group.bookedSeats + 1);
      if (group.bookedSeats >= 3) {
        group.status = "CONFIRMED";
      }
    }
    return newMember;
  },

  // Bookings
  getBookings: () => getDb().bookings,
  getBookingsByPassengerId: (passengerId: string) =>
    getDb().bookings.filter((b) => b.passengerId === passengerId),
  getBookingById: (id: string) => getDb().bookings.find((b) => b.id === id),
  createBooking: (
    rideGroupId: string,
    passengerId: string,
    fareAmountINR: number
  ) => {
    const db = getDb();
    const bookingRef = `AP-HYD-${Math.floor(10000 + Math.random() * 90000)}`;
    const newBooking: Booking = {
      id: `book-${Date.now()}`,
      bookingReference: bookingRef,
      rideGroupId,
      passengerId,
      status: "PENDING_PAYMENT",
      fareAmountINR,
      paymentStatus: "UNPAID",
      pickupPillar: RGIA_COORDINATES.pickupZone,
      createdAt: new Date().toISOString(),
    };
    db.bookings.unshift(newBooking);
    return newBooking;
  },
  updateBooking: (id: string, updates: Partial<Booking>) => {
    const db = getDb();
    const idx = db.bookings.findIndex((b) => b.id === id);
    if (idx !== -1) {
      db.bookings[idx] = { ...db.bookings[idx], ...updates };
      return db.bookings[idx];
    }
    return null;
  },

  // Payment Processing (Test Mode & Razorpay simulator)
  processPayment: (
    bookingId: string,
    paymentMethod: PaymentMethod = "RAZORPAY_TEST"
  ) => {
    const db = getDb();
    const booking = db.bookings.find((b) => b.id === bookingId);
    if (!booking) return null;

    const txnId = `pay_rzp_test_${Math.floor(100000 + Math.random() * 900000)}`;
    booking.paymentStatus = "PAID";
    booking.status = "CONFIRMED";
    booking.paymentMethod = paymentMethod;
    booking.transactionId = txnId;

    // Add passenger profile savings
    const profile = db.passengerProfiles.find(
      (p) => p.userId === booking.passengerId
    );
    if (profile) {
      profile.ridesCount += 1;
      profile.totalSavingsINR += Math.max(800, 1400 - booking.fareAmountINR);
    }

    // Add notification
    db.notifications.unshift({
      id: `notif-${Date.now()}`,
      userId: booking.passengerId,
      title: "Shared Cab Confirmed! 🚕",
      message: `Your booking ${booking.bookingReference} has been confirmed. Meet your shared ride at ${RGIA_COORDINATES.pickupZone}.`,
      type: "BOOKING_CONFIRMED",
      isRead: false,
      linkUrl: `/bookings`,
      createdAt: new Date().toISOString(),
    });

    return { booking, txnId };
  },

  // Drivers & Vehicles
  getDrivers: () => getDb().drivers,
  getDriverByUserId: (userId: string) =>
    getDb().drivers.find((d) => d.userId === userId),
  updateDriverStatus: (driverId: string, status: VerificationStatus) => {
    const db = getDb();
    const driver = db.drivers.find((d) => d.id === driverId);
    if (driver) {
      driver.verificationStatus = status;
      return driver;
    }
    return null;
  },
  getVehicles: () => getDb().vehicles,
  getVehicleById: (id: string) => getDb().vehicles.find((v) => v.id === id),

  // Routes
  getRouteByGroupId: (groupId: string) =>
    getDb().routes.find((r) => r.rideGroupId === groupId),
  createRoute: (route: RouteData) => {
    const db = getDb();
    db.routes.push(route);
    return route;
  },

  // Notifications
  getNotifications: (userId: string) =>
    getDb().notifications.filter((n) => n.userId === userId),
  addNotification: (notif: Omit<NotificationItem, "id" | "createdAt">) => {
    const db = getDb();
    const item: NotificationItem = {
      ...notif,
      id: `notif-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    db.notifications.unshift(item);
    return item;
  },
  markNotificationRead: (id: string) => {
    const db = getDb();
    const notif = db.notifications.find((n) => n.id === id);
    if (notif) notif.isRead = true;
    return notif;
  },

  // Support Tickets
  getTickets: () => getDb().tickets,
  createTicket: (ticket: Omit<SupportTicket, "id" | "createdAt">) => {
    const db = getDb();
    const newTicket: SupportTicket = {
      ...ticket,
      id: `tick-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    db.tickets.unshift(newTicket);
    return newTicket;
  },

  // Matching Params
  getMatchingParams: () => getDb().matchingParams,
  updateMatchingParams: (
    params: Partial<ReturnType<typeof getDb>["matchingParams"]>
  ) => {
    const db = getDb();
    db.matchingParams = { ...db.matchingParams, ...params };
    return db.matchingParams;
  },

  // Admin Metrics
  getAdminMetrics: () => {
    const db = getDb();
    const totalPassengers = db.users.filter(
      (u) => u.role === "PASSENGER"
    ).length;
    const totalDrivers = db.drivers.length;
    const verifiedDrivers = db.drivers.filter(
      (d) => d.verificationStatus === "VERIFIED"
    ).length;
    const totalBookings = db.bookings.length;
    const activeRides = db.rideGroups.filter(
      (g) => g.status === "CONFIRMED" || g.status === "IN_PROGRESS"
    ).length;
    const completedRides = db.rideGroups.filter(
      (g) => g.status === "COMPLETED"
    ).length;
    const totalRevenueINR = db.bookings
      .filter((b) => b.paymentStatus === "PAID")
      .reduce((sum, b) => sum + b.fareAmountINR, 0);

    const totalSeatsAllocated = db.rideGroups.reduce(
      (sum, g) => sum + g.bookedSeats,
      0
    );
    const avgPassengersPerRide =
      db.rideGroups.length > 0
        ? Number((totalSeatsAllocated / db.rideGroups.length).toFixed(1))
        : 3.2;

    return {
      totalPassengers,
      totalDrivers,
      verifiedDrivers,
      totalBookings,
      activeRides,
      completedRides,
      totalRevenueINR,
      avgPassengersPerRide,
    };
  },

  resetDemoData: () => {
    globalThis.__airpoolDb = undefined;
    return getDb();
  },
};
