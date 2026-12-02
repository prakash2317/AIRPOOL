import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

function buildFallbackReply(message: string): string {
  const lower = message.toLowerCase();

  if (lower.includes("pickup") || lower.includes("where") || lower.includes("meet")) {
    return "Your pickup is at the dedicated Shared Cab Zone outside Terminal 1 Arrivals near Pillar 14. I can help you confirm the exact driver, boarding time, and the nearest pickup landmark.";
  }

  if (lower.includes("fare") || lower.includes("price") || lower.includes("cost") || lower.includes("pay")) {
    return "Your fare is split based on the total cab cost and your route share. You’ll see the final amount before payment, including any platform fee or extra detour charge, so there are no surprises.";
  }

  if (lower.includes("booking") || lower.includes("ride") || lower.includes("status")) {
    return "Check your booking under My Bookings. If a flight is delayed, the app can automatically adjust your match and pickup timing so your trip remains smooth.";
  }

  if (lower.includes("destination") || lower.includes("change") || lower.includes("route")) {
    return "The best destination choices for low detour are Gachibowli, Kondapur, Madhapur, and Hitech City. I recommend staying in the same corridor as your group to keep the ride faster and cheaper.";
  }

  if (lower.includes("match") || lower.includes("group") || lower.includes("smartmatch") || lower.includes("passenger")) {
    return "SmartMatch groups travellers by flight timing, destination cluster, vehicle capacity, and route overlap. That helps reduce detour time and keep the shared fare low while still keeping the trip comfortable.";
  }

  if (lower.includes("hello") || lower.includes("hi") || lower.includes("help")) {
    return "I can help with flight registration, route recommendations, SmartMatch grouping, pickup instructions, fare clarity, and booking status. What would you like help with today?";
  }

  return "Here’s the smoothest next step: review your booking, confirm your destination cluster, and keep your pickup at the Shared Cab Zone near Pillar 14. If you want, I can help you decide the best route or explain your fare before you pay.";
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const message = typeof body?.message === "string" ? body.message.trim() : "";

    if (!message) {
      return NextResponse.json({
        answer: "I can help with your airport ride, pickup, SmartMatch suggestions, or fare questions. Ask me anything about your trip.",
      });
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (apiKey && apiKey !== "" && !apiKey.startsWith("demo_")) {
      try {
        const ai = new GoogleGenAI({ apiKey });
        const response = await ai.models.generateContent({
          model: "gemini-2.5-flash",
          contents: `You are Airpool AI support for Rajiv Gandhi International Airport, Hyderabad. Help passengers with booking questions, shared cab pickup, SmartMatch grouping, destination selection, and fare clarity. Keep answers concise, friendly, and practical. Use these facts when relevant: airport is Rajiv Gandhi International Airport (HYD), pickup is at the Shared Cab Zone outside Terminal 1 Arrivals near Pillar 14, popular destinations are Gachibowli, Kondapur, Madhapur, Hitech City, Financial District, Secunderabad, and Begumpet. User question: ${message}`,
        });

        const answer = typeof response?.text === "string" ? response.text.trim() : "";
        if (answer) {
          return NextResponse.json({ answer });
        }
      } catch {
        // fallback to deterministic route below
      }
    }

    return NextResponse.json({ answer: buildFallbackReply(message) });
  } catch (error: any) {
    return NextResponse.json(
      { answer: "I’m here to help with your Airpool ride. Please check your booking, pickup zone, or fare details in the app and I can guide you next." },
      { status: 200 }
    );
  }
}
