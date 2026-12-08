"use client"

import { useEffect, useMemo, useState } from "react"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { useI18n } from "@/components/language"
import { photos, type Photo, type PhotoGroup } from "@/lib/photos"
import { cn } from "cn"

type Filter = "all" | PhotoGroup

export function Gallery({
  items = photos,
  showFilters = true,
}: {
  items?: Photo[]
  showFilters?: boolean
}) {
  const { lang, t } = useI18n()
  const [filter, setFilter] = useState<Filter>("all")
  const [index, setIndex] = useState<number | null>(null)

  const visible = useMemo(
    () => (filter === "all" ? items : items.filter((photo) => photo.group === filter)),
    [filter, items]
  )

  useEffect(() => {
    setIndex(null)
  }, [filter])

  useEffect(() => {
    if (index === null) return
    function onKey(event: KeyboardEvent) {
      if (event.key === "ArrowRight") {
        setIndex((current) =>
          current === null ? current : (current + 1) % visible.length
        )
      }
      if (event.key === "ArrowLeft") {
        setIndex((current) =>
          current === null
            ? current
            : (current - 1 + visible.length) % visible.length
        )
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [index, visible.length])

  const filters: { id: Filter; label: string }[] = [
    { id: "all", label: t.gallery.all },
    { id: "house", label: t.gallery.house },
    { id: "garden", label: t.gallery.garden },
    { id: "island", label: t.gallery.island },
  ]

  const current = index === null ? null : visible[index]

  return (
    <div>
      {showFilters ? (
        <div className="mb-5 flex flex-wrap gap-2" role="group" aria-label={t.gallery.title}>
          {filters.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={filter === item.id}
              onClick={() => setFilter(item.id)}
              className={cn(
                "rounded-full border px-3 py-1.5 text-sm",
                filter === item.id
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-foreground hover:bg-sand"
              )}
            >
              {item.label}
            </button>
          ))}
          <p className="self-center pl-1 text-sm text-muted-foreground">
            {visible.length}{" "}
            {lang === "es"
              ? visible.length === 1
                ? "foto"
                : "fotos"
              : visible.length === 1
                ? "photo"
                : "photos"}
          </p>
        </div>
      ) : null}

      <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
        {visible.map((photo, photoIndex) => (
          <li key={photo.src} className={photoIndex === 0 ? "col-span-2 row-span-2" : ""}>
            <button
              type="button"
              onClick={() => setIndex(photoIndex)}
              className="group relative block h-full w-full overflow-hidden rounded-xl focus-visible:ring-3 focus-visible:ring-ring"
            >
              <img
                src={photo.src}
                alt={photo.alt[lang]}
                className={cn(
                  "h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]",
                  photoIndex === 0 ? "aspect-[4/5] sm:aspect-auto sm:min-h-full" : "aspect-[4/5]"
                )}
              />
              <span className="sr-only">{t.gallery.open}</span>
            </button>
          </li>
        ))}
      </ul>

      <Dialog
        open={current !== null}
        onOpenChange={(open) => {
          if (!open) setIndex(null)
        }}
      >
        <DialogContent
          showCloseButton={false}
          className="overflow-hidden bg-ink p-0 text-primary-foreground sm:max-w-5xl"
        >
          <DialogTitle className="sr-only">
            {current ? current.alt[lang] : t.gallery.title}
          </DialogTitle>
          {current ? (
            <figure>
              <img
                src={current.src}
                alt={current.alt[lang]}
                className="max-h-[78svh] w-full bg-black object-contain"
              />
              <figcaption className="flex items-center justify-between gap-3 px-4 py-3 text-sm">
                <span>{current.alt[lang]}</span>
                <span className="flex shrink-0 items-center gap-3">
                  <span className="text-primary-foreground/70">
                    {index !== null ? index + 1 : 0}/{visible.length}
                  </span>
                  <button
                    type="button"
                    className="rounded-full bg-background/90 px-3 py-1 text-foreground"
                    onClick={() => setIndex(null)}
                  >
                    {t.gallery.close}
                  </button>
                </span>
              </figcaption>
            </figure>
          ) : null}
          <div className="absolute bottom-16 left-3 flex gap-2">
            <button
              type="button"
              className="rounded-full bg-background/90 px-3 py-1.5 text-sm text-foreground"
              onClick={() =>
                setIndex((currentIndex) =>
                  currentIndex === null
                    ? currentIndex
                    : (currentIndex - 1 + visible.length) % visible.length
                )
              }
            >
              {t.gallery.prev}
            </button>
            <button
              type="button"
              className="rounded-full bg-background/90 px-3 py-1.5 text-sm text-foreground"
              onClick={() =>
                setIndex((currentIndex) =>
                  currentIndex === null
                    ? currentIndex
                    : (currentIndex + 1) % visible.length
                )
              }
            >
              {t.gallery.next}
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
