import { NextResponse } from "next/server"
import { clearSessionByToken, SESSION_COOKIE_NAME, clearSessionCookie } from "@/lib/auth/session"

export async function POST(request: Request) {
  try {
    const cookieHeader = request.headers.get("cookie")
    const token = cookieHeader
      ?.split(";")
      .map((part) => part.trim())
      .find((part) => part.startsWith(`${SESSION_COOKIE_NAME}=`))
      ?.split("=")[1]

    await clearSessionByToken(token)
    await clearSessionCookie()

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Failed to logout", error)
    return NextResponse.json({ error: "Unable to logout." }, { status: 500 })
  }
}
