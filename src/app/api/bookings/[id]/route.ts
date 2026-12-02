import { NextResponse } from "next/server";
import { dbRepository } from "@/lib/db/repository";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const booking = dbRepository.getBookingById(id);
  if (!booking) {
    return NextResponse.json({ error: "Booking not found" }, { status: 404 });
  }

  const group = dbRepository.getRideGroupById(booking.rideGroupId);
  const driver = group?.driverId
    ? dbRepository.getDrivers().find((d) => d.id === group.driverId)
    : null;
  const driverUser = driver
    ? dbRepository.getUserById(driver.userId)
    : null;
  const vehicle = group?.vehicleId
    ? dbRepository.getVehicleById(group.vehicleId)
    : null;
  const members = group ? dbRepository.getRideMembers(group.id) : [];

  return NextResponse.json({
    booking,
    group,
    driver: driver ? { ...driver, name: driverUser?.name, phone: driverUser?.phone } : null,
    vehicle,
    members,
  });
}
