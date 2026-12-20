/**
 * Transactional Email Adapter (Console local dev / Resend production).
 * Set EMAIL_PROVIDER="resend" and RESEND_API_KEY to send real emails.
 */
export interface EmailMessage {
  to: string;
  subject: string;
  html: string;
  text: string;
}

export async function sendEmail(msg: EmailMessage): Promise<{ delivered: boolean; provider: string }> {
  const provider = (process.env.EMAIL_PROVIDER || "console").toLowerCase();
  const from =
    process.env.EMAIL_FROM || "Quantum Cyber Academy <no-reply@quantumcyberacademy.example>";

  if (provider === "resend" && process.env.RESEND_API_KEY) {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: msg.to,
        subject: msg.subject,
        html: msg.html,
        text: msg.text,
      }),
    });
    return { delivered: res.ok, provider: "resend" };
  }

  console.log(`[EMAIL CONSOLE] To: ${msg.to} | Subject: ${msg.subject}\n${msg.text}`);
  return { delivered: true, provider: "console" };
}
