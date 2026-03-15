import { NextResponse } from "next/server"
import { connectToDatabase } from "@/lib/mongodb"

export async function GET() {
  try {
    const mongoose = await connectToDatabase()
    return NextResponse.json({
      status: "connected",
      readyState: mongoose.connection.readyState,
    })
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error"
    console.error("MongoDB connection error:", message)
    return NextResponse.json(
      { status: "error", message },
      { status: 500 }
    )
  }
}
