// notify-rsvp: emails Hudson & Paola whenever a new RSVP is saved.
//
// Called only by the Supabase Database Webhook on INSERT into public.rsvps.
// Deployed by pasting this file into Supabase → Edge Functions (see README).
// This repo copy is the source of truth: keep the deployed version in sync.
//
// Secrets (Supabase → Edge Functions → Secrets), never in this repo:
//   RESEND_API_KEY  Resend API key with sending access
//   NOTIFY_EMAIL    where the email goes
//   WEBHOOK_SECRET  long random string; the webhook sends it in the
//                   x-webhook-secret header, and anything without it is refused
//
// "Verify JWT" is OFF for this function on purpose: the publishable key is
// public, so it can't be the lock. WEBHOOK_SECRET is the lock instead.
//
// Guest text is untrusted. It is escaped before going into the email, and
// guest names are never written to the logs.

const FROM = "RSVP Notifications <onboarding@resend.dev>";

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

// For the subject line and plain-text body: no line breaks or control
// characters, and a length cap.
function plain(value: string, max: number): string {
  return value.replace(/[\u0000-\u001f\u007f]+/g, " ").trim().slice(0, max);
}

// Compares two strings in constant time so the secret can't be guessed
// one character at a time.
function safeEqual(a: string, b: string): boolean {
  const x = new TextEncoder().encode(a);
  const y = new TextEncoder().encode(b);
  if (x.length !== y.length) return false;
  let diff = 0;
  for (let i = 0; i < x.length; i++) diff |= x[i] ^ y[i];
  return diff === 0;
}

function reply(status: number, message: string): Response {
  return new Response(JSON.stringify({ message }), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

Deno.serve(async (req) => {
  const secret = Deno.env.get("WEBHOOK_SECRET") ?? "";
  const apiKey = Deno.env.get("RESEND_API_KEY") ?? "";
  const notifyEmail = Deno.env.get("NOTIFY_EMAIL") ?? "";

  if (!secret || !apiKey || !notifyEmail) {
    console.error("notify-rsvp: a required secret is missing");
    return reply(500, "Not configured");
  }

  // 1. Only the webhook knows the secret.
  if (req.method !== "POST") return reply(405, "Method not allowed");
  if (!safeEqual(req.headers.get("x-webhook-secret") ?? "", secret)) {
    return reply(401, "Unauthorized");
  }

  // 2. Only new rows in public.rsvps.
  let payload: Record<string, unknown>;
  try {
    payload = await req.json();
  } catch {
    return reply(400, "Bad request");
  }
  const record = payload.record as Record<string, unknown> | null;
  if (
    payload.type !== "INSERT" ||
    payload.schema !== "public" ||
    payload.table !== "rsvps" ||
    !record ||
    typeof record.full_name !== "string" ||
    typeof record.attending !== "boolean"
  ) {
    return reply(400, "Bad request");
  }

  // 3. Build the email from untrusted guest text.
  const name = plain(record.full_name, 100) || "(no name)";
  const attending = record.attending;
  const song = typeof record.song_request === "string"
    ? plain(record.song_request, 200)
    : "";
  const when = new Date(
    typeof record.created_at === "string" ? record.created_at : Date.now(),
  ).toLocaleString("en-US", {
    timeZone: "America/Los_Angeles",
    dateStyle: "medium",
    timeStyle: "short",
  });

  const answer = attending ? "Yes, attending 💛" : "No, can't make it";
  const subject = `New RSVP: ${plain(name, 80)} ${attending ? "is attending 💛" : "can't make it"}`;

  const html = `
<div style="font-family: Georgia, serif; color: #3b2a20; max-width: 480px;">
  <h2 style="font-weight: normal; margin: 0 0 16px;">New RSVP</h2>
  <p style="margin: 0 0 8px;"><strong>Name:</strong> ${escapeHtml(name)}</p>
  <p style="margin: 0 0 8px;"><strong>Attending:</strong> ${escapeHtml(answer)}</p>
  <p style="margin: 0 0 8px;"><strong>Song request:</strong> ${song ? escapeHtml(song) : "<em>none</em>"}</p>
  <p style="margin: 16px 0 0; color: #8a7a6d; font-size: 13px;">Received ${escapeHtml(when)} (Pacific)</p>
</div>`;

  const text = [
    "New RSVP",
    `Name: ${name}`,
    `Attending: ${answer}`,
    `Song request: ${song || "none"}`,
    `Received ${when} (Pacific)`,
  ].join("\n");

  // 4. Send through Resend.
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ from: FROM, to: [notifyEmail], subject, html, text }),
  });

  // 5. Log only the outcome, never guest details.
  if (!res.ok) {
    console.error(`notify-rsvp: Resend refused the email (HTTP ${res.status})`);
    return reply(502, "Email failed");
  }
  console.log("notify-rsvp: email sent");
  return reply(200, "Sent");
});
