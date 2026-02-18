import { OAuth2Client } from "google-auth-library";
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import User from "@/models/User";
import { signJwt } from "@/lib/jwt";
import { cookies } from "next/headers";

const client = new OAuth2Client(
  process.env.GOOGLE_CLIENT_ID,
  process.env.GOOGLE_CLIENT_SECRET
);

export async function POST(req: Request) {
  try {
    const { idToken } = await req.json();

    const ticket = await client.verifyIdToken({
      idToken,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();
    if (!payload) {
      return NextResponse.json({ error: "Invalid token" }, { status: 401 });
    }

    await connectDB();

    let user = await User.findOne({ email: payload.email });

    if (!user) {
      user = await User.create({
        name: payload.name,
        email: payload.email,
        image: payload.picture,
        provider: "google",
      });
    }

    const token = signJwt({
      userId: user._id.toString(),
      email: user.email,
    });

    // Set httpOnly cookie
    (await
          // Set httpOnly cookie
          cookies()).set("token", token, {
      httpOnly: true,
      secure: false, // change to true in production
      sameSite: "lax",
      path: "/",
    });

    return NextResponse.json({ success: true, user, token });

  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Auth failed" }, { status: 500 });
  }
}
