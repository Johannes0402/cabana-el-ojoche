"use client"

import { usePathname } from "next/navigation"
import { ActionBar } from "@/components/action-bar"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const roomForBar = pathname !== "/solicitud"

  return (
    <>
      <SiteHeader />
      <main id="inhoud" className="flex-1">
        {children}
      </main>
      <SiteFooter className={roomForBar ? "pb-24" : undefined} />
      <ActionBar />
    </>
  )
}
