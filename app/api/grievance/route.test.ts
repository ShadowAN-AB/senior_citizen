/** @jest-environment node */

import { GET, POST } from "@/app/api/grievance/route"
import { getAuthenticatedUserIdFromRequest } from "@/lib/auth/session"
import { connectToDatabase } from "@/lib/mongodb"
import { Grievance } from "@/lib/models/grievance"

jest.mock("@/lib/auth/session", () => ({
  getAuthenticatedUserIdFromRequest: jest.fn(),
}))

jest.mock("@/lib/mongodb", () => ({
  connectToDatabase: jest.fn(),
}))

jest.mock("@/lib/models/grievance", () => ({
  Grievance: {
    find: jest.fn(),
    create: jest.fn(),
  },
}))

const mockedGetAuthenticatedUserIdFromRequest = jest.mocked(getAuthenticatedUserIdFromRequest)
const mockedConnectToDatabase = jest.mocked(connectToDatabase)
const mockedGrievanceFind = jest.mocked(Grievance.find)
const mockedGrievanceCreate = jest.mocked(Grievance.create)

describe("grievance route", () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it("rejects unauthenticated GET requests", async () => {
    mockedGetAuthenticatedUserIdFromRequest.mockResolvedValue(null)

    const request = {
      nextUrl: new URL("http://localhost:3000/api/grievance"),
    }

    const response = await GET(request as never)
    const payload = (await response.json()) as { error?: string }

    expect(response.status).toBe(401)
    expect(payload.error).toBe("Unauthorized")
  })

  it("returns grievance history for authenticated member", async () => {
    mockedGetAuthenticatedUserIdFromRequest.mockResolvedValue("user-1")

    const leanMock = jest.fn().mockResolvedValue([
      {
        _id: { toString: () => "g1" },
        rating: 5,
        feedback: "Very useful service and clear communication.",
        createdAt: new Date("2026-04-09T10:00:00.000Z"),
      },
    ])
    const limitMock = jest.fn().mockReturnValue({ lean: leanMock })
    const sortMock = jest.fn().mockReturnValue({ limit: limitMock })
    mockedGrievanceFind.mockReturnValue({ sort: sortMock } as never)

    const request = {
      nextUrl: new URL("http://localhost:3000/api/grievance?limit=5"),
    }

    const response = await GET(request as never)
    const payload = (await response.json()) as {
      grievances: Array<{ id: string; rating: number; feedback: string }>
    }

    expect(response.status).toBe(200)
    expect(mockedConnectToDatabase).toHaveBeenCalled()
    expect(payload.grievances).toHaveLength(1)
    expect(payload.grievances[0]).toMatchObject({
      id: "g1",
      rating: 5,
    })
  })

  it("rejects invalid rating on POST", async () => {
    mockedGetAuthenticatedUserIdFromRequest.mockResolvedValue("user-1")

    const request = {
      json: async () => ({ rating: 6, feedback: "This is valid length feedback text." }),
    }

    const response = await POST(request as never)
    const payload = (await response.json()) as { error?: string }

    expect(response.status).toBe(400)
    expect(payload.error).toContain("rating")
    expect(mockedGrievanceCreate).not.toHaveBeenCalled()
  })

  it("creates grievance for valid authenticated POST", async () => {
    mockedGetAuthenticatedUserIdFromRequest.mockResolvedValue("user-1")
    mockedGrievanceCreate.mockResolvedValue({
      _id: { toString: () => "g2" },
      rating: 4,
      feedback: "Service was good but response took some time.",
      createdAt: new Date("2026-04-09T11:00:00.000Z"),
    } as never)

    const request = {
      json: async () => ({ rating: 4, feedback: "Service was good but response took some time." }),
    }

    const response = await POST(request as never)
    const payload = (await response.json()) as {
      grievance?: { id: string; rating: number; feedback: string }
    }

    expect(response.status).toBe(201)
    expect(mockedConnectToDatabase).toHaveBeenCalled()
    expect(mockedGrievanceCreate).toHaveBeenCalledWith({
      userId: "user-1",
      rating: 4,
      feedback: "Service was good but response took some time.",
    })
    expect(payload.grievance).toMatchObject({
      id: "g2",
      rating: 4,
    })
  })
})