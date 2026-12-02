import { NextResponse } from "next/server";
import { dbRepository } from "@/lib/db/repository";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q") || "";

  let flights = dbRepository.getFlights();
  if (query.trim()) {
    const q = query.toLowerCase();
    flights = flights.filter(
      (f) =>
        f.flightNumber.toLowerCase().includes(q) ||
        f.airline.toLowerCase().includes(q) ||
        f.originAirport.toLowerCase().includes(q)
    );
  }

  return NextResponse.json({ flights });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { flightNumber, airline, scheduledTime, originAirport } = body;

    if (!flightNumber || !airline) {
      return NextResponse.json(
        { error: "Flight number and airline are required" },
        { status: 400 }
      );
    }

    const newFlight = dbRepository.addFlight({
      flightNumber: flightNumber.toUpperCase(),
      airline,
      arrivalAirportCode: "HYD",
      originAirport: originAirport || "Domestic Hub",
      scheduledDate: new Date().toISOString().split("T")[0],
      scheduledTime: scheduledTime || "10:30 AM",
      status: "ON_TIME",
      terminal: "T1",
      gate: "Arrival Hall",
    });

    return NextResponse.json({ flight: newFlight, success: true }, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
