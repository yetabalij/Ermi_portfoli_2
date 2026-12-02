import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Name is required").max(120),
  email: z.string().trim().email("Valid email is required").max(160),
  subject: z.string().trim().max(160).optional().default(""),
  message: z.string().trim().min(10, "Message must be at least 10 characters").max(4000),
  website: z.string().optional().default(""),
  startedAt: z.number().optional(),
});

function escapeHtml(input: string): string {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export async function POST(req: Request) {
  try {
    const raw = await req.json();
    const parsed = contactSchema.safeParse(raw);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid contact input" },
        { status: 400 }
      );
    }

    const { name, email, subject, message, website, startedAt } = parsed.data;

    // Honeypot & time-trap spam protection (silently succeed for bots)
    if (website && website.trim().length > 0) {
      return NextResponse.json({ success: true, message: "Received" });
    }
    if (typeof startedAt === "number" && Date.now() - startedAt < 1200) {
      return NextResponse.json(
        { error: "Please take a moment before submitting the form." },
        { status: 429 }
      );
    }

    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      return NextResponse.json(
        { error: "Mail transport is not configured on this environment." },
        { status: 503 }
      );
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeSubject = escapeHtml(subject || "Portfolio Inquiry");
    const safeMessageHtml = escapeHtml(message).replace(/\n/g, "<br>");

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: "ermiastsegu2022@gmail.com",
      replyTo: email,
      subject: `[Portfolio] ${subject ? subject : `Message from ${name}`}`,
      text: `Name: ${name}\nEmail: ${email}\nTopic: ${subject || "N/A"}\n\nMessage:\n${message}`,
      html: `
        <h3>New Portfolio Contact Message</h3>
        <p><strong>Name:</strong> ${safeName}</p>
        <p><strong>Email:</strong> ${safeEmail}</p>
        <p><strong>Topic:</strong> ${safeSubject}</p>
        <hr />
        <p>${safeMessageHtml}</p>
      `,
    });

    return NextResponse.json({
      success: true,
      message: "Email sent successfully",
    });
  } catch (error) {
    console.error("Error sending email:", error);
    return NextResponse.json(
      { error: "Failed to send email" },
      { status: 500 }
    );
  }
}
