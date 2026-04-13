import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import { Types } from "mongoose"
import { getAuthenticatedUserIdFromRequest } from "@/lib/auth/session"
import { connectToDatabase } from "@/lib/mongodb"
import { AppUser } from "@/lib/models/app-user"
import { CommunityMessage } from "@/lib/models/community-message"

const MAX_MESSAGE_LENGTH = 500
const DEFAULT_LIMIT = 50
const MAX_LIMIT = 100
const MIN_SEND_INTERVAL_MS = 1500

interface LeanPopulatedMessage {
  _id: Types.ObjectId
  text: string
  createdAt: Date
  userId:
    | {
        _id: Types.ObjectId
        username: string
      }
    | Types.ObjectId
}

function toPublicMessage(message: LeanPopulatedMessage, fallbackUsername = "Member") {
  const isPopulatedUser = typeof message.userId === "object" && "username" in message.userId
  const populatedUser = isPopulatedUser
    ? (message.userId as { _id: Types.ObjectId; username: string })
    : null
  const userId = populatedUser ? populatedUser._id.toString() : message.userId.toString()
  const username = populatedUser ? populatedUser.username : fallbackUsername

  return {
    id: message._id.toString(),
    text: message.text,
    createdAt: message.createdAt,
    user: {
      id: userId,
      username,
    },
  }
}

export async function GET(request: NextRequest) {
  try {
    const userId = await getAuthenticatedUserIdFromRequest(request)
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    await connectToDatabase()

    const { searchParams } = new URL(request.url)
    const since = searchParams.get("since")
    const limitParam = Number.parseInt(searchParams.get("limit") ?? "", 10)
    const limit = Number.isFinite(limitParam)
      ? Math.min(Math.max(limitParam, 1), MAX_LIMIT)
      : DEFAULT_LIMIT

    const query: { createdAt?: { $gt: Date } } = {}
    if (since) {
      const sinceDate = new Date(since)
      if (!Number.isNaN(sinceDate.getTime())) {
        query.createdAt = { $gt: sinceDate }
      }
    }

    const messages = await CommunityMessage.find(query)
      .sort({ createdAt: -1 })
      .limit(limit)
      .populate("userId", "username")
      .lean<LeanPopulatedMessage[]>()

    const orderedMessages = messages.reverse().map((message) => toPublicMessage(message))

    return NextResponse.json({ messages: orderedMessages })
  } catch (error) {
    console.error("Failed to fetch community messages", error)
    return NextResponse.json({ error: "Unable to load community messages." }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const userId = await getAuthenticatedUserIdFromRequest(request)
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { text } = (await request.json()) as { text?: string }
    const normalizedText = text?.trim()

    if (!normalizedText) {
      return NextResponse.json({ error: "Message cannot be empty." }, { status: 400 })
    }

    if (normalizedText.length > MAX_MESSAGE_LENGTH) {
      return NextResponse.json(
        { error: `Message is too long. Maximum ${MAX_MESSAGE_LENGTH} characters.` },
        { status: 400 },
      )
    }

    await connectToDatabase()

    const lastMessage = await CommunityMessage.findOne({ userId })
      .sort({ createdAt: -1 })
      .select({ createdAt: 1 })
      .lean<{ createdAt: Date }>()

    if (lastMessage && Date.now() - new Date(lastMessage.createdAt).getTime() < MIN_SEND_INTERVAL_MS) {
      return NextResponse.json(
        { error: "You are sending messages too quickly. Please wait a moment." },
        { status: 429 },
      )
    }

    const createdMessage = await CommunityMessage.create({ userId, text: normalizedText })

    const user = await AppUser.findById(userId).select({ username: 1 }).lean<{ username: string } | null>()

    const publicMessage = toPublicMessage(
      {
        _id: createdMessage._id,
        text: createdMessage.text,
        createdAt: createdMessage.createdAt,
        userId: {
          _id: new Types.ObjectId(userId),
          username: user?.username ?? "Member",
        },
      },
      user?.username ?? "Member",
    )

    return NextResponse.json({ message: publicMessage }, { status: 201 })
  } catch (error) {
    console.error("Failed to create community message", error)
    return NextResponse.json({ error: "Unable to send message." }, { status: 500 })
  }
}
