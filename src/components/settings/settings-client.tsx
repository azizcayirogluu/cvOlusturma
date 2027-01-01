"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import {
  CheckCircle2,
  Database,
  Download,
  Globe2,
  HardDrive,
  Monitor,
  Moon,
  ShieldCheck,
  Sun,
  Trash2,
  Upload,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/layout/app-shell";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useSettingsStore } from "@/store/settings-store";
import { useCVStore } from "@/store/cv-store";
import {
  clearAllLocalData,
  estimateStorageSizeBytes,
  exportAllData,
  importBackupJson,
} from "@/lib/db";
import { getUIStrings } from "@/lib/i18n/ui";
import { cn, downloadBlob, formatBytes } from "@/lib/utils";
import type { CVLanguage, ThemePreference, UILanguage } from "@/lib/schema";
import { BackupImportDialog } from "@/components/backup/backup-import-dialog";
import { inspectBackupJson, MAX_BACKUP_BYTES } from "@/lib/db";
import type { BackupImportPreview } from "@/lib/db";

export function SettingsClient() {
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const { setTheme } = useTheme();

  const settings = useSettingsStore((s) => s.settings);
  const setUILanguage = useSettingsStore((s) => s.setUILanguage);
  const setDefaultCVLanguage = useSettingsStore((s) => s.setDefaultCVLanguage);
  const setThemePreference = useSettingsStore((s) => s.setThemePreference);
  const resetSettings = useSettingsStore((s) => s.reset);
  const loadList = useCVStore((s) => s.loadList);
  const cvs = useCVStore((s) => s.cvs);

  const [storageBytes, setStorageBytes] = React.useState(0);
  const [pendingImport, setPendingImport] = React.useState<{
    raw: string;
    preview: BackupImportPreview;
  } | null>(null);
  const [importing, setImporting] = React.useState(false);
  const t = getUIStrings(settings.uiLanguage);

  const refreshStats = React.useCallback(async () => {
    try {
      await loadList();
      const bytes = await estimateStorageSizeBytes();
      setStorageBytes(bytes);
    } catch {
      toast.error(t.settings.saveError);
    }
  }, [loadList, t.settings.saveError]);

  React.useEffect(() => {
    void refreshStats();
  }, [refreshStats]);

  const handleThemeSelect = (pref: ThemePreference) => {
    const previous = settings.theme;
    setTheme(pref);
    void setThemePreference(pref).then((saved) => {
      if (!saved) {
        setTheme(previous);
        toast.error(t.settings.saveError);
      }
    });
  };

  const handleExportAll = async () => {
    try {
      const payload = await exportAllData();
      const blob = new Blob([JSON.stringify(payload, null, 2)], {
        type: "application/json",
      });
      const stamp = new Date().toISOString().slice(0, 10);
      downloadBlob(blob, `kariyol-backup-${stamp}.json`);
      toast.success(t.settings.exportedToast);
    } catch {
      toast.error(t.settings.saveError);
    }
  };

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    try {
      if (file.size > MAX_BACKUP_BYTES) throw new Error("IMPORT_LIMIT_EXCEEDED");
      const text = await file.text();
      const preview = await inspectBackupJson(text);
      setPendingImport({ raw: text, preview });
    } catch (error) {
      const code = error instanceof Error ? error.message : "INVALID_SCHEMA";
      toast.error(
        code === "UNSUPPORTED_VERSION"
          ? t.settings.backupImportErrors.version
          : code === "IMPORT_LIMIT_EXCEEDED"
            ? t.settings.backupImportErrors.limit
            : t.settings.backupImportErrors.invalid
      );
    }
  };

  const confirmImport = async () => {
    if (!pendingImport) return;
    setImporting(true);
    try {
      const result = await importBackupJson(pendingImport.raw);
      await refreshStats();
      if (result.settingsRestored) await useSettingsStore.getState().hydrate();
      setPendingImport(null);
      toast.success(t.dashboard.importedToast(result.importedCount));
    } catch {
      toast.error(t.settings.backupImportErrors.invalid);
    } finally {
      setImporting(false);
    }
  };

  const persistPreference = async (save: () => Promise<boolean>) => {
    if (!(await save())) toast.error(t.settings.saveError);
  };

  const handleClearAll = async () => {
    try {
      await clearAllLocalData();
      resetSettings();
      setTheme("system");
      window.localStorage.removeItem("theme");
      await refreshStats();
      toast.success(t.settings.clearedToast);
    } catch {
      toast.error(t.settings.saveError);
    }
  };

  return (
    <AppShell>
      <div className="cvora-hero-surface border-b border-border/60">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 py-6 sm:py-7 space-y-1.5">
          <h1 className="font-display text-2xl sm:text-[28px] font-bold tracking-tight text-foreground">
            {t.settings.title}
          </h1>
          <p className="text-sm text-muted-foreground">{t.settings.subtitle}</p>
        </div>
      </div>

      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
        <input
          ref={fileInputRef}
          type="file"
          accept="application/json,.json"
          className="hidden"
          onChange={handleImport}
        />

        {/* Balanced 2-Column SaaS Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Appearance & Language */}
          <section className="lg:col-span-7 cvora-card overflow-hidden">
            <div className="flex items-center gap-3 border-b border-border px-5 py-4 bg-muted/25">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-blue-soft text-brand-blue">
                <Globe2 className="h-4 w-4" />
              </span>
              <div>
                <h2 className="text-sm font-semibold text-foreground">
                  {t.settings.preferencesTitle}
                </h2>
                <p className="text-xs text-muted-foreground">
                  {t.settings.preferencesDesc}
                </p>
              </div>
            </div>

            <div className="divide-y divide-border">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-5">
                <div className="space-y-0.5">
                  <p className="text-sm font-medium text-foreground">
                    {t.settings.uiLanguage}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {t.settings.uiLanguageDesc}
                  </p>
                </div>
                <div className="inline-flex rounded-lg border border-border bg-muted/50 p-1 shrink-0">
                  {(["tr", "en"] as UILanguage[]).map((lang) => (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => void persistPreference(() => setUILanguage(lang))}
                      className={cn(
                        "rounded-md px-3.5 py-1.5 text-xs font-semibold transition-all",
                        settings.uiLanguage === lang
                          ? "bg-primary text-primary-foreground shadow-sm"
                          : "text-muted-foreground hover:text-foreground"
                      )}
                    >
                      {lang === "tr" ? t.common.tr : t.common.en}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-5">
                <div className="space-y-0.5">
                  <p className="text-sm font-medium text-foreground">
                    {t.settings.defaultCVLanguage}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {t.settings.defaultCVLanguageDesc}
                  </p>
                </div>
                <div className="inline-flex rounded-lg border border-border bg-muted/50 p-1 shrink-0">
                  {(["tr", "en"] as CVLanguage[]).map((lang) => (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => void persistPreference(() => setDefaultCVLanguage(lang))}
                      className={cn(
                        "rounded-md px-3.5 py-1.5 text-xs font-semibold transition-all",
                        settings.defaultCVLanguage === lang
                          ? "bg-primary text-primary-foreground shadow-sm"
                          : "text-muted-foreground hover:text-foreground"
                      )}
                    >
                      {lang === "tr" ? t.common.tr : t.common.en}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-5 space-y-3">
                <div className="space-y-0.5">
                  <p className="text-sm font-medium text-foreground">
                    {t.settings.theme}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {t.settings.themeDesc}
                  </p>
                </div>
                <div className="grid grid-cols-3 gap-2.5">
                  {(
                    [
                      { value: "light", label: t.settings.themeLight, Icon: Sun },
                      { value: "dark", label: t.settings.themeDark, Icon: Moon },
                      { value: "system", label: t.settings.themeSystem, Icon: Monitor },
                    ] as const
                  ).map(({ value, label, Icon }) => {
                    const active = settings.theme === value;
                    return (
                    <button
                        key={value}
                        type="button"
                      onClick={() => handleThemeSelect(value)}
                        className={cn(
                          "flex flex-col items-center gap-1.5 rounded-xl border py-3 px-2 text-xs font-semibold transition-all",
                          active
                            ? "border-brand-teal bg-brand-teal-soft/60 text-primary ring-1 ring-brand-teal/25"
                            : "border-border bg-background/60 text-muted-foreground hover:text-foreground hover:border-foreground/25"
                        )}
                      >
                        <Icon
                          className={cn(
                            "h-4 w-4",
                            active ? "text-brand-teal" : "text-muted-foreground"
                          )}
                        />
                        <span>{label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>

          {/* Right: Data Backup + Privacy Guarantee */}
          <div className="lg:col-span-5 space-y-6">
            <section className="cvora-card overflow-hidden">
              <div className="flex items-center justify-between gap-2 border-b border-border px-5 py-4 bg-muted/25">
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-teal-soft text-brand-teal">
                    <Database className="h-4 w-4" />
                  </span>
                  <div>
                    <h2 className="text-sm font-semibold text-foreground">
                      {t.settings.dataTitle}
                    </h2>
                    <p className="text-[11px] text-muted-foreground">
                      IndexedDB
                    </p>
                  </div>
                </div>
                <Badge variant="outline" className="gap-1 tabular-nums text-[10.5px]">
                  <HardDrive className="h-3 w-3 text-brand-teal" />
                  {formatBytes(storageBytes)}
                </Badge>
              </div>

              <div className="p-5 space-y-3">
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {t.settings.storageStats(cvs.length, formatBytes(storageBytes))}
                </p>
                <div className="grid grid-cols-1 gap-2">
                  <Button
                    variant="outline"
                    className="w-full justify-start"
                    onClick={handleExportAll}
                  >
                    <Download className="h-4 w-4 text-brand-blue" />
                    <span className="truncate">{t.settings.exportAll}</span>
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <Upload className="h-4 w-4 text-brand-teal" />
                    <span className="truncate">{t.settings.importBackup}</span>
                  </Button>
                </div>
              </div>
            </section>

            {/* Privacy Guarantee */}
            <section className="relative overflow-hidden rounded-xl border border-border bg-card p-5 space-y-3">
              <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1 bg-brand-teal/70" />
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-teal-soft text-brand-teal">
                  <ShieldCheck className="h-4 w-4" />
                </span>
                <div>
                  <h2 className="text-sm font-semibold text-foreground">
                    {t.settings.privacyTitle}
                  </h2>
                  <p className="text-xs font-medium text-brand-teal">
                    {t.settings.privacyDesc}
                  </p>
                </div>
              </div>
              <ul className="space-y-2 pt-1">
                {t.settings.privacyPoints.map((point, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 text-xs text-foreground/80 leading-relaxed"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 mt-0.5 shrink-0 text-brand-teal" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>

        {/* Compact Danger Zone */}
        <section className="rounded-2xl border border-destructive/30 bg-destructive/[0.04] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-sm font-semibold text-destructive">
              {t.settings.dangerTitle}
            </h2>
            <p className="text-xs text-muted-foreground">
              {t.settings.dangerDesc}
            </p>
          </div>

          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="destructive" size="sm" className="shrink-0">
                <Trash2 className="h-3.5 w-3.5" />
                {t.settings.clearButton}
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>{t.settings.clearConfirmTitle}</AlertDialogTitle>
                <AlertDialogDescription>
                  {t.settings.clearConfirmDesc}
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>
                  {t.settings.clearConfirmCancel}
                </AlertDialogCancel>
                <AlertDialogAction onClick={handleClearAll}>
                  {t.settings.clearConfirmProceed}
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </section>
      </div>
      <BackupImportDialog
        open={Boolean(pendingImport)}
        preview={pendingImport?.preview ?? null}
        busy={importing}
        uiLanguage={settings.uiLanguage}
        onOpenChange={(open) => {
          if (!open && !importing) setPendingImport(null);
        }}
        onConfirm={() => void confirmImport()}
      />
    </AppShell>
  );
}
