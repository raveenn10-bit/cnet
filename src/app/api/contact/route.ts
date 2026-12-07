import { getEmailForDivisionName } from "@/config/businesses";
import { NextResponse } from "next/server";
import { z } from "zod";
import { Resend } from "resend";

const ContactSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name.").max(120),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z.string().trim().min(6, "Please enter a valid phone number.").max(32),
  division: z.enum([
    "C.NET Holdings",
    "Charleston British Campus",
    "Future Mind Life Centre",
    "Travel Lanka Tours",
    "C.NET Engineering & Construction Homes",
  ]),
  subject: z.string().trim().min(3, "Please enter a subject.").max(180),
  message: z.string().trim().min(10, "Please provide at least 10 characters in your message.").max(4000),
  website: z.string().max(0).optional(), // Honeypot spam trap
});

const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

export async function POST(req: Request) {
  try {
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    const now = Date.now();
    const record = rateLimitMap.get(ip);
    if (record && record.resetAt > now && record.count >= 5) {
      return NextResponse.json(
        { error: "Too many enquiries submitted recently. Please wait a few minutes." },
        { status: 429 }
      );
    }
    rateLimitMap.set(ip, {
      count: record && record.resetAt > now ? record.count + 1 : 1,
      resetAt: record && record.resetAt > now ? record.resetAt : now + 10 * 60 * 1000,
    });

    const body = await req.json();
    const parsed = ContactSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid enquiry input." },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    const fromEmail = process.env.CONTACT_FROM_EMAIL;
    const toEmail = process.env.CONTACT_TO_EMAIL || "chaanwickramasinghe@gmail.com";

    // Never simulate successful email delivery without real provider credentials
    if (!apiKey || !fromEmail) {
      return NextResponse.json(
        {
          code: "EMAIL_NOT_CONFIGURED",
          error:
            "Your enquiry passed validation, but automated email delivery is not yet configured on this server. Please use the direct email or WhatsApp buttons below.",
        },
        { status: 503 }
      );
    }

    const resend = new Resend(apiKey);
    const { fullName, email, phone, division, subject, message } = parsed.data;

    await resend.emails.send({
      from: fromEmail,
      to: Array.from(new Set([toEmail, getEmailForDivisionName(division)])),
      replyTo: email,
      subject: `[${division}] ${subject}`,
      text: `New Website Enquiry — C.NET HOLDINGS (PVT) LTD.

Division: ${division}
Name: ${fullName}
Email: ${email}
Phone: ${phone}
Subject: ${subject}

Message:
${message}`,
    });

    return NextResponse.json({
      message: "Thank you. Your enquiry has been delivered to C.NET Holdings.",
    });
  } catch {
    return NextResponse.json(
      { error: "An unexpected error occurred while processing your enquiry." },
      { status: 500 }
    );
  }
}
