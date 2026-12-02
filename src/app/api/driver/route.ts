import { NextResponse } from "next/server";
import { dbRepository } from "@/lib/db/repository";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const driverUserId = searchParams.get("userId") || "user-driver-1";

  const driver = dbRepository.getDriverByUserId(driverUserId);
  if (!driver) {
    return NextResponse.json({ error: "Driver not found" }, { status: 404 });
  }

  const user = dbRepository.getUserById(driver.userId);
  const vehicle = driver.activeVehicleId
    ? dbRepository.getVehicleById(driver.activeVehicleId)
    : null;

  // Active or assigned ride groups
  const allGroups = dbRepository.getRideGroups();
  const assignedGroups = allGroups.filter((g) => g.driverId === driver.id);
  const availableGroups = allGroups.filter(
    (g) => !g.driverId && (g.status === "CONFIRMED" || g.status === "FORMING")
  );

  return NextResponse.json({
    driver: {
      ...driver,
      name: user?.name,
      phone: user?.phone,
      avatarUrl: user?.avatarUrl,
    },
    vehicle,
    assignedGroups,
    availableGroups,
    earningsSummary: {
      todayINR: 2450,
      thisWeekINR: 14200,
      totalINR: driver.totalEarningsINR,
      tripsCompleted: driver.totalRides,
      airportTollReimbursed: 640,
    },
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { action, groupId, driverId, status } = body;

    if (action === "accept-group") {
      const group = dbRepository.updateRideGroup(groupId, {
        driverId,
        status: "CONFIRMED",
      });
      return NextResponse.json({ success: true, group });
    }

    if (action === "update-ride-status") {
      const group = dbRepository.updateRideGroup(groupId, {
        status,
      });

      if (status === "COMPLETED") {
        const driver = dbRepository
          .getDrivers()
          .find((d) => d.id === driverId);
        if (driver) {
          driver.totalRides += 1;
          driver.totalEarningsINR += 850;
        }
      }

      return NextResponse.json({ success: true, group });
    }

    return NextResponse.json({ error: "Invalid driver action" }, { status: 400 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
