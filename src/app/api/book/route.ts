import { NextResponse } from "next/server";
import { saveTableBooking } from "@/lib/cms";
import { sendBookingEmail } from "@/lib/mailer";
import { verifyTurnstileToken } from "@/lib/turnstile";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const turnstileToken =
      typeof body?.turnstileToken === "string" ? body.turnstileToken : "";
    const captcha = await verifyTurnstileToken(
      turnstileToken,
      request.headers.get("x-forwarded-for")
    );
    if (!captcha.ok) {
      return NextResponse.json({ error: captcha.error }, { status: 400 });
    }
    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const phone = typeof body?.phone === "string" ? body.phone.trim() : "";
    const email = typeof body?.email === "string" ? body.email.trim() : "";
    const bookingDate =
      typeof body?.bookingDate === "string" ? body.bookingDate.trim() : "";
    const bookingTime =
      typeof body?.bookingTime === "string" ? body.bookingTime.trim() : "";
    const guests = Number(body?.guests || 2);
    const seating =
      typeof body?.seating === "string" ? body.seating.trim() : "Indoor";
    const specialRequests =
      typeof body?.specialRequests === "string"
        ? body.specialRequests.trim()
        : "";

    if (!name) {
      return NextResponse.json(
        { error: "Please enter your name." },
        { status: 400 }
      );
    }
    if (!phone) {
      return NextResponse.json(
        { error: "Please enter your phone number." },
        { status: 400 }
      );
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }
    if (!bookingDate || !bookingTime) {
      return NextResponse.json(
        { error: "Please select a booking date and time." },
        { status: 400 }
      );
    }

    const parsedDate = new Date(`${bookingDate}T00:00:00`);
    if (Number.isNaN(parsedDate.getTime())) {
      return NextResponse.json(
        { error: "Please enter a valid booking date." },
        { status: 400 }
      );
    }
    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);
    if (parsedDate < todayStart) {
      return NextResponse.json(
        { error: "Booking date cannot be in the past." },
        { status: 400 }
      );
    }

    const dayOfWeek = parsedDate.getDay();
    const monThuClosed = new Set([
      "3:00 PM",
      "3:30 PM",
      "4:00 PM",
      "4:30 PM",
      "10:00 PM",
    ]);
    if (
      (dayOfWeek >= 1 && dayOfWeek <= 4 && monThuClosed.has(bookingTime)) ||
      (dayOfWeek === 0 && bookingTime === "10:00 PM")
    ) {
      return NextResponse.json(
        { error: "Selected time falls outside trading hours for that day." },
        { status: 400 }
      );
    }
    if (!Number.isFinite(guests) || guests < 1 || guests > 50) {
      return NextResponse.json(
        { error: "Number of guests must be between 1 and 50." },
        { status: 400 }
      );
    }

    const mailResult = await sendBookingEmail({
      name,
      phone,
      email,
      bookingDate,
      bookingTime,
      guests,
      seating,
      specialRequests,
    });

    const bookingId = await saveTableBooking({
      name,
      phone,
      email,
      bookingDate,
      bookingTime,
      guests,
      seating,
      specialRequests,
      emailSent: mailResult.sent,
      emailError: mailResult.error,
    });

    return NextResponse.json({
      ok: true,
      bookingId,
      emailSent: mailResult.sent,
      message:
        "Thank you! Your table booking request has been received and an acknowledgement email has been sent.",
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid booking request payload." },
      { status: 400 }
    );
  }
}
