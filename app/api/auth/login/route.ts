import bcrypt from "bcryptjs"
import { NextResponse } from "next/server"
import { connectToDatabase } from "@/lib/mongodb"
import { AppUser } from "@/lib/models/app-user"
import { AuthSession } from "@/lib/models/auth-session"
import {
  SESSION_COOKIE_NAME,
  generateSessionToken,
  getSessionCookieOptions,
  getSessionExpiryDate,
  hashToken,
} from "@/lib/auth/session"

export async function POST(request: Request) {
  try {
    const { username, password } = (await request.json()) as { username?: string; password?: string }

    const normalizedUsername = username?.trim().toLowerCase()
    const normalizedPassword = password?.trim()

    if (!normalizedUsername || !normalizedPassword) {
      return NextResponse.json({ error: "Username and password are required." }, { status: 400 })
    }

    await connectToDatabase()

    const user = await AppUser.findOne({ username: normalizedUsername })

    if (!user) {
      return NextResponse.json({ error: "Invalid username or password." }, { status: 401 })
    }

    const isValid = await bcrypt.compare(normalizedPassword, user.passwordHash)
    if (!isValid) {
      return NextResponse.json({ error: "Invalid username or password." }, { status: 401 })
    }

    await AuthSession.deleteMany({ userId: user._id })

    const sessionToken = generateSessionToken()
    const expiresAt = getSessionExpiryDate()

    await AuthSession.create({
      userId: user._id,
      tokenHash: hashToken(sessionToken),
      expiresAt,
    })

    const response = NextResponse.json({ authenticated: true, username: user.username })
    response.cookies.set(SESSION_COOKIE_NAME, sessionToken, getSessionCookieOptions(expiresAt))

    return response
  } catch (error) {
    console.error("Failed to login", error)

    if (error instanceof Error && error.message.includes("MONGODB_URI")) {
      return NextResponse.json(
        { error: "Database is not configured. Please set MONGODB_URI and restart." },
        { status: 503 },
      )
    }

    return NextResponse.json({ error: "Login service is temporarily unavailable." }, { status: 503 })
  }
}
