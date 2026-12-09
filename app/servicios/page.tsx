import type { Metadata } from "next"
import { ServicesView } from "@/components/services-view"

export const metadata: Metadata = {
  title: "Tours · Cabaña El Ojoche",
  description:
    "Volcanes, kayak, café, petroglifos, Tierra Colorada y scooter con Junior en Balgüe.",
}

export default function ServicesPage() {
  return <ServicesView />
}
