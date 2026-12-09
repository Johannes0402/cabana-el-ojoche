import type { Metadata } from "next"
import { ServicesView } from "@/components/services-view"

export const metadata: Metadata = {
  title: "Tours · Cabaña El Ojoche",
  description:
    "Volcán Concepción, volcán Maderas, kayak, cascada San Ramón y alquiler de scooter con Junior en Balgüe.",
}

export default function ServicesPage() {
  return <ServicesView />
}
