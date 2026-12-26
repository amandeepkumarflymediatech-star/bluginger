"use client";

import { useCallback, useState, type FormEvent } from "react";
import { CalendarCheck, CheckCircle2 } from "lucide-react";
import { TurnstileWidget } from "@/components/TurnstileWidget";

const MON_THU_SLOTS = [
  "12:00 PM",
  "12:30 PM",
  "1:00 PM",
  "1:30 PM",
  "2:00 PM",
  "2:30 PM",
  "5:00 PM",
  "5:30 PM",
  "6:00 PM",
  "6:30 PM",
  "7:00 PM",
  "7:30 PM",
  "8:00 PM",
  "8:30 PM",
  "9:00 PM",
  "9:30 PM",
];

const WEEKEND_CONTINUOUS_SLOTS = [
  "12:00 PM",
  "12:30 PM",
  "1:00 PM",
  "1:30 PM",
  "2:00 PM",
  "2:30 PM",
  "3:00 PM",
  "3:30 PM",
  "4:00 PM",
  "4:30 PM",
  "5:00 PM",
  "5:30 PM",
  "6:00 PM",
  "6:30 PM",
  "7:00 PM",
  "7:30 PM",
  "8:00 PM",
  "8:30 PM",
  "9:00 PM",
  "9:30 PM",
  "10:00 PM",
];

function getTodayLocalIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function getTimeSlotsForDate(dateStr: string): string[] {
  if (!dateStr) return MON_THU_SLOTS;
  const parsed = new Date(`${dateStr}T00:00:00`);
  const day = parsed.getDay(); // 0 = Sun, 5 = Fri, 6 = Sat
  if (day === 5 || day === 6) return WEEKEND_CONTINUOUS_SLOTS;
  if (day === 0) return WEEKEND_CONTINUOUS_SLOTS.filter((t) => t !== "10:00 PM");
  return MON_THU_SLOTS;
}

