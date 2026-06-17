"use client"

import { useState } from "react"
import {
  BookOpen,
  GraduationCap,
  LayoutDashboard,
  FileStack,
  ScrollText,
  Library,
  ChevronRight,
  X,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { subjects } from "@/lib/data"

const navItems = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "notes", label: "Notes", icon: BookOpen },
  { id: "pyqs", label: "Previous Papers", icon: FileStack },
  { id: "syllabus", label: "Syllabus", icon: ScrollText },
]

type SidebarProps = {
  activeSubject: string | null
  onSelectSubject: (s: string | null) => void
  open: boolean
  onClose: () => void
}

export function DashboardSidebar({
  activeSubject,
  onSelectSubject,
  open,
  onClose,
}: SidebarProps) {
  // group subjects by semester
  const bySem = subjects.reduce<Record<number, typeof subjects>>((acc, s) => {
    ;(acc[s.semester] ||= []).push(s)
    return acc
  }, {})
  const semesters = Object.keys(bySem)
    .map(Number)
    .sort((a, b) => a - b)

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <button
          aria-label="Close menu"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-foreground/30 backdrop-blur-sm lg:hidden"
        />
      )}

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-border bg-sidebar text-sidebar-foreground transition-transform duration-200 lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full",
        )}
      >
        {/* Brand */}
        <div className="flex h-16 items-center justify-between gap-2 border-b border-border px-5">
          <a href="#overview" className="flex items-center gap-2.5">
            <span className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <GraduationCap className="size-5" />
            </span>
            <span className="text-base font-semibold tracking-tight">
              StudyHub
            </span>
          </a>
          <button
            onClick={onClose}
            aria-label="Close menu"
            className="rounded-md p-1.5 text-muted-foreground hover:bg-sidebar-accent lg:hidden"
          >
            <X className="size-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4">
          {/* Primary nav */}
          <ul className="flex flex-col gap-0.5">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={onClose}
                  className="group flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-sidebar-foreground/80 transition-colors hover:bg-sidebar-accent hover:text-sidebar-foreground"
                >
                  <item.icon className="size-4 text-muted-foreground group-hover:text-foreground" />
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Subjects */}
          <div className="mt-6">
            <div className="flex items-center justify-between px-3 pb-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Subjects
              </span>
              {activeSubject && (
                <button
                  onClick={() => onSelectSubject(null)}
                  className="text-xs font-medium text-primary hover:underline"
                >
                  Clear
                </button>
              )}
            </div>

            <div className="flex flex-col gap-3">
              {semesters.map((sem) => (
                <div key={sem}>
                  <p className="px-3 pb-1 text-[11px] font-medium uppercase tracking-wide text-muted-foreground/70">
                    Semester {sem}
                  </p>
                  <ul className="flex flex-col gap-0.5">
                    {bySem[sem].map((s) => {
                      const active = activeSubject === s.name
                      return (
                        <li key={s.id}>
                          <button
                            onClick={() =>
                              onSelectSubject(active ? null : s.name)
                            }
                            className={cn(
                              "group flex w-full items-center justify-between gap-2 rounded-md px-3 py-1.5 text-left text-sm transition-colors",
                              active
                                ? "bg-primary/10 font-medium text-primary"
                                : "text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-foreground",
                            )}
                          >
                            <span className="flex items-center gap-2 truncate">
                              <span
                                className={cn(
                                  "size-1.5 shrink-0 rounded-full",
                                  active ? "bg-primary" : "bg-muted-foreground/40",
                                )}
                              />
                              <span className="truncate">{s.name}</span>
                            </span>
                            <span className="shrink-0 font-mono text-[10px] text-muted-foreground">
                              {s.code}
                            </span>
                          </button>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </nav>
      </aside>
    </>
  )
}

export { navItems }
