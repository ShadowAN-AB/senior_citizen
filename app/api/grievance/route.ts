import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import { getAuthenticatedUserIdFromRequest } from "@/lib/auth/session"
import { connectToDatabase } from "@/lib/mongodb"
import { Grievance } from "@/lib/models/grievance"

function parseLimit(searchParams: URLSearchParams) {
  const rawLimit = Number(searchParams.get("limit") ?? "10")
  if (!Number.isFinite(rawLimit)) {
    return 10
  }

  return Math.min(Math.max(Math.trunc(rawLimit), 1), 50)
}

export async function GET(request: NextRequest) {
  try {
    const userId = await getAuthenticatedUserIdFromRequest(request)
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const limit = parseLimit(request.nextUrl.searchParams)

    await connectToDatabase()

    const grievances = await Grievance.find({ userId })
      .sort({ createdAt: -1 })
      .limit(limit)
      .lean<
        Array<{
          _id: string
          rating: number
          feedback: string
          createdAt: Date
        }>
      >()

    return NextResponse.json({
      grievances: grievances.map((grievance) => ({
        id: grievance._id.toString(),
        rating: grievance.rating,
        feedback: grievance.feedback,
        createdAt: grievance.createdAt,
      })),
    })
  } catch (error) {
    console.error("Failed to load grievances", error)
    return NextResponse.json({ error: "Unable to load grievance history." }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const userId = await getAuthenticatedUserIdFromRequest(request)
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { rating, feedback } = (await request.json()) as {
      rating?: number
      feedback?: string
    }

    const normalizedRating = Number(rating)
    const normalizedFeedback = feedback?.trim()

    if (!Number.isInteger(normalizedRating) || normalizedRating < 1 || normalizedRating > 5) {
      return NextResponse.json({ error: "Please choose a rating from 1 to 5 stars." }, { status: 400 })
    }

    if (!normalizedFeedback) {
      return NextResponse.json({ error: "Please share your feedback before submitting." }, { status: 400 })
    }

    if (normalizedFeedback.length < 10) {
      return NextResponse.json({ error: "Feedback should be at least 10 characters long." }, { status: 400 })
    }

    if (normalizedFeedback.length > 1000) {
      return NextResponse.json({ error: "Feedback should be 1000 characters or fewer." }, { status: 400 })
    }

    await connectToDatabase()

    const grievance = await Grievance.create({
      userId,
      rating: normalizedRating,
      feedback: normalizedFeedback,
    })

    return NextResponse.json(
      {
        grievance: {
          id: grievance._id.toString(),
          rating: grievance.rating,
          feedback: grievance.feedback,
          createdAt: grievance.createdAt,
        },
      },
      { status: 201 },
    )
  } catch (error) {
    console.error("Failed to save grievance", error)
    return NextResponse.json({ error: "Unable to save your feedback right now." }, { status: 500 })
  }
}