import { useEffect, useMemo, useState } from "react"
import type { SafetyChecklistItem } from "@/components/scam-awareness/types"

const STORAGE_KEY = "scam-awareness-checklist-v1"

export function useChecklistProgress(items: SafetyChecklistItem[]) {
  const [checkedIds, setCheckedIds] = useState<string[]>([])

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY)
      if (!stored) {
        return
      }

      const parsed = JSON.parse(stored)
      if (Array.isArray(parsed)) {
        setCheckedIds(parsed.filter((id): id is string => typeof id === "string"))
      }
    } catch (error) {
      console.warn("Failed to load checklist progress", error)
    }
  }, [])

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(checkedIds))
    } catch (error) {
      console.warn("Failed to save checklist progress", error)
    }
  }, [checkedIds])

  const checkedSet = useMemo(() => new Set(checkedIds), [checkedIds])

  const toggleItem = (id: string) => {
    setCheckedIds((prev) => (prev.includes(id) ? prev.filter((itemId) => itemId !== id) : [...prev, id]))
  }

  const completedCount = items.filter((item) => checkedSet.has(item.id)).length
  const percentComplete = items.length === 0 ? 0 : Math.round((completedCount / items.length) * 100)

  return {
    checkedSet,
    toggleItem,
    completedCount,
    percentComplete,
    totalCount: items.length,
  }
}
