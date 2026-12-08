import type { Metadata } from "next"
import { RequestForm } from "@/components/request-form"

export const metadata: Metadata = {
  title: "Solicitud · Cabaña El Ojoche",
  description:
    "Pide una estadía en Cabaña El Ojoche. Junior confirma las noches en persona.",
}

export default function RequestPage() {
  return <RequestForm />
}
