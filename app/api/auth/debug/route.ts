import { NextResponse } from "next/server"
import { connectToDatabase } from "@/lib/mongodb"

export async function GET() {
  const response: {
    mongodbConfigured: boolean
    mongodbConnected: boolean
    nodeEnv: string
    error?: string
  } = {
    mongodbConfigured: Boolean(process.env.MONGODB_URI),
    mongodbConnected: false,
    nodeEnv: process.env.NODE_ENV || "unknown",
  }

  try {
    await connectToDatabase()
    response.mongodbConnected = true
  } catch (error) {
    response.error = error instanceof Error ? error.message : "Unknown database error"
  }

  return NextResponse.json(response)
}
