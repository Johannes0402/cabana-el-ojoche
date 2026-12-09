import type { Metadata } from "next"
import { AreaView } from "@/components/area-view"

export const metadata: Metadata = {
  title: "Balgüe, Isla de Ometepe · Volcán Maderas",
  description:
    "Balgüe al pie del volcán Maderas: el lago, la laguna del cráter, Santo Domingo y el camino a Cabaña El Ojoche.",
}

export default function AreaPage() {
  return <AreaView />
}
