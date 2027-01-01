"use client";

import * as React from "react";
import Link from "next/link";
import { PenLine } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { PreviewPane } from "@/components/editor/preview-pane";
import { PDFDownloadButton } from "@/components/pdf/pdf-download-button";
import type { CVRecord, UILanguage } from "@/lib/schema";
import { getUIStrings } from "@/lib/i18n/ui";

interface PreviewCVDialogProps {
  cv: CVRecord | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  uiLanguage: UILanguage;
}

export function PreviewCVDialog({
  cv,
  open,
  onOpenChange,
  uiLanguage,
}: PreviewCVDialogProps) {
  const t = getUIStrings(uiLanguage);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-5xl h-[88dvh] max-h-[calc(100dvh-2rem)] p-0 flex flex-col gap-0 overflow-hidden">
        <div className="h-0.5 w-full bg-primary shrink-0" />
        <DialogHeader className="flex-row items-center justify-between border-b border-border bg-card px-5 py-3.5 pr-12 shrink-0">
          <DialogTitle className="truncate text-sm font-semibold">
            {cv?.title ?? t.previewDialog.title}
          </DialogTitle>
          {cv && (
            <div className="flex items-center gap-2 shrink-0">
              <Button asChild size="sm" variant="outline" className="h-8">
                <Link href={`/cv/${cv.id}`}>
                  <PenLine className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">{t.previewDialog.edit}</span>
                </Link>
              </Button>
              <PDFDownloadButton
                cv={cv}
                uiLanguage={uiLanguage}
                size="sm"
                className="h-8"
                label={t.previewDialog.downloadPdf}
              />
            </div>
          )}
        </DialogHeader>
        <div className="flex-1 min-h-0 overflow-hidden">
          {cv && <PreviewPane cv={cv} uiLanguage={uiLanguage} />}
        </div>
      </DialogContent>
    </Dialog>
  );
}
