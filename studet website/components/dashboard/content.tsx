"use client"

import { useMemo } from "react"
import {
  FileText,
  FileStack,
  Download,
  Clock,
  ArrowUpRight,
  Layers,
} from "lucide-react"
import { toast } from "sonner"
import { cn } from "@/lib/utils"
import { PdfPreview } from "@/components/pdf-preview"
import {
  notes,
  pyqs,
  type Note,
  type Pyq,
} from "@/lib/data"

function fmtDate(d: string) {
  return new Date(d).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  })
}

function daysAgo(d: string) {
  const diff = Math.round(
    (new Date("2026-06-17").getTime() - new Date(d).getTime()) / 86400000,
  )
  if (diff <= 0) return "Today"
  if (diff === 1) return "Yesterday"
  if (diff < 7) return `${diff}d ago`
  return `${Math.floor(diff / 7)}w ago`
}
type Props = {
  activeSubject: string | null
}

export function DashboardContent({ activeSubject }: Props) {
  const filteredNotes = useMemo(
    () =>
      [...notes]
        .filter((n) => !activeSubject || n.subject === activeSubject)
        .sort(
          (a, b) =>
            new Date(b.updated).getTime() - new Date(a.updated).getTime(),
        ),
    [activeSubject],
  )

  const filteredPyqs = useMemo(
    () =>
      [...pyqs]
        .filter((p) => !activeSubject || p.subject === activeSubject)
        .sort((a, b) => b.year - a.year),
    [activeSubject],
  )

  const recentUploads = useMemo(() => {
    const noteItems = notes.map((n) => ({
      kind: "note" as const,
      date: n.updated,
      data: n,
    }))
    return noteItems
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, 4)
  }, [])

  const semesters = [1, 2, 3, 4, 5, 6, 7, 8]

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 lg:px-8 lg:py-8">
      {/* Greeting */}
      <section id="overview" className="scroll-mt-20">
        <h1 className="text-2xl font-semibold tracking-tight text-balance">
          Welcome back, Aarav
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {activeSubject
            ? `Showing materials for ${activeSubject}.`
            : "Here's what's new across your subjects today."}
        </p>
      </section>

      {/* Recent uploads strip */}
      <section className="mt-6">
        <div className="flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-sm font-semibold">
            <Clock className="size-4 text-primary" />
            Recent Uploads
          </h2>
          <a
            href="#notes"
            className="text-xs font-medium text-primary hover:underline"
          >
            View all
          </a>
        </div>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {recentUploads.map(({ data }) => (
            <PdfPreview
              key={data.id}
              title={data.title}
              subtitle={`${data.subject} · ${data.unit}`}
              meta={`${data.pages} pages · ${data.sizeMb} MB`}
              onDownload={() => toast.success(`Downloading "${data.title}"`)}
              trigger={
                <button className="group flex h-full flex-col rounded-xl border border-border bg-card p-4 text-left transition-all hover:border-primary/40 hover:shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <FileText className="size-4" />
                    </span>
                    <span className="text-[11px] font-medium text-muted-foreground">
                      {daysAgo(data.updated)}
                    </span>
                  </div>
                  <p className="mt-3 line-clamp-2 text-sm font-medium leading-snug text-balance">
                    {data.title}
                  </p>
                  <p className="mt-auto pt-2 text-xs text-muted-foreground">
                    {data.subject}
                  </p>
                </button>
              }
            />
          ))}
        </div>
      </section>

      {/* Two-column: notes + side rail */}
      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        {/* Notes list */}
        <section id="notes" className="scroll-mt-20 lg:col-span-2">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-sm font-semibold">
              <FileText className="size-4 text-primary" />
              Notes
              <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-normal text-muted-foreground">
                {filteredNotes.length}
              </span>
            </h2>
          </div>

          <div className="mt-3 overflow-hidden rounded-xl border border-border bg-card">
            {filteredNotes.length === 0 && (
              <p className="px-4 py-10 text-center text-sm text-muted-foreground">
                No notes for this subject yet.
              </p>
            )}
            {filteredNotes.map((n, i) => (
              <NoteRow key={n.id} note={n} last={i === filteredNotes.length - 1} />
            ))}
          </div>
        </section>

        {/* Side rail: PYQs + announcements */}
        <div className="flex flex-col gap-6">
          {/* PYQs */}
          <section id="pyqs" className="scroll-mt-20">
            <h2 className="flex items-center gap-2 text-sm font-semibold">
              <FileStack className="size-4 text-primary" />
              Previous Papers
            </h2>
            <div className="mt-3 overflow-hidden rounded-xl border border-border bg-card">
              {filteredPyqs.slice(0, 6).map((p, i) => (
                <PyqRow
                  key={p.id}
                  pyq={p}
                  last={i === filteredPyqs.slice(0, 6).length - 1}
                />
              ))}
              {filteredPyqs.length === 0 && (
                <p className="px-4 py-8 text-center text-sm text-muted-foreground">
                  No papers found.
                </p>
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
function NoteRow({ note, last }: { note: Note; last: boolean }) {
  return (
    <PdfPreview
      title={note.title}
      subtitle={`${note.subject} · ${note.unit}`}
      meta={`${note.pages} pages · ${note.sizeMb} MB`}
      onDownload={() => toast.success(`Downloading "${note.title}"`)}
      trigger={
        <button
          className={cn(
            "group flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-muted/50",
            !last && "border-b border-border",
          )}
        >
          <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <FileText className="size-4" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">{note.title}</p>
            <p className="truncate text-xs text-muted-foreground">
              {note.subject} · {note.unit} · {note.pages} pages
            </p>
          </div>
          <span className="hidden shrink-0 text-xs text-muted-foreground sm:block">
            {daysAgo(note.updated)}
          </span>
          <span className="flex size-8 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors group-hover:bg-background group-hover:text-primary">
            <Download className="size-4" />
          </span>
        </button>
      }
    />
  )
}

function PyqRow({ pyq, last }: { pyq: Pyq; last: boolean }) {
  return (
    <PdfPreview
      title={`${pyq.subject} — ${pyq.year}`}
      subtitle={`${pyq.exam} · Semester ${pyq.semester}`}
      meta={`${pyq.sizeMb} MB`}
      onDownload={() =>
        toast.success(`Downloading ${pyq.subject} ${pyq.year} paper`)
      }
      trigger={
        <button
          className={cn(
            "group flex w-full items-center gap-3 px-4 py-2.5 text-left transition-colors hover:bg-muted/50",
            !last && "border-b border-border",
          )}
        >
          <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-secondary font-mono text-[11px] font-semibold text-secondary-foreground">
            {String(pyq.year).slice(2)}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">{pyq.subject}</p>
            <p className="truncate text-xs text-muted-foreground">
              {pyq.exam}
            </p>
          </div>
          <Download className="size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" />
        </button>
      }
    />
  )
}