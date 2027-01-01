"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpDown,
  FilePlus2,
  FileText,
  Filter,
  Search,
  ShieldCheck,
  Upload,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/layout/app-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CVCard } from "./cv-card";
import { KariyolAISection } from "./kariyol-ai-section";
import { TemplateGallerySection } from "./template-gallery-section";
import { CreateCVDialog, TemplateSchematic } from "./create-cv-dialog";
import { RenameCVDialog } from "./rename-cv-dialog";
import { PreviewCVDialog } from "./preview-cv-dialog";
import { generateAndDownloadCVPdf } from "@/components/pdf/pdf-download-button";
import { useCVStore } from "@/store/cv-store";
import { useSettingsStore } from "@/store/settings-store";
import {
  exportSingleCVPayload,
  importBackupJson,
  inspectBackupJson,
  MAX_BACKUP_BYTES,
} from "@/lib/db";
import type { BackupImportPreview } from "@/lib/db";
import { BackupImportDialog } from "@/components/backup/backup-import-dialog";
import { getUIStrings } from "@/lib/i18n/ui";
import { createSampleCVRecord } from "@/lib/sample-data";
import { getCVCompletionScore } from "@/lib/schema";
import { TEMPLATES } from "@/lib/templates";
import { cn, downloadBlob, safeFilename } from "@/lib/utils";
import type { CVLanguage, CVRecord, TemplateId } from "@/lib/schema";

type SortMode = "updated" | "created" | "name";
type LangFilter = "all" | "tr" | "en";
type TemplateFilter = "all" | TemplateId;
type CompletionFilter = "all" | "complete" | "incomplete";

