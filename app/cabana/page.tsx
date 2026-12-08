import type { Metadata } from "next"
import { CabinView } from "@/components/cabin-view"

export const metadata: Metadata = {
  title: "La estadía · Cabaña El Ojoche",
  description:
    "Una habitación, cocina pequeña, porche con hamaca y el jardín de Cabaña El Ojoche en Balgüe.",
}

export default function CabinPage() {
  return <CabinView />
}
