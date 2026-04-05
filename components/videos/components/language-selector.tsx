import { Badge } from "@/components/ui/badge"
import { Globe } from "lucide-react"
import type { VideoLanguage } from "@/components/videos/types"

interface LanguageSelectorProps {
  languages: VideoLanguage[]
  selectedLanguage: VideoLanguage
  onLanguageChange: (language: VideoLanguage) => void
}

export function LanguageSelector({ languages, selectedLanguage, onLanguageChange }: LanguageSelectorProps) {
  return (
    <div className="mb-10 flex flex-wrap items-center justify-center gap-3">
      <span className="mr-2 flex items-center gap-2 text-lg font-semibold text-foreground">
        <Globe className="h-5 w-5" />
        Available in:
      </span>
      {languages.map((lang) => (
        <Badge
          key={lang}
          variant={selectedLanguage === lang ? "default" : "secondary"}
          onClick={() => onLanguageChange(lang)}
          role="button"
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault()
              onLanguageChange(lang)
            }
          }}
          className={`cursor-pointer px-4 py-2 text-base font-medium transition-colors ${
            selectedLanguage === lang
              ? "bg-primary text-primary-foreground"
              : "hover:bg-primary hover:text-primary-foreground"
          }`}
        >
          {lang}
        </Badge>
      ))}
    </div>
  )
}
