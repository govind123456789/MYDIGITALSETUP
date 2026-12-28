import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import Lead from "@/models/Lead";
import { sendLeadNotificationEmail } from "@/lib/mailer";

// POST /api/leads -> public: contact form / calculator / whatsapp click submits here
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      name,
      email,
      phone,
      message,
      source,
      interestedService,
      businessName,
      city,
      preferredContact,
    } = body;

    if (
      typeof name !== "string" ||
      typeof phone !== "string" ||
      !name.trim() ||
      !phone.trim()
    ) {
      return NextResponse.json({ error: "Name and phone are required." }, { status: 400 });
    }

    // Basic sanity limits to prevent abuse via oversized/garbage payloads
    const asStringOrUndefined = (v: unknown, maxLen: number) =>
      typeof v === "string" && v.length <= maxLen ? v : undefined;

    if (name.length > 200 || phone.length > 30) {
      return NextResponse.json({ error: "Invalid input." }, { status: 400 });
    }

    await connectDB();
    const lead = await Lead.create({
      name: name.trim(),
      email: asStringOrUndefined(email, 200),
      phone: phone.trim(),
      message: asStringOrUndefined(message, 5000),
      source: asStringOrUndefined(source, 50) || "contact-form",
      interestedService: asStringOrUndefined(interestedService, 100),
      businessName: asStringOrUndefined(businessName, 200),
      city: asStringOrUndefined(city, 100),
      preferredContact: asStringOrUndefined(preferredContact, 50),
    });

    // Send an email notification to mydigitalsetups@gmail.com (won't block/fail the request if email fails)
    await sendLeadNotificationEmail({
      name: lead.name,
      email: lead.email,
      phone: lead.phone,
      message: lead.message,
      source: lead.source,
      interestedService: lead.interestedService,
      businessName: lead.businessName,
      city: lead.city,
      preferredContact: lead.preferredContact,
    });

    return NextResponse.json({ message: "Thanks! We'll get back to you soon.", leadId: lead._id }, { status: 201 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}

// GET /api/leads -> admin only: list all leads
export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session || (session.user as any)?.role !== "admin") {
      return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
    }

    await connectDB();
    const leads = await Lead.find().sort({ createdAt: -1 }).lean();
    return NextResponse.json(leads);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to fetch leads." }, { status: 500 });
  }
}
