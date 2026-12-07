import nodemailer from "nodemailer";
import { validateContact } from "@/lib/contact";
import { site } from "@/content/site";

/**
 * Receives enquiries from the contact form and emails them to the AccelMinds inbox.
 *
 * Required environment variables (see .env.example):
 *   SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS  (for Gmail: smtp.gmail.com, 465, the Gmail address, an App Password)
 *   CONTACT_TO  (optional, defaults to the public contact email)
 */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, message: "Invalid request." }, { status: 400 });
  }

  const result = validateContact(body);
  if (!result.ok) {
    return Response.json({ ok: false, errors: result.errors }, { status: 422 });
  }
  const data = result.data;

  // Honeypot: bots fill hidden fields. Pretend success, send nothing.
  if (data.website) return Response.json({ ok: true });

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_TO } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    console.error("Contact form: SMTP is not configured.");
    return Response.json(
      { ok: false, message: `Our form is temporarily unavailable. Please email us at ${site.email}.` },
      { status: 503 },
    );
  }

  const port = Number(SMTP_PORT ?? 465);
  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  const rows: [string, string][] = [
    ["Name", data.name],
    ["Email", data.email],
    ["Phone", data.phone],
    ["Organisation", data.organization || "—"],
    ["I am a", data.type],
    ["Interested in", data.interest || "—"],
  ];
  const escape = (s: string) =>
    s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

  try {
    await transporter.sendMail({
      from: `"AccelMinds Website" <${SMTP_USER}>`,
      to: CONTACT_TO || site.email,
      replyTo: `"${data.name.replace(/"/g, "")}" <${data.email}>`,
      subject: `New enquiry: ${data.type} – ${data.organization || data.name}`,
      text: `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nMessage:\n${data.message || "—"}`,
      html: `<h2>New website enquiry</h2><table cellpadding="6">${rows
        .map(([k, v]) => `<tr><td><strong>${k}</strong></td><td>${escape(v)}</td></tr>`)
        .join("")}</table><p><strong>Message</strong></p><p style="white-space:pre-wrap">${escape(
        data.message || "—",
      )}</p>`,
    });
  } catch (error) {
    console.error("Contact form: failed to send email", error);
    return Response.json(
      { ok: false, message: `We couldn't send your message. Please email us at ${site.email}.` },
      { status: 502 },
    );
  }

  return Response.json({ ok: true });
}
