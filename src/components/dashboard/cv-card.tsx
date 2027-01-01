"use client";

import * as React from "react";
import Link from "next/link";
import {
  Copy,
  Download,
  Eye,
  FileCode2,
  MoreHorizontal,
  PenLine,
  Trash2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { CVPreviewRenderer } from "@/components/cv-preview/cv-preview-renderer";
import type { CVRecord, UILanguage } from "@/lib/schema";
import { getCVCompletionScore } from "@/lib/schema";
import { getTemplateMeta } from "@/lib/templates";
import { formatRelativeDate } from "@/lib/date-utils";
import { getUIStrings } from "@/lib/i18n/ui";

interface CVCardProps {
  cv: CVRecord;
  uiLanguage: UILanguage;
  onPreview: (cv: CVRecord) => void;
  onDownloadPdf: (cv: CVRecord) => void;
  onRename: (cv: CVRecord) => void;
  onDuplicate: (cv: CVRecord) => void;
  onExportJson: (cv: CVRecord) => void;
  onDelete: (cv: CVRecord) => void;
}

export const CVCard = React.memo(function CVCard({
  cv,
  uiLanguage,
  onPreview,
  onDownloadPdf,
  onRename,
  onDuplicate,
  onExportJson,
  onDelete,
}: CVCardProps) {
  const isTr = uiLanguage === "tr";
  const t = getUIStrings(uiLanguage);
  const meta = getTemplateMeta(cv.templateId);
  const completion = getCVCompletionScore(cv);
  const [confirmDeleteOpen, setConfirmDeleteOpen] = React.useState(false);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card shadow-[0_1px_2px_rgba(18,43,69,0.04)] transition-all duration-200 hover:border-brand-teal/45 hover:shadow-[0_10px_28px_rgba(18,43,69,0.08)] dark:hover:shadow-[0_10px_28px_rgba(0,0,0,0.35)]">
      {/* Real A4 Preview Thumbnail Stage */}
      <div className="relative flex h-[220px] items-start justify-center overflow-hidden border-b border-border/80 bg-muted/45 px-4 pt-4 dark:bg-background/70">
        <div
          className="relative w-[178px] shrink-0 overflow-hidden rounded-t-[3px] border border-border/80 border-b-0 bg-white shadow-[0_6px_22px_rgba(18,43,69,0.12)]"
          style={{ aspectRatio: "210 / 242" }}
        >
          <div
            className="pointer-events-none absolute left-0 top-0 origin-top-left select-none"
            style={{
              width: "794px",
              transform: "scale(0.224)",
            }}
          >
            <CVPreviewRenderer cv={cv} />
          </div>
        </div>

        {/* Language badge top-left */}
        <span className="absolute left-3 top-3 inline-flex items-center rounded-md border border-border/90 bg-card/95 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-primary shadow-sm backdrop-blur-sm">
          {cv.language === "tr" ? "TR" : "EN"}
        </span>

        {/* Subtle preview trigger top-right */}
        <Button
          type="button"
          variant="outline"
          size="icon"
          className="absolute right-3 top-3 h-8 w-8 rounded-lg bg-card/95 shadow-sm backdrop-blur-sm opacity-100 sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100 transition-opacity"
          onClick={() => onPreview(cv)}
          aria-label={`${t.dashboard.actions.preview}: ${cv.title}`}
          title={t.dashboard.actions.preview}
        >
          <Eye className="h-3.5 w-3.5 text-primary" />
        </Button>

        {/* Bottom fade into card body */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-muted/80 to-transparent dark:from-background/90" />
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            <h3 className="truncate text-[15px] font-semibold text-foreground leading-snug">
              {cv.title}
            </h3>
            <p className="mt-1 text-xs text-muted-foreground">
              {t.dashboard.lastEdited} {formatRelativeDate(cv.updatedAt, uiLanguage)}
            </p>
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 shrink-0 rounded-lg text-muted-foreground hover:text-foreground"
                aria-label={`${cv.title}: ${isTr ? "Diğer işlemler" : "More actions"}`}
              >
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuItem onClick={() => onRename(cv)}>
                <PenLine />
                {t.dashboard.actions.rename}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onDuplicate(cv)}>
                <Copy />
                {t.dashboard.actions.duplicate}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onPreview(cv)}>
                <Eye />
                {t.dashboard.actions.preview}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onExportJson(cv)}>
                <FileCode2 />
                {t.dashboard.actions.exportJson}
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={() => setConfirmDeleteOpen(true)}
                className="text-destructive focus:text-destructive"
              >
                <Trash2 />
                {t.dashboard.actions.delete}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Metadata + Completion */}
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <Badge variant="blue" className="text-[11px] font-medium">
              {meta.name}
            </Badge>
            <span className="text-xs font-semibold tabular-nums text-foreground/80">
              {completion}%
            </span>
          </div>

          <div
            className="h-1.5 w-full overflow-hidden rounded-full bg-secondary"
            role="progressbar"
            aria-label={`${t.dashboard.completion}: ${completion}%`}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={completion}
          >
            <div
              className="h-full rounded-full bg-brand-teal transition-all duration-300"
              style={{ width: `${completion}%` }}
            />
          </div>
        </div>

        {/* Clear Separate Actions */}
        <div className="mt-auto flex items-center gap-2 border-t border-border/70 pt-3">
          <Button asChild size="sm" className="flex-1 h-9">
            <Link href={`/cv/${cv.id}`}>
              <PenLine className="h-3.5 w-3.5" />
              <span>{t.dashboard.actions.edit}</span>
            </Link>
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="flex-1 h-9"
            onClick={() => onDownloadPdf(cv)}
            aria-label={`${t.dashboard.actions.downloadPdf}: ${cv.title}`}
          >
            <Download className="h-3.5 w-3.5 text-brand-teal" />
            <span>{t.dashboard.actions.downloadPdf}</span>
          </Button>
        </div>
      </div>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={confirmDeleteOpen} onOpenChange={setConfirmDeleteOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {isTr ? "CV silinsin mi?" : "Delete this CV?"}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {isTr
                ? `"${cv.title}" özgeçmişi yerel depodan kaldırılacak. Silme sonrasında kısa süre içinde geri alabilirsiniz.`
                : `"${cv.title}" will be removed from local storage. You can undo shortly after deleting.`}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{t.common.cancel}</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                setConfirmDeleteOpen(false);
                onDelete(cv);
              }}
            >
              {t.dashboard.actions.delete}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </article>
  );
});
