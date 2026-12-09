"use client"

import Link from "next/link"
import { useI18n } from "@/components/language"

/** Swap this path when the dedicated services photo arrives. */
const heroSrc = "/photos/10-kratermeer.jpg"
const whatsapp = "https://wa.me/50587153670"
const maps = "https://www.google.com/maps?cid=326895065897134768"

export function ServicesView() {
  const { t } = useI18n()

  return (
    <article>
      <section className="relative min-h-[70svh] overflow-hidden">
        <img
          src={heroSrc}
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-[center_40%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/35 to-ink/15" />
        <div className="relative mx-auto flex min-h-[70svh] max-w-6xl flex-col justify-end px-4 pb-12 md:px-6">
          <p className="text-sm tracking-[0.16em] text-primary-foreground/80 uppercase">
            {t.services.eyebrow}
          </p>
          <h1 className="mt-3 max-w-3xl font-heading text-4xl leading-tight text-primary-foreground sm:text-6xl">
            {t.services.title}
          </h1>
          <p className="mt-4 max-w-xl text-lg text-primary-foreground/90">{t.services.lead}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={whatsapp}
              className="inline-flex h-12 items-center rounded-full bg-clay px-6 text-sm font-medium text-white hover:bg-clay/90"
            >
              {t.services.whatsapp}
            </a>
            <Link
              href="/aanvraag"
              className="inline-flex h-12 items-center rounded-full border border-white/40 px-6 text-sm text-white hover:bg-white/10"
            >
              {t.services.stay}
            </Link>
          </div>
          <p className="mt-6 text-sm text-primary-foreground/80">{t.services.score}</p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-16 md:grid-cols-2 md:px-6">
        <p className="text-lg leading-relaxed">{t.services.p1}</p>
        <p className="leading-relaxed text-foreground/80">{t.services.p2}</p>
      </section>

      <section className="mx-auto max-w-6xl px-4 md:px-6">
        <h2 className="font-heading text-3xl text-ink">{t.services.offeringsTitle}</h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {t.services.offerings.map((item) => (
            <li key={item.title} className="rounded-2xl bg-sand/70 p-5">
              <h3 className="font-heading text-2xl text-ink">{item.title}</h3>
              <p className="mt-3 leading-relaxed text-foreground/80">{item.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto grid max-w-6xl gap-12 px-4 py-16 md:grid-cols-2 md:px-6">
        <div>
          <h2 className="font-heading text-3xl text-ink">{t.services.practicalTitle}</h2>
          <dl className="mt-4">
            {t.services.practical.map((row) => (
              <div key={row.label} className="border-b border-border py-3">
                <dt className="text-xs tracking-wide text-muted-foreground uppercase">
                  {row.label}
                </dt>
                <dd className="mt-1">{row.value}</dd>
              </div>
            ))}
          </dl>
          <a href={maps} className="mt-4 inline-block text-sm underline underline-offset-4">
            {t.services.maps}
          </a>
        </div>
        <div>
          <h2 className="font-heading text-3xl text-ink">{t.services.alsoTitle}</h2>
          <ul className="mt-4 space-y-3">
            {t.services.also.map((item) => (
              <li key={item} className="rounded-xl bg-card px-4 py-3 ring-1 ring-foreground/10">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-8 md:px-6">
        <h2 className="font-heading text-3xl text-ink">{t.services.reviewsTitle}</h2>
        <p className="mt-3 max-w-2xl text-foreground/80">{t.services.reviewsLead}</p>
        <ul className="mt-6 grid gap-4 md:grid-cols-2">
          {t.services.reviews.map((review) => (
            <li key={review.name} className="rounded-2xl bg-sand/70 p-5">
              <p className="leading-relaxed">“{review.quote}”</p>
              <p className="mt-3 text-sm text-muted-foreground">{review.name}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 md:px-6">
        <div className="rounded-3xl bg-moss px-6 py-10 text-primary-foreground md:px-10">
          <h2 className="max-w-xl font-heading text-3xl">{t.services.ctaTitle}</h2>
          <p className="mt-4 max-w-xl leading-relaxed text-primary-foreground/85">
            {t.services.ctaBody}
          </p>
          <a
            href={whatsapp}
            className="mt-6 inline-flex h-12 items-center rounded-full bg-primary-foreground px-6 text-sm font-medium text-ink"
          >
            {t.services.whatsapp}
          </a>
        </div>
      </section>
    </article>
  )
}
