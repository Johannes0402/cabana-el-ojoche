import type { Metadata } from "next"
import { AreaView } from "@/components/area-view"

export const metadata: Metadata = {
  title: "Ometepe · Cabaña El Ojoche",
  description:
    "Balgüe al pie del Maderas: el lago, la laguna del cráter, Santo Domingo y el camino a la cabaña.",
}

export default function AreaPage() {
  return <AreaView />
}
