import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import { getAuthenticatedUserIdFromRequest } from "@/lib/auth/session"
import { connectToDatabase } from "@/lib/mongodb"
import { WellnessProgress } from "@/lib/models/wellness-progress"

type WellnessProgressPayload = {
  weekStartDate: string
  completedDayIndices: number[]
  completionRate: number
}

function getWeekStartDate(date: Date) {
  const utcMidnight = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()))
  const day = utcMidnight.getUTCDay()
  const diffToMonday = (day + 6) % 7
  utcMidnight.setUTCDate(utcMidnight.getUTCDate() - diffToMonday)
  return utcMidnight
}

function resolveWeekStartDate(rawDate?: string | null) {
  if (!rawDate) {
    return getWeekStartDate(new Date())
  }

  const parsedDate = new Date(rawDate)
  if (Number.isNaN(parsedDate.getTime())) {
    return null
  }

  return getWeekStartDate(parsedDate)
}

function mapProgressToPayload(weekStartDate: Date, completedDayIndices: number[]): WellnessProgressPayload {
  const normalizedIndices = [...new Set(completedDayIndices)].sort((a, b) => a - b)
  return {
    weekStartDate: weekStartDate.toISOString(),
    completedDayIndices: normalizedIndices,
    completionRate: Math.round((normalizedIndices.length / 7) * 100),
  }
}

export async function GET(request: NextRequest) {
  try {
    const userId = await getAuthenticatedUserIdFromRequest(request)
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const weekStartDate = resolveWeekStartDate(request.nextUrl.searchParams.get("weekStartDate"))
    if (!weekStartDate) {
      return NextResponse.json({ error: "Invalid weekStartDate." }, { status: 400 })
    }

    await connectToDatabase()

    const progress = await WellnessProgress.findOne({ userId, weekStartDate }).lean<{ completedDayIndices: number[] }>()
    const payload = mapProgressToPayload(weekStartDate, progress?.completedDayIndices ?? [])

    return NextResponse.json(payload)
  } catch (error) {
    console.error("Failed to load wellness progress", error)
    return NextResponse.json({ error: "Unable to load wellness progress." }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const userId = await getAuthenticatedUserIdFromRequest(request)
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = (await request.json()) as {
      dayIndex?: number
      completed?: boolean
      weekStartDate?: string
    }

    const dayIndex = body.dayIndex
    const completed = body.completed

    if (typeof dayIndex !== "number" || !Number.isInteger(dayIndex) || dayIndex < 0 || dayIndex > 6) {
      return NextResponse.json({ error: "dayIndex must be an integer from 0 to 6." }, { status: 400 })
    }

    if (typeof completed !== "boolean") {
      return NextResponse.json({ error: "completed must be a boolean value." }, { status: 400 })
    }

    const weekStartDate = resolveWeekStartDate(body.weekStartDate)
    if (!weekStartDate) {
      return NextResponse.json({ error: "Invalid weekStartDate." }, { status: 400 })
    }

    await connectToDatabase()

    const filter = { userId, weekStartDate }
    const upsertBase = {
      $setOnInsert: {
        userId,
        weekStartDate,
        completedDayIndices: [],
      },
    }

    if (completed) {
      await WellnessProgress.updateOne(filter, { ...upsertBase, $addToSet: { completedDayIndices: dayIndex } }, { upsert: true })
    } else {
      await WellnessProgress.updateOne(filter, { ...upsertBase, $pull: { completedDayIndices: dayIndex } }, { upsert: true })
    }

    const progress = await WellnessProgress.findOne(filter).lean<{ completedDayIndices: number[] }>()
    const payload = mapProgressToPayload(weekStartDate, progress?.completedDayIndices ?? [])

    return NextResponse.json(payload)
  } catch (error) {
    console.error("Failed to update wellness progress", error)
    return NextResponse.json({ error: "Unable to save wellness progress." }, { status: 500 })
  }
}
