"use client"

import { Download, FileText } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"

type PdfPreviewProps = {
  title: string
  subtitle?: string
  meta?: string
  trigger: React.ReactNode
  onDownload?: () => void
}

export function PdfPreview({
  title,
  subtitle,
  meta,
  trigger,
  onDownload,
}: PdfPreviewProps) {
  return (
    <Dialog>
      <DialogTrigger render={trigger as React.ReactElement} />
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="pr-6 text-balance">{title}</DialogTitle>
          {subtitle && <DialogDescription>{subtitle}</DialogDescription>}
        </DialogHeader>

        {/* Mock paper preview */}
        <div className="rounded-xl border border-border bg-muted/40 p-4">
          <div className="mx-auto aspect-[3/4] w-full max-w-sm overflow-hidden rounded-lg border border-border bg-card shadow-sm">
            <div className="flex h-full flex-col gap-3 p-6">
              <div className="flex items-center gap-2 text-primary">
                <FileText className="size-5" />
                <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  Preview
                </span>
              </div>
              <div className="h-3 w-3/4 rounded bg-foreground/15" />
              <div className="h-2.5 w-full rounded bg-foreground/10" />
              <div className="h-2.5 w-5/6 rounded bg-foreground/10" />
              <div className="mt-2 h-2.5 w-full rounded bg-foreground/10" />
              <div className="h-2.5 w-2/3 rounded bg-foreground/10" />
              <div className="mt-auto h-2 w-1/3 rounded bg-foreground/10" />
            </div>
          </div>
          {meta && (
            <p className="mt-3 text-center text-xs text-muted-foreground">{meta}</p>
          )}
        </div>

        <div className="flex justify-end">
          <Button onClick={onDownload} className="h-9 gap-2 px-4">
            <Download className="size-4" />
            Download PDF
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
