import { NextResponse } from "next/server"
import { connectToDatabase } from "@/lib/mongodb"
import { AppUser } from "@/lib/models/app-user"
import { AuthSession } from "@/lib/models/auth-session"
import { SESSION_COOKIE_NAME, hashToken } from "@/lib/auth/session"

export async function GET(request: Request) {
  try {
    const cookieHeader = request.headers.get("cookie")
    const token = cookieHeader
      ?.split(";")
      .map((part) => part.trim())
      .find((part) => part.startsWith(`${SESSION_COOKIE_NAME}=`))
      ?.split("=")[1]

    if (!token) {
      return NextResponse.json({ authenticated: false })
    }

    await connectToDatabase()

    const session = await AuthSession.findOne({ tokenHash: hashToken(token) }).lean<{
      userId: string
      expiresAt: Date
    }>()

    if (!session) {
      return NextResponse.json({ authenticated: false })
    }

    if (new Date(session.expiresAt).getTime() < Date.now()) {
      await AuthSession.deleteOne({ tokenHash: hashToken(token) })
      return NextResponse.json({ authenticated: false })
    }

    const user = await AppUser.findById(session.userId).lean<{ username: string }>()
    if (!user) {
      return NextResponse.json({ authenticated: false })
    }

    return NextResponse.json({ authenticated: true, username: user.username })
  } catch (error) {
    console.error("Failed to check session", error)
    return NextResponse.json({ authenticated: false })
  }
}
