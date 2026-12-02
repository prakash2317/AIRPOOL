import { GoogleGenAI } from "@google/genai";
import { Destination, Flight, RideGroup } from "../db/types";
import { RGIA_COORDINATES } from "../db/mock-data";
import { dbRepository } from "../db/repository";

export interface MatchCandidate {
  passengerName: string;
  flightNumber: string;
  airline: string;
  arrivalTime: string;
  destination: Destination;
  detourMinutes: number;
}

export interface MatchRecommendation {
  groupId: string;
  groupTitle: string;
  compatibilityScore: number;
  routeSimilarityScore: number;
  timeCompatibilityScore: number;
  detourScore: number;
  capacityScore: number;
  existingPassengers: MatchCandidate[];
  newPassengerDestination: Destination;
  estimatedDetourMinutes: number;
  soloFareINR: number;
  sharedFareINR: number;
  savingsPercentage: number;
  vehicleType: string;
  seatsAvailable: number;
  totalSeats: number;
  pickupZone: string;
  aiExplanation: string;
  stopsSequence: string[];
}

// Haversine formula to compute distance in km
function calculateDistanceKm(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371; // Earth radius in km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Number((R * c).toFixed(1));
}

// Convert "10:15 AM" to minutes from midnight
function parseTimeToMinutes(timeStr: string): number {
  const parts = timeStr.trim().split(" ");
  if (parts.length < 2) return 600;
  const [hoursStr, minutesStr] = parts[0].split(":");
  let hours = parseInt(hoursStr, 10);
  const minutes = parseInt(minutesStr, 10);
  const modifier = parts[1].toUpperCase();
  if (modifier === "PM" && hours < 12) hours += 12;
  if (modifier === "AM" && hours === 12) hours = 0;
  return hours * 60 + minutes;
}

export async function findSmartMatches({
  destinationId,
  flightNumber,
  arrivalTimeStr = "10:00 AM",
  passengerCount = 1,
}: {
  destinationId: string;
  flightNumber: string;
  arrivalTimeStr?: string;
  passengerCount?: number;
}): Promise<MatchRecommendation[]> {
  const destination = dbRepository.getDestinationById(destinationId);
  const flights = dbRepository.getFlights();
  const currentFlight =
    flights.find((f) => f.flightNumber.toLowerCase() === flightNumber.toLowerCase()) ||
    flights[0];

  if (!destination) {
    throw new Error("Invalid destination selected.");
  }

  const matchingParams = dbRepository.getMatchingParams();
  const allGroups = dbRepository.getRideGroups();
  const recommendations: MatchRecommendation[] = [];

  const arrivalMinutes = parseTimeToMinutes(arrivalTimeStr);

  for (const group of allGroups) {
    // Capacity check: Can this group take the passenger(s)?
    const availableSeats = group.totalSeats - group.bookedSeats;
    if (availableSeats < passengerCount) {
      continue;
    }

    const members = dbRepository.getRideMembers(group.id);
    const existingCandidates: MatchCandidate[] = members.map((m, idx) => ({
      passengerName: m.passengerName,
      flightNumber: idx === 0 ? "6E 532" : idx === 1 ? "AI 839" : "UK 871",
      airline: idx === 0 ? "IndiGo" : idx === 1 ? "Air India" : "Vistara",
      arrivalTime: idx === 0 ? "10:00 AM" : idx === 1 ? "10:15 AM" : "10:20 AM",
      destination: {
        id: `dest-${idx}`,
        name: m.destinationName,
        address: `${m.destinationName}, Hyderabad`,
        areaName: m.destinationName.split(" ")[0],
        latitude: 17.44 + idx * 0.015,
        longitude: 78.36 + idx * 0.015,
        popularLandmark: "IT Corridor Landmark",
        zoneCategory: "Cyberabad Corridor",
        estimatedSoloFareINR: 1350,
      },
      detourMinutes: 3 + idx * 2,
    }));

    // STEP 2: Geographical Distance & Route Similarity
    // Distance from RGIA to target destination
    const distFromAirport = calculateDistanceKm(
      RGIA_COORDINATES.lat,
      RGIA_COORDINATES.lng,
      destination.latitude,
      destination.longitude
    );

    // Geographic cluster affinity (Cyberabad corridor vs Secunderabad/North)
    const isSameZone =
      (destination.zoneCategory.includes("Cyberabad") &&
        group.destinationSummary.includes("Cyberabad")) ||
      (destination.zoneCategory.includes("North") &&
        group.destinationSummary.includes("Secunderabad"));

    const routeSimilarityScore = isSameZone ? 95 : 45;

    // STEP 3 & 6: Additional Travel Time / Detour
    const estimatedDetourMinutes = isSameZone ? 6 + members.length * 2 : 28;
    const detourScore = Math.max(
      10,
      100 - (estimatedDetourMinutes / matchingParams.maxDetourMinutes) * 50
    );

    // STEP 1: Arrival Time Compatibility
    const groupTimeMinutes = parseTimeToMinutes("10:15 AM");
    const timeDiffMinutes = Math.abs(arrivalMinutes - groupTimeMinutes);
    const timeCompatibilityScore = Math.max(
      20,
      100 - (timeDiffMinutes / matchingParams.timeWindowMinutes) * 60
    );

    // STEP 5: Capacity fit score
    const capacityScore = availableSeats >= passengerCount ? 100 : 20;

    // STEP 7: Weighted Match Score
    const totalScore = Math.round(
      (routeSimilarityScore * matchingParams.routeSimilarityWeight +
        timeCompatibilityScore * matchingParams.timeCompatibilityWeight +
        detourScore * matchingParams.detourToleranceWeight +
        capacityScore * matchingParams.capacityFitWeight) /
        100
    );

    // Calculate shared fare savings
    const soloFare = destination.estimatedSoloFareINR;
    const prospectivePassengerCount = members.length + passengerCount;
    const sharedFare = Math.round(group.baseFareINR / prospectivePassengerCount + 40); // 40 INR toll contribution
    const savingsPct = Math.round(((soloFare - sharedFare) / soloFare) * 100);

    const stopsSequence = [
      RGIA_COORDINATES.pickupZone,
      ...members.map((m) => m.destinationName),
      destination.name,
    ];

    // AI Explanation generation (Gemini or Fallback rule-based)
    const aiExplanation = await generateMatchExplanation({
      destinationName: destination.name,
      flightNumber: currentFlight.flightNumber,
      arrivalTime: arrivalTimeStr,
      candidateNames: existingCandidates.map((c) => c.passengerName),
      detourMinutes: estimatedDetourMinutes,
      savingsPct,
      matchScore: totalScore,
      stopsSequence,
    });

    recommendations.push({
      groupId: group.id,
      groupTitle: group.destinationSummary,
      compatibilityScore: Math.min(99, Math.max(65, totalScore)),
      routeSimilarityScore,
      timeCompatibilityScore: Math.round(timeCompatibilityScore),
      detourScore: Math.round(detourScore),
      capacityScore,
      existingPassengers: existingCandidates,
      newPassengerDestination: destination,
      estimatedDetourMinutes,
      soloFareINR: soloFare,
      sharedFareINR: sharedFare,
      savingsPercentage: savingsPct,
      vehicleType: group.vehicleId === "veh-1" ? "Toyota Innova Crysta (SUV)" : "Maruti Dzire Tour (Sedan)",
      seatsAvailable: availableSeats,
      totalSeats: group.totalSeats,
      pickupZone: group.pickupPoint,
      aiExplanation,
      stopsSequence,
    });
  }

  // Sort best match first
  recommendations.sort((a, b) => b.compatibilityScore - a.compatibilityScore);

  return recommendations;
}

