"use client"

import { Menu, Search, Bell } from "lucide-react"

type TopbarProps = {
  onMenuClick: () => void
  onSearchClick: () => void
  activeSubject: string | null
}

export function DashboardTopbar({
  onMenuClick,
  onSearchClick,
  activeSubject,
}: TopbarProps) {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-border bg-background/80 px-4 backdrop-blur-md lg:px-8">
      <button
        onClick={onMenuClick}
        aria-label="Open menu"
        className="rounded-md p-2 text-muted-foreground hover:bg-muted lg:hidden"
      >
        <Menu className="size-5" />
      </button>

      <div className="hidden flex-col lg:flex">
        <span className="text-sm font-semibold leading-tight">
          {activeSubject ?? "Dashboard"}
        </span>
        <span className="text-xs text-muted-foreground">
          {activeSubject
            ? "Filtered view"
            : "Your study workspace"}
        </span>
      </div>

      {/* Search */}
      <button
        onClick={onSearchClick}
        className="ml-auto flex h-9 w-full max-w-md items-center gap-2 rounded-lg border border-border bg-muted/50 px-3 text-sm text-muted-foreground transition-colors hover:bg-muted lg:ml-0"
      >
        <Search className="size-4" />
        <span className="truncate">Search notes, papers, subjects…</span>
        <kbd className="ml-auto hidden shrink-0 rounded border border-border bg-background px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground sm:inline-block">
          ⌘K
        </kbd>
      </button>

      <div className="ml-auto flex items-center gap-1 lg:ml-4">
        <button
          aria-label="Notifications"
          className="relative rounded-md p-2 text-muted-foreground hover:bg-muted"
        >
          <Bell className="size-5" />
          <span className="absolute right-1.5 top-1.5 size-2 rounded-full bg-primary ring-2 ring-background" />
        </button>
        <span className="ml-1 flex size-9 items-center justify-center rounded-full bg-secondary text-sm font-semibold text-secondary-foreground">
          AS
        </span>
      </div>
    </header>
  )
}
