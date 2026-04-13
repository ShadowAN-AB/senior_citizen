import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import { getAuthenticatedUserIdFromRequest } from "@/lib/auth/session"
import { connectToDatabase } from "@/lib/mongodb"
import { AppUser } from "@/lib/models/app-user"
import { Grievance } from "@/lib/models/grievance"

function parseLimit(searchParams: URLSearchParams) {
  const rawLimit = Number(searchParams.get("limit") ?? "50")
  if (!Number.isFinite(rawLimit)) {
    return 50
  }

  return Math.min(Math.max(Math.trunc(rawLimit), 1), 200)
}

export async function GET(request: NextRequest) {
  try {
    const currentUserId = await getAuthenticatedUserIdFromRequest(request)
    if (!currentUserId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    await connectToDatabase()

    const currentUser = await AppUser.findById(currentUserId).select({ username: 1 }).lean<{ username: string } | null>()
    if (!currentUser || currentUser.username !== "admin") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 })
    }

    const limit = parseLimit(request.nextUrl.searchParams)

    const grievances = await Grievance.find({})
      .sort({ createdAt: -1 })
      .limit(limit)
      .populate("userId", "username")
      .lean<
        Array<{
          _id: { toString(): string }
          rating: number
          feedback: string
          createdAt: Date
          userId?: { _id: { toString(): string }; username?: string }
        }>
      >()

    return NextResponse.json({
      grievances: grievances.map((item) => ({
        id: item._id.toString(),
        rating: item.rating,
        feedback: item.feedback,
        createdAt: item.createdAt,
        user: {
          id: item.userId?._id?.toString() ?? "unknown",
          username: item.userId?.username ?? "member",
        },
      })),
    })
  } catch (error) {
    console.error("Failed to load admin grievance list", error)
    return NextResponse.json({ error: "Unable to load grievances." }, { status: 500 })
  }
}