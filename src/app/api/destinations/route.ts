import { NextResponse } from "next/server";
import { dbRepository } from "@/lib/db/repository";
import { RGIA_COORDINATES } from "@/lib/db/mock-data";

export async function GET() {
  const destinations = dbRepository.getDestinations();
  return NextResponse.json({
    destinations,
    airport: RGIA_COORDINATES,
  });
}
