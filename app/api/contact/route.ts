import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

/* ── Type for the request body ── */
interface ContactPayload {
  name: string;
  email: string;
  subject?: string;
  message: string;
}

/* ── Validate email address ── */
function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Partial<ContactPayload>;

    /* ── Input validation ── */
    const { name, email, subject, message } = body;

    if (!name?.trim() || !email?.trim() || !message?.trim()) {
      return NextResponse.json(
        { error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    /* ── SMTP Transporter ── */
    const transporter = nodemailer.createTransport({
      host:   process.env.SMTP_HOST    || "smtp.gmail.com",
      port:   Number(process.env.SMTP_PORT || 587),
      secure: process.env.SMTP_SECURE === "true", // true for 465, false for 587
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    /* ── Email to Divyansh ── */
    await transporter.sendMail({
      from:    `"Portfolio Contact" <${process.env.SMTP_USER}>`,
      to:      process.env.CONTACT_TO || "divyanshahuja818@gmail.com",
      replyTo: email,
      subject: `[Portfolio] ${subject?.trim() || "New Contact Message"}`,
      html: `
        <div style="font-family:sans-serif;max-width:600px;margin:0 auto;color:#1e1e2e;">
          <div style="background:linear-gradient(135deg,#6366f1,#8b5cf6);padding:24px;border-radius:12px 12px 0 0;">
            <h2 style="color:#fff;margin:0;font-size:20px;">📬 New Portfolio Message</h2>
          </div>
          <div style="background:#f8f8ff;padding:28px;border:1px solid #e0e0f0;border-radius:0 0 12px 12px;">
            <table style="width:100%;border-collapse:collapse;">
              <tr>
                <td style="padding:8px 0;font-weight:600;color:#6366f1;width:90px;">From:</td>
                <td style="padding:8px 0;color:#1e1e2e;">${escapeHtml(name)} &lt;${escapeHtml(email)}&gt;</td>
              </tr>
              <tr>
                <td style="padding:8px 0;font-weight:600;color:#6366f1;">Subject:</td>
                <td style="padding:8px 0;color:#1e1e2e;">${escapeHtml(subject || "—")}</td>
              </tr>
            </table>
            <hr style="border:none;border-top:1px solid #e0e0f0;margin:16px 0;" />
            <h3 style="color:#6366f1;margin:0 0 12px;">Message:</h3>
            <p style="line-height:1.7;color:#333;white-space:pre-wrap;">${escapeHtml(message)}</p>
          </div>
          <p style="text-align:center;font-size:11px;color:#888;margin-top:16px;">
            Sent via divyanshahuja.dev portfolio contact form
          </p>
        </div>
      `,
    });

    /* ── Auto-reply to sender ── */
    await transporter.sendMail({
      from:    `"Divyansh Ahuja" <${process.env.SMTP_USER}>`,
      to:      email,
      subject: "Thanks for reaching out! 👋",
      html: `
        <div style="font-family:sans-serif;max-width:600px;margin:0 auto;color:#1e1e2e;">
          <div style="background:linear-gradient(135deg,#6366f1,#8b5cf6);padding:24px;border-radius:12px 12px 0 0;">
            <h2 style="color:#fff;margin:0;">Hey ${escapeHtml(name)}! 👋</h2>
          </div>
          <div style="background:#f8f8ff;padding:28px;border:1px solid #e0e0f0;border-radius:0 0 12px 12px;">
            <p>Thanks for reaching out through my portfolio! I've received your message and will get back to you within <strong>24-48 hours</strong>.</p>
            <p style="color:#666;">In the meantime, feel free to check out my work on 
              <a href="https://github.com/DivyanshAhuja08" style="color:#6366f1;">GitHub</a> or 
              connect with me on <a href="https://linkedin.com/in/divyanshahuja08" style="color:#6366f1;">LinkedIn</a>.
            </p>
            <hr style="border:none;border-top:1px solid #e0e0f0;margin:20px 0;" />
            <p style="font-size:12px;color:#888;">Best regards,<br/><strong style="color:#6366f1;">Divyansh Ahuja</strong><br/>Software Engineer · Chandigarh, India</p>
          </div>
        </div>
      `,
    });

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (err) {
    console.error("[Contact API Error]", err);
    return NextResponse.json(
      { error: "Failed to send email. Please try again later." },
      { status: 500 }
    );
  }
}

/* ── Simple HTML escape to prevent XSS in email body ── */
function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
