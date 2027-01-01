"use client";

import * as React from "react";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { UILanguage } from "@/lib/schema";
import { getUIStrings } from "@/lib/i18n/ui";

interface RenameCVDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialTitle: string;
  uiLanguage: UILanguage;
  onSave: (title: string) => Promise<void> | void;
}

export function RenameCVDialog({
  open,
  onOpenChange,
  initialTitle,
  uiLanguage,
  onSave,
}: RenameCVDialogProps) {
  const t = getUIStrings(uiLanguage);
  const [title, setTitle] = React.useState(initialTitle);

  React.useEffect(() => {
    if (open) setTitle(initialTitle);
  }, [open, initialTitle]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;
    await onSave(trimmed);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-sm">
        <DialogHeader>
          <DialogTitle>{t.renameDialog.title}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-1">
          <div className="space-y-1.5">
            <Label htmlFor="rename-cv-input">{t.renameDialog.label}</Label>
            <Input
              id="rename-cv-input"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              autoFocus
            />
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              {t.renameDialog.cancel}
            </Button>
            <Button type="submit" disabled={!title.trim()}>
              {t.renameDialog.save}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
