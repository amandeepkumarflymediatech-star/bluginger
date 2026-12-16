import { getTurnstileConfig } from "@/lib/cms";

export async function verifyTurnstileToken(
  token: string | undefined | null,
  remoteIp?: string | null
): Promise<{ ok: boolean; error?: string }> {
  const cfg = await getTurnstileConfig();
  if (!cfg.enabled || !cfg.secretKey) {
    return { ok: true };
  }

  if (!token || !token.trim()) {
    return { ok: false, error: "Please complete the CAPTCHA verification." };
  }

  try {
    const formData = new URLSearchParams();
    formData.append("secret", cfg.secretKey);
    formData.append("response", token.trim());
    if (remoteIp) formData.append("remoteip", remoteIp);

    const res = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: formData.toString(),
      }
    );
    const data = (await res.json()) as { success?: boolean };
    if (!data.success) {
      return {
        ok: false,
        error: "CAPTCHA verification failed. Please try again.",
      };
    }
    return { ok: true };
  } catch {
    return {
      ok: false,
      error: "Unable to verify CAPTCHA at this moment.",
    };
  }
}
