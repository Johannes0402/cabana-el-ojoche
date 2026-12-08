import type { Metadata } from "next"
import { Fraunces, Outfit } from "next/font/google"
import { LanguageProvider } from "@/components/language"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import "./globals.css"

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
})

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
})

export const metadata: Metadata = {
  title: "Cabaña El Ojoche · Balgüe, Ometepe",
  description:
    "Una cabaña para dos en Balgüe, Isla de Ometepe. Cocina, jardín y porche. Pide la estadía directo con Junior.",
  openGraph: {
    title: "Cabaña El Ojoche",
    description:
      "Madera, bambú y un jardín de bananos en Balgüe, entre los volcanes de Ometepe.",
    images: [
      {
        url: "/photos/01-cabana.jpg",
        width: 684,
        height: 900,
        alt: "Cabaña El Ojoche in Balgüe",
      },
    ],
  },
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${outfit.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <LanguageProvider>
          <SiteHeader />
          <main id="inhoud" className="flex-1">
            {children}
          </main>
          <SiteFooter />
        </LanguageProvider>
      </body>
    </html>
  )
}
