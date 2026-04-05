export function normalizeCommand(value: string) {
  return value
    .normalize("NFC")
    .toLowerCase()
    .replace(/[.,!?;:।॥]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
}

export function hasAnyPhrase(command: string, phrases: string[]) {
  return phrases.some((phrase) => command.includes(phrase))
}

export function containsHindi(text: string) {
  return /[\u0900-\u097F]/.test(text)
}