async function generateMatchExplanation({
  destinationName,
  flightNumber,
  arrivalTime,
  candidateNames,
  detourMinutes,
  savingsPct,
  matchScore,
  stopsSequence,
}: {
  destinationName: string;
  flightNumber: string;
  arrivalTime: string;
  candidateNames: string[];
  detourMinutes: number;
  savingsPct: number;
  matchScore: number;
  stopsSequence: string[];
}): Promise<string> {
  const apiKey = process.env.GEMINI_API_KEY;

  if (apiKey && apiKey !== "" && !apiKey.startsWith("demo_")) {
    try {
      const ai = new GoogleGenAI({ apiKey });
      const prompt = `You are the AI Ride Matching Engine for Airpool at Rajiv Gandhi International Airport (RGIA) Hyderabad.
Explain why this shared cab group is recommended to the arriving passenger in 2 concise, friendly, reassuring sentences.
Details:
- Passenger destination: ${destinationName}
- Passenger flight: ${flightNumber} arriving at ${arrivalTime}
- Co-passengers: ${candidateNames.join(", ")}
- Detour added: ${detourMinutes} minutes
- Estimated fare savings: ${savingsPct}%
- Match score: ${matchScore}%
- Route sequence: ${stopsSequence.join(" -> ")}
Keep the tone professional, highlight the safety, seamless Outer Ring Road routing, and significant fare savings.`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
      });

      if (response.text) {
        return response.text.trim();
      }
    } catch {
      // Graceful fallback to deterministic explanation
    }
  }

  // High quality deterministic SmartMatch explanation
  return `Your destination is ${destinationName}. We matched you with ${
    candidateNames.length > 0 ? candidateNames.join(" and ") : "fellow passengers"
  } travelling along the Hyderabad Outer Ring Road corridor with an acceptable +${detourMinutes} min detour, slashing your ride fare by ${savingsPct}%.`;
}
