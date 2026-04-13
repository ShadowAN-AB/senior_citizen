import crypto from "crypto"
import type { NextRequest } from "next/server"
import { cookies } from "next/headers"
import { connectToDatabase } from "@/lib/mongodb"
import { AuthSession } from "@/lib/models/auth-session"

export const SESSION_COOKIE_NAME = "family_connect_session"
const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7

export function hashToken(token: string) {
  return crypto.createHash("sha256").update(token).digest("hex")
}

export function generateSessionToken() {
  return crypto.randomBytes(32).toString("hex")
}

export function getSessionExpiryDate() {
  return new Date(Date.now() + SESSION_TTL_MS)
}

export function getSessionCookieOptions(expires: Date) {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    expires,
  }
}

export async function getAuthenticatedUserIdFromSessionToken(token?: string | null) {
  await connectToDatabase()

  if (!token) {
    return null
  }

  const tokenHash = hashToken(token)
  const session = await AuthSession.findOne({ tokenHash }).lean<{ userId: string; expiresAt: Date }>()

  if (!session) {
    return null
  }

  if (new Date(session.expiresAt).getTime() < Date.now()) {
    await AuthSession.deleteOne({ tokenHash })
    return null
  }

  return session.userId.toString()
}

export async function getAuthenticatedUserIdFromRequest(request: NextRequest) {
  const token = request.cookies.get(SESSION_COOKIE_NAME)?.value
  return getAuthenticatedUserIdFromSessionToken(token)
}

export async function clearSessionByToken(token?: string | null) {
  if (!token) {
    return
  }

  await connectToDatabase()
  await AuthSession.deleteOne({ tokenHash: hashToken(token) })
}

export async function clearSessionCookie() {
  const cookieStore = await cookies()
  cookieStore.set(SESSION_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    expires: new Date(0),
  })
}
