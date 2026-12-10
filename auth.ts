import "server-only";
import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { ObjectId } from "mongodb";
import { getDb } from "@/lib/mongodb";

export type Role = "admin" | "student" | "teacher" | "secretary" | "finance" | "coordinator" | "commercial";
export type SessionUser = { id: string; name: string; email: string; role: Role };

const COOKIE_NAME = "cyber_session";
const secret = process.env.AUTH_SECRET;
if (!secret || secret.length < 32) {
  if (process.env.NODE_ENV === "production") throw new Error("AUTH_SECRET precisa ter pelo menos 32 caracteres.");
}
const key = new TextEncoder().encode(secret || "development-only-secret-change-this-before-deploying");

export async function createSession(user: SessionUser) {
  const token = await new SignJWT({ ...user })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(key);

  const store = await cookies();
  store.set(COOKIE_NAME, token, {
    httpOnly: true, secure: process.env.NODE_ENV === "production",
    sameSite: "lax", path: "/", maxAge: 60 * 60 * 24 * 7
  });
}

export async function destroySession() {
  const store = await cookies();
  store.delete(COOKIE_NAME);
}

export async function getSession(): Promise<SessionUser | null> {
  const token = (await cookies()).get(COOKIE_NAME)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, key);
    if (!payload.id || !payload.email || !payload.role || !payload.name) return null;
    return {
      id: String(payload.id), email: String(payload.email),
      name: String(payload.name), role: payload.role as Role
    };
  } catch {
    return null;
  }
}

export async function getCurrentUser() {
  const session = await getSession();
  if (!session || !ObjectId.isValid(session.id)) return null;
  const db = await getDb();
  const user = await db.collection("users").findOne(
    { _id: new ObjectId(session.id), status: "active" },
    { projection: { passwordHash: 0 } }
  );
  if (!user) return null;
  return { ...session, role: user.role as Role, name: user.name, email: user.email };
}

export async function requireRole(roles: Role[]) {
  const user = await getCurrentUser();
  if (!user || !roles.includes(user.role)) return null;
  return user;
}
