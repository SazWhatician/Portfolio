import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

function sanitizeHeader(value) {
  return String(value || "").replace(/[\r\n"]+/g, " ").trim();
}

function escapeHtml(value) {
  return String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(req) {
  try {
    const formData = await req.formData();
    const name = (formData.get("name") || "").toString().trim() || "Anonymous";
    const email = (formData.get("email") || "").toString().trim();
    const discipline = (formData.get("discipline") || "General Collaboration").toString().trim();
    const message = (formData.get("message") || "").toString().trim();
    const rawFiles = formData.getAll("files");

    if (!email || !message) {
      return NextResponse.json(
        { error: "Return email address and message are required." },
        { status: 400 }
      );
    }

    const attachments = [];
    const fileMeta = [];

    for (const item of rawFiles) {
      if (item && typeof item === "object" && item.name && item.size > 0) {
        const bytes = await item.arrayBuffer();
        const buffer = Buffer.from(bytes);
        attachments.push({
          filename: item.name,
          content: buffer,
          contentType: item.type || "application/octet-stream",
        });
        fileMeta.push({
          name: item.name,
          size: item.size,
          type: item.type,
        });
      }
    }

    const payload = {
      id: `msg_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      timestamp: new Date().toISOString(),
      name,
      email,
      discipline,
      message,
      files: fileMeta,
    };

    // 1. Record into local data/inbox.json when filesystem is writable
    let savedToInbox = false;
    try {
      const inboxDir = path.join(process.cwd(), "data");
      const inboxFile = path.join(inboxDir, "inbox.json");
      if (!fs.existsSync(inboxDir)) {
        fs.mkdirSync(inboxDir, { recursive: true });
      }
      let existing = [];
      if (fs.existsSync(inboxFile)) {
        try {
          const content = fs.readFileSync(inboxFile, "utf-8");
          existing = JSON.parse(content);
        } catch {
          existing = [];
        }
      }
      existing.unshift(payload);
      fs.writeFileSync(inboxFile, JSON.stringify(existing, null, 2), "utf-8");
      savedToInbox = true;
    } catch (saveErr) {
      console.warn("Could not save to data/inbox.json:", saveErr);
    }

    // 2. Dispatch to Gmail if GMAIL_APP_PASSWORD is configured
    const gmailPass = (process.env.GMAIL_APP_PASSWORD || "").trim();
    const gmailUser = (process.env.GMAIL_USER || "saswatmohanty029@gmail.com").trim();

    if (!gmailPass) {
      console.error("Contact API: GMAIL_APP_PASSWORD is not configured.");
      return NextResponse.json(
        {
          error: "Email service is not configured on the server (missing GMAIL_APP_PASSWORD).",
          delivered: false,
          savedToInbox,
        },
        { status: 503 }
      );
    }

    const safeName = sanitizeHeader(name) || "Portfolio Visitor";
    const safeDiscipline = sanitizeHeader(discipline) || "General Collaboration";
    const safeReplyTo = sanitizeHeader(email);

    try {
      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
          user: gmailUser,
          pass: gmailPass,
        },
      });

      await transporter.sendMail({
        from: `"${safeName}" <${gmailUser}>`,
        to: gmailUser,
        replyTo: safeReplyTo || undefined,
        subject: `[Portfolio Signal] ${safeDiscipline} — from ${safeName}`,
        html: `
          <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #e5e5e5; border-radius: 12px; background: #faf9f6; color: #171717;">
            <h2 style="margin-top: 0; font-size: 20px; border-bottom: 1px solid #e5e5e5; padding-bottom: 12px; color: #171717;">
              New Portfolio Message
            </h2>
            <table style="width: 100%; border-collapse: collapse; margin-bottom: 16px;">
              <tr>
                <td style="padding: 6px 0; color: #737373; font-size: 13px; width: 110px;">Sender:</td>
                <td style="padding: 6px 0; font-size: 14px; font-weight: 600;">${escapeHtml(name)}</td>
              </tr>
              <tr>
                <td style="padding: 6px 0; color: #737373; font-size: 13px;">Email:</td>
                <td style="padding: 6px 0; font-size: 14px;">
                  <a href="mailto:${escapeHtml(email)}" style="color: #a6864a; text-decoration: none;">${escapeHtml(email)}</a>
                </td>
              </tr>
              <tr>
                <td style="padding: 6px 0; color: #737373; font-size: 13px;">Discipline:</td>
                <td style="padding: 6px 0; font-size: 14px;">${escapeHtml(discipline)}</td>
              </tr>
              <tr>
                <td style="padding: 6px 0; color: #737373; font-size: 13px;">Attachments:</td>
                <td style="padding: 6px 0; font-size: 14px;">${attachments.length} file(s) attached</td>
              </tr>
            </table>
            <div style="background: #ffffff; border: 1px solid #e5e5e5; border-radius: 8px; padding: 16px;">
              <p style="color: #737373; font-size: 11px; text-transform: uppercase; margin-top: 0; letter-spacing: 0.1em;">
                Message:
              </p>
              <p style="font-size: 14px; line-height: 1.6; white-space: pre-wrap; margin-bottom: 0;">${escapeHtml(message)}</p>
            </div>
            <p style="color: #a3a3a3; font-size: 11px; margin-top: 24px; text-align: center;">
              Delivered directly to ${escapeHtml(gmailUser)} · ${new Date().toUTCString()}
            </p>
          </div>
        `,
        attachments,
      });

      return NextResponse.json({
        success: true,
        delivered: true,
        savedToInbox,
        filesCount: attachments.length,
      });
    } catch (mailErr) {
      console.error("Nodemailer error:", mailErr);
      return NextResponse.json(
        {
          error: "Failed to deliver email via SMTP. Please try again or use Mail App.",
          delivered: false,
          savedToInbox,
        },
        { status: 502 }
      );
    }
  } catch (error) {
    console.error("Contact API Handler error:", error);
    return NextResponse.json(
      { error: "Failed to dispatch message transmission." },
      { status: 500 }
    );
  }
}
