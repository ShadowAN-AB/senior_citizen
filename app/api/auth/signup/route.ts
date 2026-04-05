import bcrypt from "bcryptjs"
import { NextResponse } from "next/server"
import { connectToDatabase } from "@/lib/mongodb"
import { AppUser } from "@/lib/models/app-user"

export async function POST(request: Request) {
  try {
    const { username, password } = (await request.json()) as { username?: string; password?: string }

    const normalizedUsername = username?.trim().toLowerCase()
    const normalizedPassword = password?.trim()

    if (!normalizedUsername || !normalizedPassword) {
      return NextResponse.json({ error: "Username and password are required." }, { status: 400 })
    }

    if (normalizedUsername.length < 3) {
      return NextResponse.json({ error: "Username must be at least 3 characters long." }, { status: 400 })
    }

    if (normalizedPassword.length < 6) {
      return NextResponse.json({ error: "Password must be at least 6 characters long." }, { status: 400 })
    }

    await connectToDatabase()

    const existingUser = await AppUser.findOne({ username: normalizedUsername })
    if (existingUser) {
      return NextResponse.json({ error: "Username already exists. Please choose another." }, { status: 409 })
    }

    const passwordHash = await bcrypt.hash(normalizedPassword, 10)
    await AppUser.create({ username: normalizedUsername, passwordHash })

    return NextResponse.json({ success: true }, { status: 201 })
  } catch (error) {
    console.error("Failed to signup", error)

    if (error instanceof Error && error.message.includes("MONGODB_URI")) {
      return NextResponse.json(
        { error: "Database is not configured. Please set MONGODB_URI and restart." },
        { status: 503 },
      )
    }

    const maybeMongoError = error as { code?: number }
    if (maybeMongoError.code === 11000) {
      return NextResponse.json({ error: "Username already exists. Please choose another." }, { status: 409 })
    }

    return NextResponse.json({ error: "Signup service is temporarily unavailable." }, { status: 503 })
  }
}
