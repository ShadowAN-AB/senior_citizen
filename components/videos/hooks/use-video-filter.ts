import { useCallback, useMemo, useState } from "react"
import type { TutorialVideo, VideoLanguage } from "@/components/videos/types"

const DEFAULT_LANGUAGE: VideoLanguage = "Hindi"

export function useVideoFilter(videos: TutorialVideo[], availableLanguages: VideoLanguage[]) {
  const [selectedLanguage, setSelectedLanguage] = useState<VideoLanguage>(DEFAULT_LANGUAGE)

  const filteredVideos = useMemo(
    () => videos.filter((video) => video.language === selectedLanguage),
    [videos, selectedLanguage],
  )

  const handleLanguageChange = useCallback(
    (language: VideoLanguage) => {
      if (!availableLanguages.includes(language)) {
        return
      }
      setSelectedLanguage(language)
    },
    [availableLanguages],
  )

  return {
    selectedLanguage,
    filteredVideos,
    handleLanguageChange,
  }
}
