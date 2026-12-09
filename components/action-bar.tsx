"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useI18n } from "@/components/language"

const whatsapp = "https://wa.me/50587153670"

export function ActionBar() {
  const { t } = useI18n()
  const pathname = usePathname()
  if (pathname === "/reservar") return null

  const onTours = pathname.startsWith("/tours-ometepe")

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-ink/95 text-primary-foreground shadow-[0_-12px_40px_rgba(0,0,0,0.18)] backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:px-6">
        <p className="hidden min-w-0 flex-1 text-sm text-primary-foreground/80 sm:block">
          {t.action.hint}
        </p>
        {onTours ? (
          <Link
            href="/reservar"
            className="inline-flex h-11 items-center justify-center rounded-full border border-white/30 px-4 text-sm text-white hover:bg-white/10"
          >
            {t.action.stay}
          </Link>
        ) : (
          <Link
            href="/tours-ometepe"
            className="inline-flex h-11 items-center justify-center rounded-full border border-white/30 px-4 text-sm text-white hover:bg-white/10"
          >
            {t.action.tours}
          </Link>
        )}
        {onTours ? (
          <a
            href={whatsapp}
            className="inline-flex h-11 flex-1 items-center justify-center rounded-full bg-clay px-5 text-sm font-medium text-white shadow-[0_8px_20px_rgba(180,90,40,0.35)] hover:bg-clay/90 sm:flex-none"
          >
            {t.services.whatsapp}
          </a>
        ) : (
          <Link
            href="/reservar"
            className="inline-flex h-11 flex-1 items-center justify-center rounded-full bg-clay px-5 text-sm font-medium text-white shadow-[0_8px_20px_rgba(180,90,40,0.35)] hover:bg-clay/90 sm:flex-none"
          >
            {t.action.stay}
          </Link>
        )}
      </div>
    </div>
  )
}