export function DashboardClient() {
  const router = useRouter();
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const uiLanguage = useSettingsStore((s) => s.settings.uiLanguage);
  const defaultCVLanguage = useSettingsStore((s) => s.settings.defaultCVLanguage);
  const isTr = uiLanguage === "tr";
  const t = getUIStrings(uiLanguage);

  const cvs = useCVStore((s) => s.cvs);
  const listLoaded = useCVStore((s) => s.listLoaded);
  const loadList = useCVStore((s) => s.loadList);
  const createCV = useCVStore((s) => s.createCV);
  const createSample = useCVStore((s) => s.createSample);
  const hydrateSettings = useSettingsStore((s) => s.hydrate);
  const duplicate = useCVStore((s) => s.duplicate);
  const rename = useCVStore((s) => s.rename);
  const remove = useCVStore((s) => s.remove);
  const restore = useCVStore((s) => s.restore);

  const [query, setQuery] = React.useState("");
  const [sortBy, setSortBy] = React.useState<SortMode>("updated");
  const [langFilter, setLangFilter] = React.useState<LangFilter>("all");
  const [templateFilter, setTemplateFilter] = React.useState<TemplateFilter>("all");
  const [completionFilter, setCompletionFilter] = React.useState<CompletionFilter>("all");

  const [createOpen, setCreateOpen] = React.useState(false);
  const [chosenTemplate, setChosenTemplate] = React.useState<TemplateId>("modern-professional");
  const [renameTarget, setRenameTarget] = React.useState<CVRecord | null>(null);
  const [previewTarget, setPreviewTarget] = React.useState<CVRecord | null>(null);
  const [pendingImport, setPendingImport] = React.useState<{
    raw: string;
    preview: BackupImportPreview;
  } | null>(null);
  const [importing, setImporting] = React.useState(false);

  React.useEffect(() => {
    void loadList();
  }, [loadList]);

  React.useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const template = params.get("template") as TemplateId | null;
    const validTemplates: TemplateId[] = TEMPLATES.map((tpl) => tpl.id);
    if (template && validTemplates.includes(template)) {
      setChosenTemplate(template);
      setCreateOpen(true);
    } else if (params.get("create") === "1") {
      setCreateOpen(true);
    }
  }, []);

  const hasActiveFilters =
    Boolean(query.trim()) ||
    langFilter !== "all" ||
    templateFilter !== "all" ||
    completionFilter !== "all";

  const clearAllFilters = React.useCallback(() => {
    setQuery("");
    setLangFilter("all");
    setTemplateFilter("all");
    setCompletionFilter("all");
  }, []);

  const filteredCVs = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = cvs.filter((cv) => {
      if (langFilter !== "all" && cv.language !== langFilter) return false;
      if (templateFilter !== "all" && cv.templateId !== templateFilter) return false;
      if (completionFilter !== "all") {
        const score = getCVCompletionScore(cv);
        if (completionFilter === "complete" && score < 100) return false;
        if (completionFilter === "incomplete" && score >= 100) return false;
      }
      if (q) {
        return (
          cv.title.toLowerCase().includes(q) ||
          cv.data.personal.fullName.toLowerCase().includes(q) ||
          cv.data.personal.jobTitle.toLowerCase().includes(q)
        );
      }
      return true;
    });

    list.sort((a, b) => {
      if (sortBy === "name") return a.title.localeCompare(b.title, uiLanguage);
      if (sortBy === "created") {
        return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      }
      return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
    });
    return list;
  }, [cvs, query, langFilter, templateFilter, completionFilter, sortBy, uiLanguage]);

  const incompleteCV = React.useMemo(
    () => cvs.find((cv) => getCVCompletionScore(cv) < 100) ?? null,
    [cvs]
  );

  const handleCreate = async (values: {
    title: string;
    language: CVLanguage;
    templateId: TemplateId;
    withSample: boolean;
  }) => {
    try {
      const created = await createCV(values);
      router.push(`/cv/${created.id}`);
    } catch {
      toast.error(t.settings.saveError);
    }
  };

  const handleCreateSample = async () => {
    try {
      const created = await createSample(defaultCVLanguage, "modern-professional");
      toast.success(t.dashboard.sampleCreatedToast);
      router.push(`/cv/${created.id}`);
    } catch {
      toast.error(t.settings.saveError);
    }
  };

  const startWithTemplate = React.useCallback((templateId: TemplateId) => {
    setChosenTemplate(templateId);
    setCreateOpen(true);
  }, []);

  const handlePreviewTemplate = React.useCallback(
    (templateId: TemplateId) => {
      setPreviewTarget(createSampleCVRecord(defaultCVLanguage, templateId));
    },
    [defaultCVLanguage]
  );

  const handleAIAction = React.useCallback(
    (mode: "analyze" | "match" | "improve") => {
      const target = cvs[0];
      if (!target) {
        setCreateOpen(true);
        return;
      }
      if (mode === "analyze") router.push(`/cv/${target.id}?ai=analyze`);
      else if (mode === "match") router.push(`/cv/${target.id}?ai=match`);
      else router.push(`/cv/${target.id}?section=summary`);
    },
    [cvs, router]
  );

  const handleDuplicate = React.useCallback(
    async (cv: CVRecord) => {
      try {
        await duplicate(cv.id, t.dashboard.copySuffix);
        toast.success(t.dashboard.duplicatedToast);
      } catch {
        toast.error(t.settings.saveError);
      }
    },
    [duplicate, t.dashboard.copySuffix, t.dashboard.duplicatedToast, t.settings.saveError]
  );

  const handleRenameSave = async (title: string) => {
    if (!renameTarget) return;
    try {
      await rename(renameTarget.id, title);
      toast.success(t.dashboard.renamedToast);
    } catch {
      toast.error(t.settings.saveError);
    }
  };

  const handleDelete = React.useCallback(
    async (cv: CVRecord) => {
      try {
        const snapshot = await remove(cv.id);
        if (!snapshot) return;
        toast(t.dashboard.deletedToast, {
          description: snapshot.title,
          action: {
            label: t.dashboard.undo,
            onClick: async () => {
              try {
                await restore(snapshot);
                toast.success(t.dashboard.restoredToast);
              } catch {
                toast.error(t.settings.saveError);
              }
            },
          },
          duration: 6000,
        });
      } catch {
        toast.error(t.settings.saveError);
      }
    },
    [remove, restore, t.dashboard.deletedToast, t.dashboard.restoredToast, t.dashboard.undo, t.settings.saveError]
  );

  const handleExportJson = React.useCallback((cv: CVRecord) => {
    const payload = exportSingleCVPayload(cv);
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json",
    });
    downloadBlob(blob, safeFilename(cv.title, "json"));
  }, []);

  const handleDownloadPdf = React.useCallback(
    async (cv: CVRecord) => {
      try {
        await generateAndDownloadCVPdf(cv);
        toast.success(t.editor.pdfReadyToast);
      } catch {
        toast.error(t.editor.pdfErrorToast);
      }
    },
    [t.editor.pdfErrorToast, t.editor.pdfReadyToast]
  );

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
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
      await loadList();
      if (result.settingsRestored) await hydrateSettings();
      setPendingImport(null);
      toast.success(t.dashboard.importedToast(result.importedCount));
    } catch {
      toast.error(t.settings.backupImportErrors.invalid);
    } finally {
      setImporting(false);
    }
  };

  return (
    <AppShell>
      {/* Compact Hero Header */}
      <div className="border-b border-border/70 bg-card/65">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 py-5 sm:py-6">
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            className="hidden"
            onChange={handleImportFile}
          />

          <motion.div
            initial={prefersReducedMotion ? false : { y: 4 }}
            animate={{ y: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.25 }}
            className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="space-y-1 max-w-2xl">
              <h1 className="font-display text-2xl sm:text-[28px] font-bold tracking-tight text-foreground leading-tight">
                {t.dashboard.title}
              </h1>
              <p className="text-sm sm:text-[15px] leading-relaxed text-muted-foreground">
                {t.dashboard.subtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <Button
                variant="outline"
                size="default"
                onClick={() => fileInputRef.current?.click()}
                className="flex-1 sm:flex-none"
              >
                <Upload className="h-4 w-4 text-muted-foreground" />
                <span>{t.dashboard.importJson}</span>
              </Button>
              <Button
                size="default"
                onClick={() => startWithTemplate("modern-professional")}
                className="flex-1 sm:flex-none"
              >
                <FilePlus2 className="h-4 w-4" />
                <span>{t.dashboard.newCV}</span>
              </Button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8">
        {!listLoaded ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3" role="status" aria-busy="true">
            <span className="sr-only">{isTr ? "CV'ler yükleniyor" : "Loading CVs"}</span>
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="h-[370px] animate-pulse rounded-xl border border-border bg-card/70"
              />
            ))}
          </div>
        ) : cvs.length === 0 ? (
          /* Empty State when user has zero CVs */
          <section className="grid items-center gap-6 rounded-2xl border border-border bg-card p-6 sm:p-8 lg:grid-cols-[1.15fr_0.85fr] shadow-[0_1px_3px_rgba(18,43,69,0.04)]">
            <div className="space-y-4 max-w-lg">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-teal-soft text-brand-teal">
                <FileText className="h-5 w-5" />
              </span>
              <div className="space-y-2">
                <h2 className="font-display text-2xl font-bold tracking-tight text-foreground">
                  {isTr ? "Henüz bir özgeçmişiniz yok." : "You don't have a CV yet."}
                </h2>
                <p className="text-sm sm:text-[15px] leading-relaxed text-muted-foreground">
                  {isTr
                    ? "İlk CV'nizi birkaç adımda oluşturun ve kariyer yolculuğunuza başlayın."
                    : "Create your first CV in a few steps and start moving your career forward."}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <Button size="lg" onClick={() => startWithTemplate("modern-professional")}>
                  <FilePlus2 className="h-4 w-4" />
                  <span>{isTr ? "İlk CV'mi oluştur" : "Create my first CV"}</span>
                </Button>
                <Button size="lg" variant="outline" onClick={handleCreateSample}>
                  <FileText className="h-4 w-4 text-brand-teal" />
                  <span>{t.dashboard.emptySecondary}</span>
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 rounded-xl border border-border/70 bg-muted/45 p-4 dark:bg-background/60">
              <div className="rounded-md overflow-hidden shadow-sm">
                <TemplateSchematic id="modern-professional" className="h-[146px]" />
              </div>
              <div className="rounded-md overflow-hidden shadow-sm">
                <TemplateSchematic id="creative" className="h-[146px]" />
              </div>
            </div>
          </section>
        ) : (
          /* Populated CV Management Workspace */
          <section aria-label={t.nav.dashboard} className="space-y-5">
            {/* Smart Continue Banner if an incomplete CV exists */}
            {incompleteCV && (
              <div className="flex flex-col gap-3 rounded-xl border border-brand-teal/25 bg-brand-teal-soft/45 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-card text-brand-teal shadow-sm">
                    <FileText className="h-4 w-4" />
                  </span>
                  <p className="truncate text-xs sm:text-sm text-foreground">
                    <span className="font-semibold">{incompleteCV.title}</span>{" "}
                    <span className="text-muted-foreground">
                      — {isTr
                        ? `Tamamlanma %${getCVCompletionScore(incompleteCV)}. Kaldığınız yerden devam edebilirsiniz.`
                        : `${getCVCompletionScore(incompleteCV)}% complete. Pick up where you left off.`}
                    </span>
                  </p>
                </div>
                <Button asChild size="sm" variant="outline" className="h-8 shrink-0 bg-card">
                  <Link href={`/cv/${incompleteCV.id}`}>
                    <span>{isTr ? "Devam et" : "Continue"}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </Button>
              </div>
            )}

            {/* Search, Filter & Sort Toolbar */}
            <div className="flex flex-col gap-3 rounded-xl border border-border bg-card p-3 sm:p-3.5 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-1 flex-col gap-2.5 sm:flex-row sm:items-center">
                <div className="relative flex-1 max-w-sm">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={t.dashboard.searchPlaceholder}
                    aria-label={t.dashboard.searchPlaceholder}
                    className="pl-9 pr-8 h-9"
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => setQuery("")}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-muted-foreground hover:bg-accent hover:text-foreground"
                      aria-label={t.dashboard.clearSearch}
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>

                {/* Language segmented filter */}
                <div
                  className="inline-flex w-fit items-center rounded-lg border border-border bg-muted/40 p-0.5"
                  role="group"
                  aria-label={isTr ? "Dile göre filtrele" : "Filter by language"}
                >
                  {(
                    [
                      { value: "all", label: isTr ? "Tümü" : "All" },
                      { value: "tr", label: isTr ? "Türkçe" : "Turkish" },
                      { value: "en", label: isTr ? "İngilizce" : "English" },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setLangFilter(opt.value)}
                      className={cn(
                        "rounded-md px-2.5 py-1 text-xs font-medium transition-all",
                        langFilter === opt.value
                          ? "bg-card text-primary font-semibold shadow-sm"
                          : "text-muted-foreground hover:text-foreground"
                      )}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <Select
                  value={templateFilter}
                  onValueChange={(v) => setTemplateFilter(v as TemplateFilter)}
                >
                  <SelectTrigger
                    className="h-9 flex-1 min-w-[135px] sm:flex-none sm:w-[156px] text-xs font-medium"
                    aria-label={isTr ? "Şablona göre filtrele" : "Filter by template"}
                  >
                    <Filter className="mr-1 h-3.5 w-3.5 text-muted-foreground shrink-0" />
                    <SelectValue placeholder={isTr ? "Şablon" : "Template"} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">{isTr ? "Tüm şablonlar" : "All templates"}</SelectItem>
                    {TEMPLATES.map((tpl) => (
                      <SelectItem key={tpl.id} value={tpl.id}>
                        {tpl.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select
                  value={completionFilter}
                  onValueChange={(v) => setCompletionFilter(v as CompletionFilter)}
                >
                  <SelectTrigger
                    className="h-9 flex-1 min-w-[130px] sm:flex-none sm:w-[144px] text-xs font-medium"
                    aria-label={isTr ? "Duruma göre filtrele" : "Filter by completion"}
                  >
                    <SelectValue placeholder={isTr ? "Durum" : "Status"} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">{isTr ? "Tüm durumlar" : "All statuses"}</SelectItem>
                    <SelectItem value="complete">{isTr ? "Tamamlanan" : "Complete"}</SelectItem>
                    <SelectItem value="incomplete">{isTr ? "Devam eden" : "In progress"}</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={sortBy} onValueChange={(v) => setSortBy(v as SortMode)}>
                  <SelectTrigger
                    className="h-9 flex-1 min-w-[140px] sm:flex-none sm:w-[156px] text-xs font-medium"
                    aria-label={t.dashboard.sortLabel}
                  >
                    <ArrowUpDown className="mr-1 h-3.5 w-3.5 text-brand-teal shrink-0" />
                    <SelectValue placeholder={t.dashboard.sortLabel} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="updated">{isTr ? "Son düzenlenen" : "Last updated"}</SelectItem>
                    <SelectItem value="created">{isTr ? "İlk oluşturulan" : "First created"}</SelectItem>
                    <SelectItem value="name">{isTr ? "Alfabetik" : "Alphabetical"}</SelectItem>
                  </SelectContent>
                </Select>

                <span className="inline-flex items-center rounded-full border border-border bg-muted/40 px-2.5 py-1 text-xs font-semibold text-muted-foreground tabular-nums">
                  {filteredCVs.length} {filteredCVs.length === 1 ? t.dashboard.countSingular : t.dashboard.countPlural}
                </span>
              </div>
            </div>

            {/* Responsive 3-Column CV Card Grid */}
            {filteredCVs.length === 0 ? (
              <div className="rounded-xl border border-dashed border-border bg-card/60 py-14 px-6 text-center">
                <p className="text-sm font-semibold text-foreground">
                  {t.dashboard.noResultsTitle}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {isTr
                    ? "Arama veya filtre seçimlerinizi değiştirerek tekrar deneyin."
                    : "Try adjusting your search query or active filters."}
                </p>
                {hasActiveFilters && (
                  <Button
                    variant="outline"
                    size="sm"
                    className="mt-4"
                    onClick={clearAllFilters}
                  >
                    {isTr ? "Filtreleri temizle" : "Clear filters"}
                  </Button>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {filteredCVs.map((cv) => (
                  <CVCard
                    key={cv.id}
                    cv={cv}
                    uiLanguage={uiLanguage}
                    onPreview={setPreviewTarget}
                    onDownloadPdf={handleDownloadPdf}
                    onRename={setRenameTarget}
                    onDuplicate={handleDuplicate}
                    onExportJson={handleExportJson}
                    onDelete={handleDelete}
                  />
                ))}
              </div>
            )}
          </section>
        )}

        {/* Kariyol AI Workspace Strip */}
        <KariyolAISection
          uiLanguage={uiLanguage}
          hasCVs={cvs.length > 0}
          onAction={handleAIAction}
        />

        {/* Enhanced Template Gallery */}
        <TemplateGallerySection
          uiLanguage={uiLanguage}
          onPreviewTemplate={handlePreviewTemplate}
          onUseTemplate={startWithTemplate}
        />

        {/* Compact 3-Step Guide + Privacy Strip */}
        <div className="grid gap-4 rounded-xl border border-border bg-card/75 px-5 py-4 md:grid-cols-[1fr_auto] md:items-center">
          <div className="space-y-1.5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              {isTr ? "3 adımda hazır" : "Ready in 3 steps"}
            </p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm font-medium text-foreground">
              <span className="inline-flex items-center gap-1.5">
                <i className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-blue-soft text-xs font-semibold not-italic text-primary">
                  1
                </i>
                {isTr ? "Bilgilerini ekle" : "Add your details"}
              </span>
              <ArrowRight className="hidden h-3.5 w-3.5 text-muted-foreground sm:block" />
              <span className="inline-flex items-center gap-1.5">
                <i className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-blue-soft text-xs font-semibold not-italic text-primary">
                  2
                </i>
                {isTr ? "Şablonunu seç" : "Choose a template"}
              </span>
              <ArrowRight className="hidden h-3.5 w-3.5 text-muted-foreground sm:block" />
              <span className="inline-flex items-center gap-1.5">
                <i className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-teal-soft text-xs font-semibold not-italic text-brand-teal">
                  3
                </i>
                {isTr ? "PDF olarak indir" : "Download as PDF"}
              </span>
            </div>
          </div>

          <div className="flex items-start gap-2.5 border-t border-border/70 pt-3 md:max-w-[360px] md:border-l md:border-t-0 md:pl-5 md:pt-0">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal" />
            <p className="text-xs leading-relaxed text-muted-foreground">
              <span className="font-semibold text-foreground">
                {isTr ? "Gizlilik önce gelir." : "Privacy comes first."}
              </span>{" "}
              {isTr
                ? "CV kayıtları tarayıcınızda saklanır; AI paylaşımı yalnızca onayınızla yapılır. Hesap gerekmez."
                : "CV records stay in your browser; AI sharing requires your consent. No account needed."}
            </p>
          </div>
        </div>
      </div>

      <CreateCVDialog
        open={createOpen}
        onOpenChange={setCreateOpen}
        uiLanguage={uiLanguage}
        defaultCVLanguage={defaultCVLanguage}
        initialTemplateId={chosenTemplate}
        onSubmit={handleCreate}
      />

      <RenameCVDialog
        open={Boolean(renameTarget)}
        onOpenChange={(open) => {
          if (!open) setRenameTarget(null);
        }}
        initialTitle={renameTarget?.title ?? ""}
        uiLanguage={uiLanguage}
        onSave={handleRenameSave}
      />

      <PreviewCVDialog
        cv={previewTarget}
        open={Boolean(previewTarget)}
        onOpenChange={(open) => {
          if (!open) setPreviewTarget(null);
        }}
        uiLanguage={uiLanguage}
      />

      <BackupImportDialog
        open={Boolean(pendingImport)}
        preview={pendingImport?.preview ?? null}
        busy={importing}
        uiLanguage={uiLanguage}
        onOpenChange={(open) => {
          if (!open && !importing) setPendingImport(null);
        }}
        onConfirm={() => void confirmImport()}
      />
    </AppShell>
  );
}
