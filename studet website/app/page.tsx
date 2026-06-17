"use client"

import { useEffect, useState } from "react"
import { Toaster } from "@/components/ui/sonner"
import { GlobalSearch } from "@/components/global-search"
import { DashboardSidebar } from "@/components/dashboard/sidebar"
import { DashboardTopbar } from "@/components/dashboard/topbar"
import { DashboardContent } from "@/components/dashboard/content"

export default function HomePage() {
  const [searchOpen, setSearchOpen] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [activeSubject, setActiveSubject] = useState<string | null>(null)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement
      const typing =
        target.tagName === "INPUT" || target.tagName === "TEXTAREA"
      if (e.key === "/" && !typing) {
        e.preventDefault()
        setSearchOpen(true)
      }
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setSearchOpen(true)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  return (
    <div className="min-h-screen bg-background">
      <DashboardSidebar
        activeSubject={activeSubject}
        onSelectSubject={(s) => {
          setActiveSubject(s)
          setSidebarOpen(false)
        }}
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="lg:pl-72">
        <DashboardTopbar
          onMenuClick={() => setSidebarOpen(true)}
          onSearchClick={() => setSearchOpen(true)}
          activeSubject={activeSubject}
        />
        <main>
          <DashboardContent activeSubject={activeSubject} />
        </main>
      </div>

      <GlobalSearch open={searchOpen} onOpenChange={setSearchOpen} />
      <Toaster position="bottom-right" />
    </div>
  )
}
