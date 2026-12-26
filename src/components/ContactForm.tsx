"use client";

import { useCallback, useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import { TurnstileWidget } from "@/components/TurnstileWidget";

export function ContactForm({
  turnstileSiteKey = "",
}: {
  turnstileSiteKey?: string;
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [resetSignal, setResetSignal] = useState(0);
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [feedback, setFeedback] = useState("");
  const handleToken = useCallback((t: string) => setTurnstileToken(t), []);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, email, message, turnstileToken }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error || "Unable to submit your enquiry.");
        setResetSignal((n) => n + 1);
        setTurnstileToken("");
        return;
      }
      setStatus("success");
      setFeedback(
        data.message || "Thank you! Our team will reply promptly."
      );
      setName("");
      setPhone("");
      setEmail("");
      setMessage("");
      setTurnstileToken("");
      setResetSignal((n) => n + 1);
    } catch {
      setStatus("error");
      setFeedback(
        "Network error while sending your message. Please call (02) 6247 2228."
      );
    }
  }

  const inputClass =
    "w-full bg-[#111417] border-0 border-l border-[#F6A704] rounded-none rounded-br-[1px] px-4 py-3 text-sm text-white placeholder:text-neutral-400 focus:outline-none focus:border-l-2 focus:border-[#ffd36b]";

  return (
    <form onSubmit={handleSubmit} className="space-y-[18px]">
      <div className="grid grid-cols-1 gap-[18px] sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="sr-only">
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Name"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="contact-phone" className="sr-only">
            Phone Number
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Phone Number"
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-email" className="sr-only">
          Email
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="contact-message" className="sr-only">
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Message"
          className={inputClass}
        />
      </div>

      {turnstileSiteKey && (
        <TurnstileWidget
          siteKey={turnstileSiteKey}
          onToken={handleToken}
          resetSignal={resetSignal}
        />
      )}

      <div>
        <button
          type="submit"
          disabled={status === "submitting"}
          className="w-full cursor-pointer bg-[#F6A704] px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-white hover:text-[#030303] disabled:opacity-60 sm:w-1/3"
        >
          {status === "submitting" ? "Sending..." : "Send"}
        </button>
      </div>

      {status === "success" && (
        <div className="flex items-center gap-2 border-l-2 border-emerald-500 bg-[#111417] px-4 py-3 text-sm text-emerald-300">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{feedback}</span>
        </div>
      )}
      {status === "error" && (
        <div className="border-l-2 border-red-500 bg-[#111417] px-4 py-3 text-sm text-red-300">
          {feedback}
        </div>
      )}
    </form>
  );
}
