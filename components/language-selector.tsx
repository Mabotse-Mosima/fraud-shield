"use client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"

interface LanguageSelectorProps {
  onLanguageSelect: (language: string) => void
  currentLanguage: string
}

const languages = [
  { code: "en", name: "English", flag: "🇬🇧" },
  { code: "zu", name: "isiZulu", flag: "🇿🇦" },
  { code: "xh", name: "isiXhosa", flag: "🇿🇦" },
  { code: "st", name: "Sesotho", flag: "🇿🇦" },
  { code: "af", name: "Afrikaans", flag: "🇿🇦" },
  { code: "sw", name: "Kiswahili", flag: "🇰🇪" },
  { code: "lg", name: "Luganda", flag: "🇺🇬" },
  { code: "tn", name: "Setswana", flag: "🇧🇼" },
  { code: "ha", name: "Hausa", flag: "🇳🇬" },
  { code: "yo", name: "Yoruba", flag: "🇳🇬" },
]

export function LanguageSelector({ onLanguageSelect, currentLanguage }: LanguageSelectorProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Choose Your Language</CardTitle>
        <p className="text-sm text-gray-600">Select your preferred language for all alerts and messages</p>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-3">
          {languages.map((lang) => (
            <Button
              key={lang.code}
              variant={currentLanguage === lang.code ? "default" : "outline"}
              className={`h-16 flex flex-col items-center justify-center gap-1 ${
                currentLanguage === lang.code ? "bg-emerald-600 hover:bg-emerald-700" : ""
              }`}
              onClick={() => onLanguageSelect(lang.code)}
            >
              <div className="flex items-center gap-2">
                <span className="text-lg">{lang.flag}</span>
                {currentLanguage === lang.code && <Check className="w-4 h-4" />}
              </div>
              <span className="text-xs font-medium">{lang.name}</span>
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
