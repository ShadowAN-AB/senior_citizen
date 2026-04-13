import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import { clearSessionByToken, SESSION_COOKIE_NAME, clearSessionCookie } from "@/lib/auth/session"

export async function POST(request: NextRequest) {
  try {
    const token = request.cookies.get(SESSION_COOKIE_NAME)?.value

    await clearSessionByToken(token)
    await clearSessionCookie()

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Failed to logout", error)
    return NextResponse.json({ error: "Unable to logout." }, { status: 500 })
  }
}
