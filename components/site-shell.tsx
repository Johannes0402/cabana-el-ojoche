"use client"

import { usePathname } from "next/navigation"
import { ActionBar } from "@/components/action-bar"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const roomForBar = pathname !== "/reservar"

  return (
    <>
      <SiteHeader />
      <main id="contenido" className="flex-1">
        {children}
      </main>
      <SiteFooter className={roomForBar ? "pb-24" : undefined} />
      <ActionBar />
    </>
  )
}
