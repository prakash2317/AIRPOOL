import { NextResponse } from "next/server";
import { dbRepository } from "@/lib/db/repository";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const passengerId = searchParams.get("passengerId") || "user-passenger-1";

  const bookings = dbRepository.getBookingsByPassengerId(passengerId);
  const allGroups = dbRepository.getRideGroups();

  const richBookings = bookings.map((b) => {
    const group = allGroups.find((g) => g.id === b.rideGroupId);
    return {
      ...b,
      group,
    };
  });

  return NextResponse.json({ bookings: richBookings });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { rideGroupId, passengerId, fareAmountINR } = body;

    if (!rideGroupId || !passengerId) {
      return NextResponse.json(
        { error: "Missing rideGroupId or passengerId" },
        { status: 400 }
      );
    }

    const booking = dbRepository.createBooking(
      rideGroupId,
      passengerId,
      fareAmountINR || 350
    );

    return NextResponse.json({ booking, success: true }, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
