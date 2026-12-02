import { NextResponse } from "next/server";
import { dbRepository } from "@/lib/db/repository";

export async function GET() {
  const metrics = dbRepository.getAdminMetrics();
  const drivers = dbRepository.getDrivers().map((d) => {
    const user = dbRepository.getUserById(d.userId);
    const vehicle = d.activeVehicleId
      ? dbRepository.getVehicleById(d.activeVehicleId)
      : null;
    return {
      ...d,
      name: user?.name,
      phone: user?.phone,
      email: user?.email,
      vehicle,
    };
  });

  const passengers = dbRepository
    .getUsers()
    .filter((u) => u.role === "PASSENGER");
  const bookings = dbRepository.getBookings();
  const groups = dbRepository.getRideGroups();
  const matchingParams = dbRepository.getMatchingParams();
  const tickets = dbRepository.getTickets();

  return NextResponse.json({
    metrics,
    drivers,
    passengers,
    bookings,
    groups,
    matchingParams,
    tickets,
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { action } = body;

    if (action === "verify-driver") {
      const { driverId, status } = body;
      const updated = dbRepository.updateDriverStatus(driverId, status);
      return NextResponse.json({ success: true, driver: updated });
    }

    if (action === "update-matching-parameters") {
      const { params } = body;
      const updated = dbRepository.updateMatchingParams(params);
      return NextResponse.json({ success: true, parameters: updated });
    }

    if (action === "reset-demo") {
      dbRepository.resetDemoData();
      return NextResponse.json({ success: true, message: "Demo data reset" });
    }

    return NextResponse.json({ error: "Invalid admin action" }, { status: 400 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
