export function collectPageSummaryChunks(): string[] {
  const main = document.querySelector("main")
  if (!main) {
    return ["I could not find readable content on this page."]
  }

  const headingTexts = Array.from(main.querySelectorAll("h1, h2"))
    .map((el) => el.textContent?.replace(/\s+/g, " ").trim() ?? "")
    .filter((text) => text.length > 0)

  const subHeadingTexts = Array.from(main.querySelectorAll("h3, h4"))
    .map((el) => el.textContent?.replace(/\s+/g, " ").trim() ?? "")
    .filter((text) => text.length > 0)

  const bodyHighlights = Array.from(main.querySelectorAll("p, li"))
    .map((el) => el.textContent?.replace(/\s+/g, " ").trim() ?? "")
    .filter((text) => text.length > 0)
    .slice(0, 12)

  const chunks: string[] = []

  if (headingTexts.length > 0) {
    chunks.push(`Headlines: ${headingTexts.join(". ")}.`)
  }

  if (subHeadingTexts.length > 0) {
    for (let i = 0; i < subHeadingTexts.length; i += 4) {
      const group = subHeadingTexts.slice(i, i + 4)
      chunks.push(`Subheadlines: ${group.join(". ")}.`)
    }
  }

  if (bodyHighlights.length > 0) {
    for (let i = 0; i < bodyHighlights.length; i += 4) {
      const group = bodyHighlights.slice(i, i + 4)
      chunks.push(`Key points: ${group.join(". ")}.`)
    }
  }

  if (chunks.length === 0) {
    chunks.push("I found this page, but there is not enough text to read aloud.")
  }

  return chunks
}
