import bcrypt from "bcryptjs"
import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import { getAuthenticatedUserIdFromRequest } from "@/lib/auth/session"
import { connectToDatabase } from "@/lib/mongodb"
import { FamilyHelper } from "@/lib/models/family-helper"

function maskPassword(password: string) {
  if (password.length <= 2) {
    return "*".repeat(password.length)
  }

  const first = password[0]
  const last = password[password.length - 1]
  return `${first}${"*".repeat(Math.max(4, password.length - 2))}${last}`
}

function normalizeIndianPhone(phone: string) {
  const digits = phone.replace(/\D/g, "")
  const withoutCountryPrefix = digits.startsWith("91") && digits.length === 12 ? digits.slice(2) : digits
  return withoutCountryPrefix
}

export async function GET(request: NextRequest) {
  try {
    const userId = await getAuthenticatedUserIdFromRequest(request)
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    await connectToDatabase()

    const helpers = await FamilyHelper.find({ userId })
      .sort({ createdAt: -1 })
      .lean<
        Array<{
          _id: string
          helperName: string
          helperPhone: string
          passwordMasked: string
          createdAt: Date
        }>
      >()

    return NextResponse.json({
      helpers: helpers.map((helper) => ({
        id: helper._id.toString(),
        helperName: helper.helperName,
        helperPhone: helper.helperPhone,
        passwordMasked: helper.passwordMasked,
        createdAt: helper.createdAt,
      })),
    })
  } catch (error) {
    console.error("Failed to fetch helpers", error)
    return NextResponse.json({ error: "Unable to load saved family list." }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const userId = await getAuthenticatedUserIdFromRequest(request)
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { helperName, helperPhone, helperPassword } = (await request.json()) as {
      helperName?: string
      helperPhone?: string
      helperPassword?: string
    }

    const name = helperName?.trim()
    const phone = helperPhone?.trim()
    const password = helperPassword?.trim()

    if (!name || !phone || !password) {
      return NextResponse.json({ error: "Name, phone, and password are required." }, { status: 400 })
    }

    if (password.length < 6) {
      return NextResponse.json({ error: "Password must be at least 6 characters long." }, { status: 400 })
    }

    const normalizedPhone = normalizeIndianPhone(phone)
    if (!/^\d{10}$/.test(normalizedPhone)) {
      return NextResponse.json({ error: "Enter a valid 10-digit phone number." }, { status: 400 })
    }

    await connectToDatabase()

    const duplicateHelper = await FamilyHelper.findOne({ userId, helperPhone: normalizedPhone })
    if (duplicateHelper) {
      return NextResponse.json({ error: "This phone number is already saved in your family list." }, { status: 409 })
    }

    const helperPasswordHash = await bcrypt.hash(password, 10)

    const helper = await FamilyHelper.create({
      userId,
      helperName: name,
      helperPhone: normalizedPhone,
      helperPasswordHash,
      passwordMasked: maskPassword(password),
    })

    return NextResponse.json(
      {
        helper: {
          id: helper._id.toString(),
          helperName: helper.helperName,
          helperPhone: helper.helperPhone,
          passwordMasked: helper.passwordMasked,
          createdAt: helper.createdAt,
        },
      },
      { status: 201 },
    )
  } catch (error) {
    console.error("Failed to save helper", error)
    return NextResponse.json({ error: "Unable to save family helper." }, { status: 500 })
  }
}
