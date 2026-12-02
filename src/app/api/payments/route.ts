import { NextResponse } from "next/server";
import { dbRepository } from "@/lib/db/repository";
import { PaymentMethod } from "@/lib/db/types";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { bookingId, paymentMethod = "RAZORPAY_TEST" } = body;

    if (!bookingId) {
      return NextResponse.json({ error: "bookingId is required" }, { status: 400 });
    }

    const result = dbRepository.processPayment(
      bookingId,
      paymentMethod as PaymentMethod
    );

    if (!result) {
      return NextResponse.json(
        { error: "Booking not found or already paid" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      booking: result.booking,
      transactionId: result.txnId,
      mode: "TEST_MODE",
      message: "Payment processed successfully in Test Mode.",
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
