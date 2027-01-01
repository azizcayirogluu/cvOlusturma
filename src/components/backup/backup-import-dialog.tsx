"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import type { UILanguage } from "@/lib/schema";
import type { BackupImportPreview } from "@/lib/db";
import { getUIStrings } from "@/lib/i18n/ui";

interface BackupImportDialogProps {
  open: boolean;
  preview: BackupImportPreview | null;
  busy: boolean;
  uiLanguage: UILanguage;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
}

export function BackupImportDialog({
  open,
  preview,
  busy,
  uiLanguage,
  onOpenChange,
  onConfirm,
}: BackupImportDialogProps) {
  const t = getUIStrings(uiLanguage).settings.backupDialog;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{t.title}</DialogTitle>
          <DialogDescription>{t.description}</DialogDescription>
        </DialogHeader>
        {preview && (
          <ul className="space-y-2 rounded-lg border border-border bg-muted/30 p-4 text-sm text-foreground">
            <li>{t.cvCount(preview.cvCount)}</li>
            <li>{preview.settingsIncluded ? t.settingsIncluded : t.settingsMissing}</li>
            {preview.conflicts > 0 && <li>{t.conflicts(preview.conflicts)}</li>}
          </ul>
        )}
        <DialogFooter>
          <Button type="button" variant="outline" disabled={busy} onClick={() => onOpenChange(false)}>
            {t.cancel}
          </Button>
          <Button type="button" disabled={busy || !preview} onClick={onConfirm}>
            {busy ? t.busy : t.confirm}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
