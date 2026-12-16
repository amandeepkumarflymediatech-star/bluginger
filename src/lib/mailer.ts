import nodemailer from "nodemailer";
import { SITE_INFO } from "@/data/site";

export interface MailResult {
  sent: boolean;
  error?: string;
}

function isSmtpConfigured(): boolean {
  return Boolean(
    process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS
  );
}

function createTransporter() {
  const port = Number(process.env.SMTP_PORT || "587");
  const secure =
    process.env.SMTP_SECURE === "true" || port === 465;

  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function sendContactEmail(payload: {
  name: string;
  phone: string;
  email: string;
  message: string;
}): Promise<MailResult> {
  if (!isSmtpConfigured()) {
    return {
      sent: false,
      error: "SMTP credentials are not configured in environment variables.",
    };
  }

  try {
    const transporter = createTransporter();
    const from =
      process.env.SMTP_FROM || `"${SITE_INFO.name}" <${process.env.SMTP_USER}>`;
    const to =
      process.env.CONTACT_RECIPIENT_EMAIL ||
      process.env.SMTP_USER ||
      SITE_INFO.email;

    await transporter.sendMail({
      from,
      to,
      replyTo: payload.email,
      subject: `New Contact Enquiry from ${payload.name || payload.email} — ${SITE_INFO.shortName}`,
      text: [
        `New Contact Enquiry — ${SITE_INFO.name}`,
        `Name: ${payload.name || "N/A"}`,
        `Phone: ${payload.phone || "N/A"}`,
        `Email: ${payload.email}`,
        `Message:\n${payload.message || "N/A"}`,
      ].join("\n\n"),
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #111; color: #fff; padding: 24px; border-radius: 8px; border: 1px solid #f6a704;">
          <h2 style="color: #f6a704; margin-top: 0;">New Contact Enquiry</h2>
          <p><strong>Name:</strong> ${escapeHtml(payload.name || "N/A")}</p>
          <p><strong>Phone:</strong> ${escapeHtml(payload.phone || "N/A")}</p>
          <p><strong>Email:</strong> ${escapeHtml(payload.email)}</p>
          <p><strong>Message:</strong></p>
          <div style="background: #000; padding: 14px; border-radius: 6px; white-space: pre-wrap;">${escapeHtml(payload.message || "N/A")}</div>
        </div>
      `,
    });

    // Send confirmation to guest
    await transporter.sendMail({
      from,
      to: payload.email,
      subject: `We received your message — ${SITE_INFO.name}`,
      text: `Hi ${payload.name || "there"},\n\nThank you for contacting ${SITE_INFO.name}. Our team has received your enquiry and will reply promptly.\n\nAddress: ${SITE_INFO.address}\nPhone: ${SITE_INFO.phone}`,
    });

    return { sent: true };
  } catch (err) {
    return {
      sent: false,
      error: err instanceof Error ? err.message : "Failed to send email",
    };
  }
}

export async function sendBookingEmail(payload: {
  name: string;
  phone: string;
  email: string;
  bookingDate: string;
  bookingTime: string;
  guests: number;
  seating: string;
  specialRequests: string;
}): Promise<MailResult> {
  if (!isSmtpConfigured()) {
    return {
      sent: false,
      error: "SMTP credentials are not configured in environment variables.",
    };
  }

  try {
    const transporter = createTransporter();
    const from =
      process.env.SMTP_FROM || `"${SITE_INFO.name}" <${process.env.SMTP_USER}>`;
    const to =
      process.env.BOOKING_RECIPIENT_EMAIL ||
      process.env.CONTACT_RECIPIENT_EMAIL ||
      process.env.SMTP_USER ||
      SITE_INFO.email;

    await transporter.sendMail({
      from,
      to,
      replyTo: payload.email,
      subject: `New Table Booking: ${payload.name} (${payload.guests} guests on ${payload.bookingDate} at ${payload.bookingTime})`,
      text: [
        `New Table Booking Request — ${SITE_INFO.name}`,
        `Guest Name: ${payload.name}`,
        `Phone: ${payload.phone}`,
        `Email: ${payload.email}`,
        `Date: ${payload.bookingDate}`,
        `Time: ${payload.bookingTime}`,
        `Guests: ${payload.guests}`,
        `Seating Preference: ${payload.seating}`,
        `Special Requests: ${payload.specialRequests || "None"}`,
      ].join("\n"),
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #111; color: #fff; padding: 24px; border-radius: 8px; border: 1px solid #f6a704;">
          <h2 style="color: #f6a704; margin-top: 0;">New Table Booking Request</h2>
          <table style="width: 100%; border-collapse: collapse; color: #eee;">
            <tr><td style="padding: 6px 0;"><strong>Guest Name:</strong></td><td>${escapeHtml(payload.name)}</td></tr>
            <tr><td style="padding: 6px 0;"><strong>Phone:</strong></td><td>${escapeHtml(payload.phone)}</td></tr>
            <tr><td style="padding: 6px 0;"><strong>Email:</strong></td><td>${escapeHtml(payload.email)}</td></tr>
            <tr><td style="padding: 6px 0;"><strong>Date:</strong></td><td>${escapeHtml(payload.bookingDate)}</td></tr>
            <tr><td style="padding: 6px 0;"><strong>Time:</strong></td><td>${escapeHtml(payload.bookingTime)}</td></tr>
            <tr><td style="padding: 6px 0;"><strong>Guests:</strong></td><td>${payload.guests}</td></tr>
            <tr><td style="padding: 6px 0;"><strong>Seating:</strong></td><td>${escapeHtml(payload.seating)}</td></tr>
            <tr><td style="padding: 6px 0;"><strong>Special Requests:</strong></td><td>${escapeHtml(payload.specialRequests || "None")}</td></tr>
          </table>
        </div>
      `,
    });

    // Confirmation email to the guest
    await transporter.sendMail({
      from,
      to: payload.email,
      subject: `Booking Request Received — ${SITE_INFO.name}`,
      text: `Hi ${payload.name},\n\nThank you for requesting a table at ${SITE_INFO.name}!\n\nDetails:\nDate: ${payload.bookingDate}\nTime: ${payload.bookingTime}\nGuests: ${payload.guests}\nSeating: ${payload.seating}\n\nWe will confirm your reservation shortly. For urgent enquiries, call us on ${SITE_INFO.phone}.\n\n${SITE_INFO.address}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #111; color: #fff; padding: 24px; border-radius: 8px; border: 1px solid #f6a704;">
          <h2 style="color: #f6a704; margin-top: 0;">Booking Request Received</h2>
          <p>Hi ${escapeHtml(payload.name)},</p>
          <p>Thank you for choosing <strong>${SITE_INFO.name}</strong>. We have received your table booking request:</p>
          <ul>
            <li><strong>Date:</strong> ${escapeHtml(payload.bookingDate)}</li>
            <li><strong>Time:</strong> ${escapeHtml(payload.bookingTime)}</li>
            <li><strong>Guests:</strong> ${payload.guests}</li>
            <li><strong>Seating:</strong> ${escapeHtml(payload.seating)}</li>
          </ul>
          <p>Our team will confirm your reservation shortly. For immediate assistance, please call ${SITE_INFO.phone}.</p>
          <p style="color: #bbb; font-size: 12px;">${SITE_INFO.address}</p>
        </div>
      `,
    });

    return { sent: true };
  } catch (err) {
    return {
      sent: false,
      error: err instanceof Error ? err.message : "Failed to send booking email",
    };
  }
}
