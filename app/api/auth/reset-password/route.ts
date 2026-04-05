import bcrypt from "bcryptjs"
import { NextResponse } from "next/server"
import { connectToDatabase } from "@/lib/mongodb"
import { AppUser } from "@/lib/models/app-user"
import { AuthSession } from "@/lib/models/auth-session"

export async function POST(request: Request) {
  try {
    const { username, currentPassword, newPassword } = (await request.json()) as {
      username?: string
      currentPassword?: string
      newPassword?: string
    }

    const normalizedUsername = username?.trim().toLowerCase()
    const current = currentPassword?.trim()
    const next = newPassword?.trim()

    if (!normalizedUsername || !current || !next) {
      return NextResponse.json(
        { error: "Username, current password, and new password are required." },
        { status: 400 },
      )
    }

    if (next.length < 6) {
      return NextResponse.json({ error: "New password must be at least 6 characters long." }, { status: 400 })
    }

    await connectToDatabase()

    const user = await AppUser.findOne({ username: normalizedUsername })
    if (!user) {
      return NextResponse.json({ error: "Invalid username or current password." }, { status: 401 })
    }

    const isValid = await bcrypt.compare(current, user.passwordHash)
    if (!isValid) {
      return NextResponse.json({ error: "Invalid username or current password." }, { status: 401 })
    }

    user.passwordHash = await bcrypt.hash(next, 10)
    await user.save()

    await AuthSession.deleteMany({ userId: user._id })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Failed to reset password", error)
    return NextResponse.json({ error: "Unable to reset password right now." }, { status: 500 })
  }
}
