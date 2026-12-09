import type { Metadata } from "next"
import { ServicesView } from "@/components/services-view"

export const metadata: Metadata = {
  title: "Tours en Ometepe · Volcán Concepción y scooter",
  description:
    "Tours desde Balgüe: volcán Concepción, Maderas, kayak, café, petroglifos y alquiler de scooter con Junior.",
}

export default function ServicesPage() {
  return <ServicesView />
}
