"use client"

import { useI18n } from "@/components/language"

const listing =
  "https://www.booking.com/hotel/ni/cabana-el-ojoche.html"

export function SiteFooter() {
  const { t } = useI18n()

  return (
    <footer className="mt-20 border-t border-border bg-ink text-primary-foreground">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-10 md:px-6">
        <p className="font-heading text-2xl">{t.footer.line}</p>
        <p className="max-w-xl text-sm text-primary-foreground/75">{t.footer.note}</p>
        <a
          href={listing}
          className="text-sm underline decoration-primary-foreground/40 underline-offset-4 hover:decoration-primary-foreground"
        >
          {t.footer.booking}
        </a>
      </div>
    </footer>
  )
}
