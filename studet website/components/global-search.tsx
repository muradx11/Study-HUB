"use client"

import { useMemo, useState } from "react"
import {
  FileText,
  GraduationCap,
  LinkIcon,
  Search,
  ScrollText,
} from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"

type Result = {
  id: string
  label: string
  sub: string
  href: string
  type: "Note" | "PYQ" | "Syllabus" | "Resource"
}

const typeIcon = {
  Note: FileText,
  PYQ: GraduationCap,
  Syllabus: ScrollText,
}

export function GlobalSearch({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (v: boolean) => void
}) {
  const [query, setQuery] = useState("")

  const results = useMemo<Result[]>(() => {
    const q = query.trim().toLowerCase()
    if (!q) return []
    const out: Result[] = []
    for (const n of notes) {
      if (`${n.title} ${n.subject} ${n.unit}`.toLowerCase().includes(q))
        out.push({ id: n.id, label: n.title, sub: `${n.subject} · ${n.unit}`, href: "#notes", type: "Note" })
    }
    for (const p of pyqs) {
      if (`${p.subject} ${p.year} ${p.exam}`.toLowerCase().includes(q))
        out.push({ id: p.id, label: `${p.subject} (${p.year})`, sub: p.exam, href: "#pyqs", type: "PYQ" })
    }
    return out.slice(0, 12)
  }, [query])

  const go = (href: string) => {
    onOpenChange(false)
    setQuery("")
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="top-24 max-w-xl translate-y-0 gap-0 p-0" showCloseButton={false}>
        <DialogHeader className="sr-only">
          <DialogTitle>Search StudyHub</DialogTitle>
        </DialogHeader>
        <div className="flex items-center gap-3 border-b border-border px-4">
          <Search className="size-4 shrink-0 text-muted-foreground" />
          <Input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search notes, PYQs, syllabus and resources..."
            className="h-12 border-0 bg-transparent px-0 shadow-none focus-visible:ring-0 dark:bg-transparent"
          />
        </div>
        <div className="max-h-80 overflow-y-auto p-2">
          {query && results.length === 0 && (
            <p className="px-3 py-8 text-center text-sm text-muted-foreground">
              No results for &ldquo;{query}&rdquo;
            </p>
          )}
          {!query && (
            <p className="px-3 py-8 text-center text-sm text-muted-foreground">
              Start typing to search across all content.
            </p>
          )}
          {results.map((r) => {
            const Icon = typeIcon[r.type]
            return (
              <button
                key={`${r.type}-${r.id}`}
                onClick={() => go(r.href)}
                className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors hover:bg-accent"
              >
                <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground">
                  <Icon className="size-4" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium">{r.label}</span>
                  <span className="block truncate text-xs text-muted-foreground">{r.sub}</span>
                </span>
                <span className="shrink-0 text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
                  {r.type}
                </span>
              </button>
            )
          })}
        </div>
      </DialogContent>
    </Dialog>
  )
}
