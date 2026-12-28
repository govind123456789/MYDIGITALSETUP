import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import User from "@/models/User";

// POST /api/users -> customer signup
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, phone, password, businessName, interestedService } = body;

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof password !== "string" ||
      !name ||
      !email ||
      !password
    ) {
      return NextResponse.json({ error: "Name, email and password are required." }, { status: 400 });
    }

    await connectDB();

    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) {
      return NextResponse.json({ error: "An account with this email already exists." }, { status: 409 });
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      phone: typeof phone === "string" ? phone : undefined,
      passwordHash,
      businessName: typeof businessName === "string" ? businessName : undefined,
      interestedService: typeof interestedService === "string" ? interestedService : undefined,
      role: "customer",
    });

    return NextResponse.json(
      { message: "Account created successfully.", userId: user._id },
      { status: 201 }
    );
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}

// GET /api/users -> admin only: list all users
export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session || (session.user as any)?.role !== "admin") {
      return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
    }

    await connectDB();
    const users = await User.find({ role: "customer" }).sort({ createdAt: -1 }).lean();
    return NextResponse.json(users);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to fetch users." }, { status: 500 });
  }
}
