import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import bcrypt from "bcryptjs";
import { prisma } from "./prisma";
import type { UserRole } from "./constants";

export const SESSION_COOKIE = "qca_session";

const globalForQcaSecret = globalThis as unknown as { __qcaEphemeralDevSecret?: string };

function getSecretKey(): Uint8Array {
  const configured = process.env.JWT_SECRET;
  if (configured && configured.length >= 32) {
    return new TextEncoder().encode(configured);
  }
  if (process.env.NODE_ENV === "production") {
    throw new Error("CRITICAL: JWT_SECRET (>= 32 chars) must be configured in production.");
  }
  if (!globalForQcaSecret.__qcaEphemeralDevSecret) {
    const bytes = new Uint8Array(32);
    crypto.getRandomValues(bytes);
    globalForQcaSecret.__qcaEphemeralDevSecret = Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
  }
  return new TextEncoder().encode(globalForQcaSecret.__qcaEphemeralDevSecret);
}

export interface SessionPayload {
  sub: string;
  email: string;
  role: UserRole;
  fullName: string;
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10);
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export async function signSessionToken(payload: SessionPayload): Promise<string> {
  return new SignJWT({
    email: payload.email,
    role: payload.role,
    fullName: payload.fullName,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(payload.sub)
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(getSecretKey());
}

export async function verifySessionToken(token: string): Promise<SessionPayload | null> {
  try {
    const { payload } = await jwtVerify(token, getSecretKey());
    if (!payload.sub || !payload.email || !payload.role) return null;
    return {
      sub: String(payload.sub),
      email: String(payload.email),
      role: payload.role as UserRole,
      fullName: String(payload.fullName || ""),
    };
  } catch {
    return null;
  }
}

export async function setSessionCookie(token: string) {
  const store = await cookies();
  store.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7, // 7 days
  });
}

export async function clearSessionCookie() {
  const store = await cookies();
  store.set(SESSION_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
}

export async function getSession(): Promise<SessionPayload | null> {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  if (!token) return null;
  return verifySessionToken(token);
}

export async function getCurrentUser() {
  const session = await getSession();
  if (!session) return null;
  const user = await prisma.user.findUnique({
    where: { id: session.sub },
    select: {
      id: true,
      email: true,
      fullName: true,
      role: true,
      audienceType: true,
      ageGroup: true,
      country: true,
      timezone: true,
      preferredCurrency: true,
      emailVerified: true,
      isActive: true,
      guardianConsent: true,
      mentorProfile: {
        select: { id: true, slug: true, displayName: true, title: true },
      },
    },
  });
  if (!user || !user.isActive) return null;
  return user;
}

export function hasRole(role: string | undefined, allowed: UserRole[]): boolean {
  if (!role) return false;
  return allowed.includes(role as UserRole);
}
