"use client"

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react"
import { copy } from "@/lib/copy"
import type { Lang } from "@/lib/types"

type LanguageContextValue = {
  lang: Lang
  setLang: (lang: Lang) => void
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

function isLang(value: string | null): value is Lang {
  return value === "es" || value === "en"
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("es")
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem("ojoche-lang")
    if (isLang(saved)) setLang(saved)
    setReady(true)
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
    if (ready) localStorage.setItem("ojoche-lang", lang)
  }, [lang, ready])

  const value = useMemo(() => ({ lang, setLang }), [lang])

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  )
}

export function useI18n() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error("useI18n must be used within LanguageProvider")
  }
  return { ...context, t: copy[context.lang] }
}
