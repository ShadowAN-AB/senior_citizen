import { containsHindi, hasAnyPhrase, normalizeCommand } from "@/components/voice-assistant/utils/text"

describe("voice assistant text utils", () => {
  it("normalizes command text by lowercasing and removing punctuation", () => {
    const result = normalizeCommand("  OPEN Videos!!  ")
    expect(result).toBe("open videos")
  })

  it("detects any matching phrase in a command", () => {
    const result = hasAnyPhrase("open video calling guide", ["open upi", "video calling"])
    expect(result).toBe(true)
  })

  it("detects hindi characters", () => {
    expect(containsHindi("वीडियो कॉल खोलो")).toBe(true)
    expect(containsHindi("open videos")).toBe(false)
  })
})
