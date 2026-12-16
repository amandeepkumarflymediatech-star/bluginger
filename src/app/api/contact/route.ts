import { NextResponse } from "next/server";
import { saveContactEnquiry } from "@/lib/cms";
import { sendContactEmail } from "@/lib/mailer";
import { verifyTurnstileToken } from "@/lib/turnstile";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const phone = typeof body?.phone === "string" ? body.phone.trim() : "";
    const email = typeof body?.email === "string" ? body.email.trim() : "";
    const message = typeof body?.message === "string" ? body.message.trim() : "";
    const turnstileToken =
      typeof body?.turnstileToken === "string" ? body.turnstileToken : "";

    const captcha = await verifyTurnstileToken(
      turnstileToken,
      request.headers.get("x-forwarded-for")
    );
    if (!captcha.ok) {
      return NextResponse.json({ error: captcha.error }, { status: 400 });
    }

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    const mailResult = await sendContactEmail({ name, phone, email, message });
    const enquiryId = await saveContactEnquiry({
      name,
      phone,
      email,
      message,
      emailSent: mailResult.sent,
      emailError: mailResult.error,
    });

    return NextResponse.json({
      ok: true,
      enquiryId,
      emailSent: mailResult.sent,
      message:
        "Thank you for contacting Blu Ginger Indian Restaurant. Our team will reply promptly.",
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
