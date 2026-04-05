export type VideoLanguage = "Hindi" | "English" | "Telugu"

export interface TutorialVideo {
  id: number
  title: string
  videoId: string
  thumbnail?: string
  duration: string
  language: VideoLanguage
  views: string
  category: string
}
