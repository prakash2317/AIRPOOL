import { NextResponse } from "next/server";
import { dbRepository } from "@/lib/db/repository";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const group = dbRepository.getRideGroupById(id);
  if (!group) {
    return NextResponse.json({ error: "Ride group not found" }, { status: 404 });
  }

  const members = dbRepository.getRideMembers(id);
  const route = dbRepository.getRouteByGroupId(id);
  const driver = group.driverId
    ? dbRepository.getDrivers().find((d) => d.id === group.driverId)
    : null;
  const vehicle = group.vehicleId
    ? dbRepository.getVehicleById(group.vehicleId)
    : null;

  return NextResponse.json({
    group,
    members,
    route,
    driver,
    vehicle,
  });
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const {
      passengerId = "user-passenger-1",
      passengerName = "Rahul Sharma",
      destinationName = "Gachibowli",
      fareINR = 350,
    } = body;

    const group = dbRepository.getRideGroupById(id);
    if (!group) {
      return NextResponse.json({ error: "Group not found" }, { status: 404 });
    }

    if (group.bookedSeats >= group.totalSeats) {
      return NextResponse.json(
        { error: "This group is already at full capacity" },
        { status: 400 }
      );
    }

    // Add as member
    const newMember = dbRepository.addRideMember({
      rideGroupId: id,
      passengerTripId: `pt-${Date.now()}`,
      passengerId,
      passengerName,
      destinationName,
      pickupOrder: group.bookedSeats + 1,
      dropoffOrder: group.bookedSeats + 1,
      estimatedDropoffTime: "11:35 AM",
      individualFareINR: fareINR,
      status: "CONFIRMED",
    });

    // Create booking in PENDING_PAYMENT
    const booking = dbRepository.createBooking(id, passengerId, fareINR);

    return NextResponse.json({
      success: true,
      member: newMember,
      booking,
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
