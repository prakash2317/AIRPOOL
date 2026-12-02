import { NextResponse } from "next/server";
import { findSmartMatches } from "@/lib/ai/smart-match";
import { dbRepository } from "@/lib/db/repository";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      destinationId = "dest-gachibowli",
      flightNumber = "6E 532",
      arrivalTimeStr = "10:00 AM",
      passengerCount = 1,
    } = body;

    const matches = await findSmartMatches({
      destinationId,
      flightNumber,
      arrivalTimeStr,
      passengerCount,
    });

    const matchingParams = dbRepository.getMatchingParams();

    return NextResponse.json({
      matches,
      parameters: matchingParams,
      timestamp: new Date().toISOString(),
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || "Failed to compute ride matches" },
      { status: 500 }
    );
  }
}
