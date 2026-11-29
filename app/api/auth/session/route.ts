import { NextRequest, NextResponse } from "next/server";
import { getAdminAuth, getAdminDb } from "@/lib/firebase/admin";

export const runtime = "nodejs";
const SESSION_MAX_AGE = 5 * 24 * 60 * 60 * 1000;

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (!origin || !host || new URL(origin).host !== host) {
    return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });
  }

  try {
    const body = await request.json() as { idToken?: string };
    if (!body.idToken) return NextResponse.json({ error: "Missing Firebase ID token." }, { status: 400 });

    const auth = getAdminAuth();
    const decoded = await auth.verifyIdToken(body.idToken, true);
    const authTime = Number(decoded.auth_time || 0);
    if (!authTime || Date.now() / 1000 - authTime > 5 * 60) {
      return NextResponse.json({ error: "For security, please sign in again before creating a staff session." }, { status: 401 });
    }
    const staffSnap = await getAdminDb().collection("staff").doc(decoded.uid).get();
    const staff = staffSnap.data();
    if (!staffSnap.exists || staff?.is_active !== true ||
        !["admin", "finance", "educator", "coordinator"].includes(String(staff?.role))) {
      return NextResponse.json({ error: "This account is not enabled for the staff portal. Ask an administrator to add your staff access." }, { status: 403 });
    }

    const sessionCookie = await auth.createSessionCookie(body.idToken, { expiresIn: SESSION_MAX_AGE });
    const response = NextResponse.json({ ok: true });
    response.cookies.set("__session", sessionCookie, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: SESSION_MAX_AGE / 1000
    });
    return response;
  } catch {
    return NextResponse.json({ error: "Unable to create a secure session. Check Firebase Admin configuration." }, { status: 401 });
  }
}
