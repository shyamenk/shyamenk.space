"use server";

import { isSource, signupNotification, type SubscribeState } from "@/lib/subscribe";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// Humans take longer than this to type an email; most bots don't.
const MIN_FILL_MS = 1500;
const DONE = "You're on the list. I'll email you when it's ready.";

export async function subscribe(_prev: SubscribeState, formData: FormData): Promise<SubscribeState> {
  const email = String(formData.get("email") ?? "").trim();
  const source = String(formData.get("source") ?? "");
  const honeypot = String(formData.get("website") ?? "");
  const startedAt = Number(formData.get("startedAt") ?? 0);

  // Pretend success to bots so they don't retry with a different payload.
  if (honeypot || !startedAt || Date.now() - startedAt < MIN_FILL_MS) return { status: "success", message: DONE };

  if (!EMAIL.test(email) || email.length > 200) {
    return { status: "error", message: "Please enter a valid email address.", email };
  }
  if (!isSource(source)) return { status: "error", message: "Something went wrong. Please try again.", email };

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("Subscribe: RESEND_API_KEY is not set");
    return { status: "error", message: "Signups aren't connected yet. Please email me directly instead.", email };
  }
  const headers = { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" };

  // Optional: keep a mailing list in Resend once an audience exists (milestone M04).
  const audienceId = process.env.RESEND_AUDIENCE_ID;
  if (audienceId) {
    const res = await fetch(`https://api.resend.com/audiences/${encodeURIComponent(audienceId)}/contacts`, {
      method: "POST",
      headers,
      body: JSON.stringify({ email, unsubscribed: false }),
    });
    // Not fatal: the notification below still records the signup.
    if (!res.ok) console.error("Subscribe: Resend audience returned", res.status);
  }

  // Always tell the owner, so no signup is lost even without an audience.
  const notify = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers,
    body: JSON.stringify({
      from: process.env.CONTACT_FROM ?? "shyamenk.space <onboarding@resend.dev>",
      to: [process.env.CONTACT_TO ?? "shyamenk@gmail.com"],
      reply_to: email,
      ...signupNotification(email, source),
    }),
  });

  if (!notify.ok && !audienceId) {
    console.error("Subscribe: Resend returned", notify.status);
    return { status: "error", message: "Something went wrong. Please try again in a minute.", email };
  }
  return { status: "success", message: DONE };
}
