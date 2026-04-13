/** @jest-environment node */

import { GET, POST } from "@/app/api/wellness-progress/route"
import { getAuthenticatedUserIdFromRequest } from "@/lib/auth/session"
import { connectToDatabase } from "@/lib/mongodb"
import { WellnessProgress } from "@/lib/models/wellness-progress"

jest.mock("@/lib/auth/session", () => ({
  getAuthenticatedUserIdFromRequest: jest.fn(),
}))

jest.mock("@/lib/mongodb", () => ({
  connectToDatabase: jest.fn(),
}))

jest.mock("@/lib/models/wellness-progress", () => ({
  WellnessProgress: {
    findOne: jest.fn(),
    updateOne: jest.fn(),
  },
}))

const mockedGetAuthenticatedUserIdFromRequest = jest.mocked(getAuthenticatedUserIdFromRequest)
const mockedConnectToDatabase = jest.mocked(connectToDatabase)
const mockedWellnessProgressFindOne = jest.mocked(WellnessProgress.findOne)
const mockedWellnessProgressUpdateOne = jest.mocked(WellnessProgress.updateOne)

describe("wellness progress route", () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it("rejects unauthenticated GET requests", async () => {
    mockedGetAuthenticatedUserIdFromRequest.mockResolvedValue(null)

    const request = {
      nextUrl: new URL("http://localhost:3000/api/wellness-progress"),
    }

    const response = await GET(request as never)
    const payload = (await response.json()) as { error?: string }

    expect(response.status).toBe(401)
    expect(payload.error).toBe("Unauthorized")
  })

  it("returns persisted weekly progress for authenticated users", async () => {
    mockedGetAuthenticatedUserIdFromRequest.mockResolvedValue("user-1")
    mockedWellnessProgressFindOne.mockReturnValue({
      lean: jest.fn().mockResolvedValue({ completedDayIndices: [0, 2, 5] }),
    } as never)

    const request = {
      nextUrl: new URL("http://localhost:3000/api/wellness-progress"),
    }

    const response = await GET(request as never)
    const payload = (await response.json()) as {
      completedDayIndices: number[]
      completionRate: number
    }

    expect(response.status).toBe(200)
    expect(mockedConnectToDatabase).toHaveBeenCalled()
    expect(payload.completedDayIndices).toEqual([0, 2, 5])
    expect(payload.completionRate).toBe(43)
  })

  it("rejects invalid day index on POST", async () => {
    mockedGetAuthenticatedUserIdFromRequest.mockResolvedValue("user-1")

    const request = {
      json: async () => ({ dayIndex: 9, completed: true }),
    }

    const response = await POST(request as never)
    const payload = (await response.json()) as { error?: string }

    expect(response.status).toBe(400)
    expect(payload.error).toContain("dayIndex")
    expect(mockedWellnessProgressUpdateOne).not.toHaveBeenCalled()
  })

  it("upserts and returns updated progress on POST", async () => {
    mockedGetAuthenticatedUserIdFromRequest.mockResolvedValue("user-1")
    mockedWellnessProgressUpdateOne.mockResolvedValue({} as never)
    mockedWellnessProgressFindOne.mockReturnValue({
      lean: jest.fn().mockResolvedValue({ completedDayIndices: [1, 3] }),
    } as never)

    const request = {
      json: async () => ({ dayIndex: 3, completed: true }),
    }

    const response = await POST(request as never)
    const payload = (await response.json()) as {
      completedDayIndices: number[]
      completionRate: number
    }

    expect(response.status).toBe(200)
    expect(mockedConnectToDatabase).toHaveBeenCalled()
    expect(mockedWellnessProgressUpdateOne).toHaveBeenCalled()
    expect(payload.completedDayIndices).toEqual([1, 3])
    expect(payload.completionRate).toBe(29)
  })
})
