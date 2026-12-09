import type { Metadata } from "next"
import { RequestForm } from "@/components/request-form"

export const metadata: Metadata = {
  title: "Reservar cabaña en Balgüe, Ometepe",
  description:
    "Reserva Cabaña El Ojoche en Balgüe. Junior confirma las noches en persona. Nada queda apartado hasta que él diga que sí.",
}

export default function RequestPage() {
  return <RequestForm />
}