export function BookingForm({
  turnstileSiteKey = "",
}: {
  turnstileSiteKey?: string;
}) {
  const minDate = getTodayLocalIso();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [bookingDate, setBookingDate] = useState(minDate);
  const [bookingTime, setBookingTime] = useState("7:00 PM");
  const [guests, setGuests] = useState(2);
  const [seating, setSeating] = useState("Indoor");
  const [specialRequests, setSpecialRequests] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [resetSignal, setResetSignal] = useState(0);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const handleToken = useCallback((t: string) => setTurnstileToken(t), []);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          email,
          bookingDate,
          bookingTime,
          guests,
          seating,
          specialRequests,
          turnstileToken,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error || "Unable to submit your booking request.");
        setResetSignal((n) => n + 1);
        setTurnstileToken("");
        return;
      }
      setStatus("success");
      setFeedback(
        data.message ||
          "Thank you! Your table booking request has been submitted."
      );
      setName("");
      setPhone("");
      setEmail("");
      setBookingDate(minDate);
      setSpecialRequests("");
      setTurnstileToken("");
      setResetSignal((n) => n + 1);
    } catch {
      setStatus("error");
      setFeedback(
        "Network error while submitting your booking. Please call (02) 6247 2228."
      );
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="book-name"
            className="mb-1.5 block text-xs font-medium text-neutral-300"
          >
            Full Name <span className="text-[#F6A704]">*</span>
          </label>
          <input
            id="book-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your Name"
            className="w-full rounded-lg border border-white/15 bg-black px-4 py-3 text-sm text-white placeholder:text-neutral-500 focus:border-[#F6A704] focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="book-phone"
            className="mb-1.5 block text-xs font-medium text-neutral-300"
          >
            Phone Number <span className="text-[#F6A704]">*</span>
          </label>
          <input
            id="book-phone"
            name="tel"
            type="tel"
            required
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="(02) 6247 2228"
            className="w-full rounded-lg border border-white/15 bg-black px-4 py-3 text-sm text-white placeholder:text-neutral-500 focus:border-[#F6A704] focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="book-email"
          className="mb-1.5 block text-xs font-medium text-neutral-300"
        >
          Email <span className="text-[#F6A704]">*</span>
        </label>
        <input
          id="book-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="w-full rounded-lg border border-white/15 bg-black px-4 py-3 text-sm text-white placeholder:text-neutral-500 focus:border-[#F6A704] focus:outline-none"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label
            htmlFor="book-date"
            className="mb-1.5 block text-xs font-medium text-neutral-300"
          >
            Date <span className="text-[#F6A704]">*</span>
          </label>
          <input
            id="book-date"
            name="bookingDate"
            type="date"
            required
            min={minDate}
            value={bookingDate}
            onChange={(e) => {
              const nextDate = e.target.value;
              setBookingDate(nextDate);
              const allowed = getTimeSlotsForDate(nextDate);
              if (!allowed.includes(bookingTime)) {
                setBookingTime(allowed.includes("7:00 PM") ? "7:00 PM" : allowed[0]);
              }
            }}
            className="w-full rounded-lg border border-white/15 bg-black px-4 py-3 text-sm text-white focus:border-[#F6A704] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="book-time"
            className="mb-1.5 block text-xs font-medium text-neutral-300"
          >
            Time <span className="text-[#F6A704]">*</span>
          </label>
          <select
            id="book-time"
            name="bookingTime"
            value={bookingTime}
            onChange={(e) => setBookingTime(e.target.value)}
            className="w-full rounded-lg border border-white/15 bg-black px-4 py-3 text-sm text-white focus:border-[#F6A704] focus:outline-none"
          >
            {getTimeSlotsForDate(bookingDate).map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="book-guests"
            className="mb-1.5 block text-xs font-medium text-neutral-300"
          >
            Guests <span className="text-[#F6A704]">*</span>
          </label>
          <input
            id="book-guests"
            type="number"
            min={1}
            max={50}
            required
            value={guests}
            onChange={(e) => setGuests(Number(e.target.value))}
            className="w-full rounded-lg border border-white/15 bg-black px-4 py-3 text-sm text-white focus:border-[#F6A704] focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="book-seating"
          className="mb-1.5 block text-xs font-medium text-neutral-300"
        >
          Seating Preference
        </label>
        <select
          id="book-seating"
          value={seating}
          onChange={(e) => setSeating(e.target.value)}
          className="w-full rounded-lg border border-white/15 bg-black px-4 py-3 text-sm text-white focus:border-[#F6A704] focus:outline-none"
        >
          <option value="Indoor">Indoor Dining Hall</option>
          <option value="Patio">Outdoor / Patio</option>
          <option value="Any">No Preference</option>
        </select>
      </div>

      <div>
        <label
          htmlFor="book-notes"
          className="mb-1.5 block text-xs font-medium text-neutral-300"
        >
          Dietary Requirements / Special Requests
        </label>
        <textarea
          id="book-notes"
          rows={3}
          value={specialRequests}
          onChange={(e) => setSpecialRequests(e.target.value)}
          placeholder="Allergies, celebration, banquet request, high chair..."
          className="w-full rounded-lg border border-white/15 bg-black px-4 py-3 text-sm text-white placeholder:text-neutral-500 focus:border-[#F6A704] focus:outline-none"
        />
      </div>

      {turnstileSiteKey && (
        <TurnstileWidget
          siteKey={turnstileSiteKey}
          onToken={handleToken}
          resetSignal={resetSignal}
        />
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#F6A704] px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-black transition hover:bg-[#ffd36b] disabled:opacity-60"
      >
        <CalendarCheck className="h-4 w-4" />
        {status === "submitting" ? "Sending Booking Request..." : "Request Table Booking"}
      </button>

      {status === "success" && (
        <div className="flex items-center gap-2 rounded-lg border border-emerald-500/40 bg-emerald-950/40 px-4 py-3 text-sm text-emerald-300">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{feedback}</span>
        </div>
      )}
      {status === "error" && (
        <div className="rounded-lg border border-red-500/40 bg-red-950/40 px-4 py-3 text-sm text-red-300">
          {feedback}
        </div>
      )}
    </form>
  );
}
