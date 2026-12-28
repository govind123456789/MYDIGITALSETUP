import nodemailer, { type Transporter } from "nodemailer";

// Reuses one transporter across requests (serverless-friendly)
let transporter: Transporter | null = null;

function getTransporter() {
  if (transporter) return transporter;

  transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.GMAIL_USER, // e.g. mydigitalsetups@gmail.com
      pass: process.env.GMAIL_APP_PASSWORD, // 16-char App Password (NOT your normal Gmail password)
    },
  });

  return transporter;
}

// Escape user-supplied text before embedding it in HTML email content,
// since this data comes from an unauthenticated public form.
function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface LeadEmailData {
  name: string;
  email?: string;
  phone: string;
  message?: string;
  source?: string;
  interestedService?: string;
  businessName?: string;
  city?: string;
  preferredContact?: string;
}

export async function sendLeadNotificationEmail(lead: LeadEmailData) {
  // If env vars aren't configured yet, skip silently so the form still works
  if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) {
    console.warn("GMAIL_USER / GMAIL_APP_PASSWORD not set - skipping email notification.");
    return;
  }

  const to = process.env.LEAD_NOTIFY_TO || process.env.GMAIL_USER;

  const rows = [
    ["Name", lead.name],
    ["Phone", lead.phone],
    ["Email", lead.email || "-"],
    ["Business Name", lead.businessName || "-"],
    ["City", lead.city || "-"],
    ["Interested Service", lead.interestedService || "-"],
    ["Preferred Contact", lead.preferredContact || "-"],
    ["Source", lead.source || "-"],
    ["Message", lead.message || "-"],
  ];

  const htmlRows = rows
    .map(
      ([label, value]) =>
        `<tr><td style="padding:6px 12px;font-weight:600;color:#1C1D21;">${escapeHtml(label)}</td><td style="padding:6px 12px;color:#333;">${escapeHtml(String(value))}</td></tr>`
    )
    .join("");

  const safeReplyTo = lead.email && EMAIL_REGEX.test(lead.email) ? lead.email : undefined;

  try {
    await getTransporter().sendMail({
      from: `"My Digital Setups Website" <${process.env.GMAIL_USER}>`,
      to,
      replyTo: safeReplyTo,
      subject: `New Contact Form Lead - ${escapeHtml(lead.name).slice(0, 200)}`,
      html: `
        <div style="font-family:Arial,sans-serif;max-width:520px;margin:0 auto;">
          <h2 style="color:#0F2E4C;">New Lead from Website</h2>
          <table style="border-collapse:collapse;width:100%;">${htmlRows}</table>
        </div>
      `,
    });
  } catch (err) {
    // Never let an email failure break the lead-saving flow
    console.error("Failed to send lead notification email:", err);
  }
}
