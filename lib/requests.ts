import type { Lang } from "@/lib/types"

export const STORAGE_KEY = "ojoche-requests-v1"

export type StayRequest = {
  id: string
  createdAt: string
  name: string
  email: string
  phone: string
  checkIn: string
  checkOut: string
  guests: 1 | 2
  arrival: string
  pets: boolean
  note: string
}

function isStayRequest(value: unknown): value is StayRequest {
  if (!value || typeof value !== "object") return false
  const item = value as Partial<StayRequest>
  return (
    typeof item.id === "string" &&
    typeof item.createdAt === "string" &&
    typeof item.name === "string" &&
    typeof item.email === "string" &&
    typeof item.phone === "string" &&
    typeof item.checkIn === "string" &&
    typeof item.checkOut === "string" &&
    (item.guests === 1 || item.guests === 2) &&
    typeof item.arrival === "string" &&
    typeof item.pets === "boolean" &&
    typeof item.note === "string"
  )
}

export function loadRequests(): StayRequest[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter(isStayRequest)
  } catch {
    return []
  }
}

export function saveRequests(requests: StayRequest[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(requests))
}

export function todayInManagua() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Managua",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date())
}

export function nightsBetween(checkIn: string, checkOut: string) {
  const start = dateUtc(checkIn)
  const end = dateUtc(checkOut)
  if (start === null || end === null) return 0
  return Math.round((end - start) / 86_400_000)
}

function dateUtc(iso: string) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso)
  if (!match) return null
  return Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3]))
}

const locales: Record<Lang, string> = {
  es: "es-NI",
  en: "en-GB",
}

export function formatStayDate(iso: string, lang: Lang) {
  const utc = dateUtc(iso)
  if (utc === null) return iso
  return new Intl.DateTimeFormat(locales[lang], {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(utc))
}

export function nightLabel(nights: number, lang: Lang) {
  if (lang === "es") return nights === 1 ? "1 noche" : `${nights} noches`
  return nights === 1 ? "1 night" : `${nights} nights`
}
