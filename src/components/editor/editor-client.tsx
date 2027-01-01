"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Check,
  CloudOff,
  Eye,
  FileCode2,
  Globe2,
  LayoutTemplate,
  Loader2,
  Palette,
  PenLine,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SectionNav } from "./section-nav";
import { PreviewPane } from "./preview-pane";
import { PersonalInfoForm } from "./sections/personal-info-form";
import { SummaryForm } from "./sections/summary-form";
import { ExperienceForm } from "./sections/experience-form";
import { EducationForm } from "./sections/education-form";
import { SkillsForm } from "./sections/skills-form";
import { LanguagesForm } from "./sections/languages-form";
import { CertificationsForm } from "./sections/certifications-form";
import { ProjectsForm } from "./sections/projects-form";
import { CustomSectionsForm } from "./sections/custom-sections-form";
import { PDFDownloadButton } from "@/components/pdf/pdf-download-button";
import { AIWorkspaceDialog } from "./ai-workspace-dialog";
import { useCVStore } from "@/store/cv-store";
import { useSettingsStore } from "@/store/settings-store";
import { toast } from "sonner";
import { getUIStrings } from "@/lib/i18n/ui";
import { ACCENT_PRESETS, getTemplateMeta, TEMPLATES } from "@/lib/templates";
import { exportSingleCVPayload } from "@/lib/db";
import { arrayMove, cn, downloadBlob, safeFilename } from "@/lib/utils";
import type { CVLanguage, SectionKey, TemplateId } from "@/lib/schema";
import type { AICVContext } from "@/lib/ai/types";

export function EditorClient({ id }: { id: string }) {
  const router = useRouter();
  const uiLanguage = useSettingsStore((s) => s.settings.uiLanguage);
  const t = getUIStrings(uiLanguage);

  const activeCV = useCVStore((s) => s.activeCV);
  const activeLoading = useCVStore((s) => s.activeLoading);
  const saveStatus = useCVStore((s) => s.saveStatus);
  const saveError = useCVStore((s) => s.saveError);
  const loadActiveCV = useCVStore((s) => s.loadActiveCV);
  const clearActiveCV = useCVStore((s) => s.clearActiveCV);
  const updateActiveMeta = useCVStore((s) => s.updateActiveMeta);
  const updateActiveData = useCVStore((s) => s.updateActiveData);
  const flushActiveSave = useCVStore((s) => s.flushActiveSave);

  const [activeSection, setActiveSection] = React.useState<SectionKey>("personal");
  const [mobileMode, setMobileMode] = React.useState<"edit" | "preview">("edit");
  const [editingTitle, setEditingTitle] = React.useState(false);
  const [titleDraft, setTitleDraft] = React.useState("");
  const [aiWorkspaceOpen, setAiWorkspaceOpen] = React.useState(false);
  const [aiInitialTab, setAiInitialTab] = React.useState<"analyze" | "match">("analyze");

  const aiContext = React.useMemo<AICVContext>(() => {
    if (!activeCV) return { targetRole: "", summary: "", experience: [], education: [], skills: [], projects: [], jobPosting: "" };
    const data = activeCV.data;
    return {
      targetRole: data.personal.jobTitle,
      summary: data.summary,
      experience: data.experience.map((item) => `${item.position}${item.company ? ` — ${item.company}` : ""}\n${item.description}\n${item.highlights.join("\n")}`.trim()).filter(Boolean).slice(0, 8),
      education: data.education.map((item) => `${item.degree} ${item.field}${item.school ? ` — ${item.school}` : ""}\n${item.description}`.trim()).filter(Boolean).slice(0, 6),
      skills: data.skills.map((item) => `${item.name}${item.category ? ` (${item.category})` : ""}`).filter((item) => item.trim()).slice(0, 40),
      projects: data.projects.map((item) => `${item.name}${item.role ? ` — ${item.role}` : ""}\n${item.description}`).filter(Boolean).slice(0, 6),
      jobPosting: data.jobPosting,
    };
  }, [activeCV]);

  const setJobContext = (jobPosting: string) => updateActiveData((data) => ({ ...data, jobPosting }));

  React.useEffect(() => {
    void loadActiveCV(id);
    return () => {
      void flushActiveSave();
      clearActiveCV();
    };
  }, [id, loadActiveCV, flushActiveSave, clearActiveCV]);

  React.useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const aiParam = params.get("ai");
    if (aiParam === "analyze" || aiParam === "match") {
      setAiInitialTab(aiParam);
      setAiWorkspaceOpen(true);
    }
    const sectionParam = params.get("section") as SectionKey | null;
    const validSections: SectionKey[] = [
      "personal",
      "summary",
      "experience",
      "education",
      "skills",
      "languages",
      "certifications",
      "projects",
      "custom",
    ];
    if (sectionParam && validSections.includes(sectionParam)) {
      setActiveSection(sectionParam);
    }
  }, [id]);

  React.useEffect(() => {
    if (activeCV) {
      setTitleDraft(activeCV.title);
    }
  }, [activeCV?.id, activeCV?.title]); // eslint-disable-line react-hooks/exhaustive-deps

  React.useEffect(() => {
    if (saveStatus === "error") toast.error(t.editor.saveError);
  }, [saveStatus, t.editor.saveError]);

  React.useEffect(() => {
    const flushWhenHidden = () => {
      if (document.visibilityState === "hidden") void flushActiveSave();
    };
    const flushOnPageHide = () => void flushActiveSave();
    const warnBeforeUnload = (event: BeforeUnloadEvent) => {
      if (saveStatus === "saving" || saveStatus === "error") {
        event.preventDefault();
        event.returnValue = "";
      }
    };
    document.addEventListener("visibilitychange", flushWhenHidden);
    window.addEventListener("pagehide", flushOnPageHide);
    window.addEventListener("beforeunload", warnBeforeUnload);
    return () => {
      document.removeEventListener("visibilitychange", flushWhenHidden);
      window.removeEventListener("pagehide", flushOnPageHide);
      window.removeEventListener("beforeunload", warnBeforeUnload);
    };
  }, [flushActiveSave, saveStatus]);

  const commitTitle = () => {
    setEditingTitle(false);
    if (!activeCV) return;
    const trimmed = titleDraft.trim();
    if (trimmed && trimmed !== activeCV.title) {
      updateActiveMeta({ title: trimmed });
    } else {
      setTitleDraft(activeCV.title);
    }
  };

  const handleExportJson = () => {
    if (!activeCV) return;
    const payload = exportSingleCVPayload(activeCV);
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json",
    });
    downloadBlob(blob, safeFilename(activeCV.title, "json"));
  };

  if (activeLoading && !activeCV) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <Loader2 className="h-6 w-6 animate-spin text-brand-teal" />
      </div>
    );
  }

  if (!activeCV) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background px-6 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-border bg-card shadow-sm">
          <CloudOff className="h-5 w-5 text-muted-foreground" />
        </div>
        <div className="space-y-1">
          <h1 className="font-display text-lg font-semibold text-foreground">
            {t.editor.notFoundTitle}
          </h1>
          <p className="max-w-sm text-sm text-muted-foreground">
            {t.editor.notFoundDesc}
          </p>
        </div>
        <Button onClick={() => router.push("/dashboard")}>{t.editor.backHome}</Button>
      </div>
    );
  }

  const currentTemplateMeta = getTemplateMeta(activeCV.templateId);

  return (
    <div className="flex h-[100dvh] flex-col bg-background overflow-hidden">
      {/* Elevated Editor Top Bar */}
      <header className="flex h-[58px] sm:h-[60px] shrink-0 items-center justify-between gap-2 border-b border-border bg-card px-2.5 sm:px-4 shadow-[0_1px_2px_rgba(15,41,66,0.03)]">
        <div className="flex items-center gap-1.5 sm:gap-2 min-w-0 flex-1">
          <Button asChild variant="outline" size="icon" className="h-8 w-8 shrink-0">
            <Link href="/dashboard" aria-label={t.nav.backToDashboard}>
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>

          <div className="min-w-0 flex-1 flex flex-col">
            {editingTitle ? (
              <Input
                value={titleDraft}
                onChange={(e) => setTitleDraft(e.target.value)}
                onBlur={commitTitle}
                onKeyDown={(e) => {
                  if (e.key === "Enter") commitTitle();
                  if (e.key === "Escape") {
                    setTitleDraft(activeCV.title);
                    setEditingTitle(false);
                  }
                }}
                autoFocus
                className="h-7 w-full max-w-[260px] text-sm font-semibold"
              />
            ) : (
              <button
                type="button"
                onClick={() => setEditingTitle(true)}
                className="group flex items-center gap-1.5 rounded-md px-1 sm:px-1.5 py-0.5 text-left hover:bg-accent min-w-0 max-w-full"
              >
                <span className="truncate text-[13px] sm:text-sm font-semibold text-foreground">
                  {activeCV.title}
                </span>
                <PenLine className="h-3 w-3 shrink-0 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity hidden sm:block" />
              </button>
            )}

            <div className="flex items-center gap-1.5 px-1 sm:px-1.5 mt-0.5" role="status" aria-live="polite">
              {saveStatus === "saving" && (
                <span className="inline-flex items-center gap-1 rounded-full bg-brand-blue-soft px-2 py-0.5 text-[10px] font-medium text-brand-blue">
                  <Loader2 className="h-2.5 w-2.5 animate-spin" />
                  <span>{t.editor.saving}</span>
                </span>
              )}
              {saveStatus === "saved" && (
                <span className="inline-flex items-center gap-1 rounded-full bg-brand-teal-soft px-2 py-0.5 text-[10px] font-medium text-brand-teal">
                  <Check className="h-2.5 w-2.5" />
                  <span>{t.editor.saved}</span>
                </span>
              )}
              {saveStatus === "error" && (
                <>
                  <span
                    className="inline-flex items-center gap-1 rounded-full bg-destructive/12 px-2 py-0.5 text-[10px] font-medium text-destructive"
                    title={saveError ?? undefined}
                  >
                    {saveError === "QUOTA_EXCEEDED"
                      ? uiLanguage === "tr"
                        ? "Depolama alanı dolu"
                        : "Storage quota full"
                      : t.editor.saveError}
                  </span>
                  <button
                    type="button"
                    className="rounded px-1.5 py-0.5 text-[10px] font-semibold text-primary underline underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    onClick={() => void flushActiveSave()}
                  >
                    {t.editor.retrySave}
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-1.5 shrink-0">
          {/* Independent CV Language selector */}
          <Select
            value={activeCV.language}
            onValueChange={(val) =>
              updateActiveMeta({ language: val as CVLanguage })
            }
          >
            <SelectTrigger
              translate="no"
              className="h-8 w-[76px] text-xs font-semibold hidden sm:flex"
              aria-label={t.editor.cvLanguage}
            >
              <Globe2 className="h-3.5 w-3.5 text-brand-teal shrink-0" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent translate="no">
              <SelectItem value="tr">TR</SelectItem>
              <SelectItem value="en">EN</SelectItem>
            </SelectContent>
          </Select>

          {/* Template & Accent Popover */}
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" size="sm" className="h-8 w-8 px-0 lg:w-auto lg:px-3 gap-1.5" aria-label={t.editor.template}>
                <LayoutTemplate className="h-3.5 w-3.5 text-brand-blue shrink-0" />
                <span className="hidden lg:inline">{currentTemplateMeta.name}</span>
              </Button>
            </PopoverTrigger>
            <PopoverContent align="end" className="w-[calc(100vw-1.5rem)] max-w-80 max-h-[75dvh] overflow-y-auto space-y-4">
              <div className="space-y-2">
                <p className="text-xs font-semibold text-foreground">
                  {t.editor.template}
                </p>
                <div className="grid grid-cols-2 gap-1.5">
                  {TEMPLATES.map((tpl) => {
                    const selected = activeCV.templateId === tpl.id;
                    return (
                      <button
                        key={tpl.id}
                        type="button"
                        onClick={() =>
                          updateActiveMeta({
                            templateId: tpl.id as TemplateId,
                            accentColor: tpl.defaultAccent,
                          })
                        }
                        className={cn(
                          "rounded-lg border px-2.5 py-2 text-left transition-all",
                          selected
                            ? "border-brand-teal bg-brand-teal-soft/60 text-foreground ring-1 ring-brand-teal/25"
                            : "border-border hover:bg-accent/60 text-muted-foreground hover:text-foreground"
                        )}
                      >
                        <p className="text-xs font-semibold leading-tight">
                          {tpl.name}
                        </p>
                        <p className="text-[10px] text-brand-teal mt-0.5 font-medium">
                          {tpl.tag[uiLanguage]}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {currentTemplateMeta.supportsAccent && (
                <div className="space-y-2 border-t border-border pt-3">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-foreground">
                    <Palette className="h-3.5 w-3.5 text-brand-teal" />
                    <span>{t.editor.accentColor}</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {ACCENT_PRESETS.map((preset) => {
                      const active = activeCV.accentColor === preset.value;
                      return (
                        <button
                          key={preset.value}
                          type="button"
                          title={preset.name}
                          onClick={() =>
                            updateActiveMeta({ accentColor: preset.value })
                          }
                          className={cn(
                            "h-6 w-6 rounded-full border transition-transform",
                            active
                              ? "scale-110 ring-2 ring-brand-teal ring-offset-2 ring-offset-popover border-white"
                              : "border-border hover:scale-105"
                          )}
                          style={{ backgroundColor: preset.value }}
                        />
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="space-y-1.5 border-t border-border pt-3 sm:hidden">
                <p className="text-xs font-semibold text-foreground">
                  {t.editor.cvLanguage}
                </p>
                <div className="grid grid-cols-2 gap-1.5">
                  {(["tr", "en"] as const).map((lang) => (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => updateActiveMeta({ language: lang })}
                      className={cn(
                        "rounded-md border py-1.5 text-xs font-semibold",
                        activeCV.language === lang
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border text-muted-foreground"
                      )}
                    >
                      {lang === "tr" ? "Türkçe" : "English"}
                    </button>
                  ))}
                </div>
              </div>
            </PopoverContent>
          </Popover>

          <Button
            variant="outline"
            size="sm"
            className="h-8 w-8 px-0 sm:w-auto sm:px-3 gap-1.5 border-brand-teal/30 bg-brand-teal-soft/60 text-primary hover:bg-brand-teal-soft"
            onClick={() => setAiWorkspaceOpen(true)}
            aria-label="Kariyol AI"
          >
            <Sparkles className="h-3.5 w-3.5 text-brand-teal shrink-0" />
            <span className="hidden sm:inline">Kariyol AI</span>
          </Button>

          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8 hidden md:inline-flex text-muted-foreground hover:text-foreground"
            onClick={handleExportJson}
            aria-label={t.editor.exportJson}
            title={t.editor.exportJson}
          >
            <FileCode2 className="h-4 w-4" />
          </Button>

          <PDFDownloadButton
            cv={activeCV}
            uiLanguage={uiLanguage}
            size="sm"
            compactOnMobile
            className="h-8 px-2.5 sm:px-3"
          />
        </div>
      </header>

      {/* Mobile Edit / Preview Switcher */}
      <div className="flex lg:hidden border-b border-border bg-card/80 p-2 shrink-0">
        <div className="grid w-full grid-cols-2 gap-1 rounded-lg bg-muted p-1">
          <button
            type="button"
            onClick={() => setMobileMode("edit")}
            className={cn(
              "flex items-center justify-center gap-1.5 rounded-md py-1.5 text-xs font-semibold transition-all",
              mobileMode === "edit"
                ? "bg-card text-primary shadow-sm"
                : "text-muted-foreground"
            )}
          >
            <PenLine className="h-3.5 w-3.5" />
            {t.editor.tabEdit}
          </button>
          <button
            type="button"
            onClick={() => setMobileMode("preview")}
            className={cn(
              "flex items-center justify-center gap-1.5 rounded-md py-1.5 text-xs font-semibold transition-all",
              mobileMode === "preview"
                ? "bg-card text-primary shadow-sm"
                : "text-muted-foreground"
            )}
          >
            <Eye className="h-3.5 w-3.5" />
            {t.editor.tabPreview}
          </button>
        </div>
      </div>

      {/* Main Split Workspace */}
      <div className="flex flex-1 min-h-0 min-w-0 overflow-hidden">
        {/* Left: Sections Nav + Center Form */}
        <div
          className={cn(
            "flex min-h-0 min-w-0 w-full flex-1 flex-col xl:flex-row lg:w-[52%] xl:w-[58%] 2xl:w-[55%] lg:flex-none lg:border-r border-border bg-background",
            mobileMode === "preview" ? "hidden lg:flex" : "flex"
          )}
        >
          {/* Section Nav Rail: Horizontal pill strip below xl (<1280px), vertical rail at xl+ */}
          <aside className="w-full max-w-full min-w-0 xl:w-52 2xl:w-56 shrink-0 border-b xl:border-b-0 xl:border-r border-border bg-card/55 overflow-x-auto xl:overflow-y-auto px-2.5 py-2 xl:p-3">
            {/* Horizontal pill strip on mobile, tablet, and compact laptops (<1280px) */}
            <div className="flex xl:hidden gap-1.5 w-max">
              {(
                [
                  "personal",
                  ...activeCV.data.sectionOrder,
                ] as SectionKey[]
              ).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActiveSection(key)}
                  className={cn(
                    "whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium transition-colors",
                    activeSection === key
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "bg-card border border-border text-muted-foreground hover:text-foreground hover:bg-accent/60"
                  )}
                >
                  {t.editor.sections[key].title}
                </button>
              ))}
            </div>

            {/* Vertical full section nav on wide desktop (xl >= 1280px) */}
            <div className="hidden xl:block">
              <SectionNav
                cv={activeCV}
                activeSection={activeSection}
                uiLanguage={uiLanguage}
                onSelect={setActiveSection}
                onToggleVisibility={(key) =>
                  updateActiveData((d) => ({
                    ...d,
                    sectionVisibility: {
                      ...d.sectionVisibility,
                      [key]: !d.sectionVisibility[key],
                    },
                  }))
                }
                onMoveSection={(from, to) =>
                  updateActiveData((d) => ({
                    ...d,
                    sectionOrder: arrayMove(d.sectionOrder, from, to),
                  }))
                }
              />
            </div>
          </aside>

          {/* Form Scroll Area with Crisp Framed Card */}
          <div className="flex-1 min-w-0 overflow-y-auto px-2.5 py-3 sm:px-5 sm:py-5">
            <div className="mx-auto w-full max-w-2xl pb-8">
              <div className="cvora-card p-3.5 sm:p-6">
                {activeSection === "personal" && (
                  <PersonalInfoForm
                    value={activeCV.data.personal}
                    uiLanguage={uiLanguage}
                    onChange={(personal) =>
                      updateActiveData((d) => ({ ...d, personal }))
                    }
                  />
                )}
                {activeSection === "summary" && (
                  <SummaryForm
                    value={activeCV.data.summary}
                    uiLanguage={uiLanguage}
                    cvLanguage={activeCV.language}
                    cvContext={aiContext}
                    jobContext={activeCV.data.jobPosting}
                    onJobContextChange={setJobContext}
                    onChange={(summary) =>
                      updateActiveData((d) => ({ ...d, summary }))
                    }
                  />
                )}
                {activeSection === "experience" && (
                  <ExperienceForm
                    items={activeCV.data.experience}
                    uiLanguage={uiLanguage}
                    cvLanguage={activeCV.language}
                    cvContext={aiContext}
                    jobContext={activeCV.data.jobPosting}
                    onJobContextChange={setJobContext}
                    onChange={(experience) =>
                      updateActiveData((d) => ({ ...d, experience }))
                    }
                  />
                )}
                {activeSection === "education" && (
                  <EducationForm
                    items={activeCV.data.education}
                    uiLanguage={uiLanguage}
                    cvLanguage={activeCV.language}
                    cvContext={aiContext}
                    jobContext={activeCV.data.jobPosting}
                    onJobContextChange={setJobContext}
                    onChange={(education) =>
                      updateActiveData((d) => ({ ...d, education }))
                    }
                  />
                )}
                {activeSection === "skills" && (
                  <SkillsForm
                    items={activeCV.data.skills}
                    uiLanguage={uiLanguage}
                    cvLanguage={activeCV.language}
                    cvContext={aiContext}
                    jobContext={activeCV.data.jobPosting}
                    onJobContextChange={setJobContext}
                    onChange={(skills) =>
                      updateActiveData((d) => ({ ...d, skills }))
                    }
                  />
                )}
                {activeSection === "languages" && (
                  <LanguagesForm
                    items={activeCV.data.languages}
                    uiLanguage={uiLanguage}
                    cvLanguage={activeCV.language}
                    cvContext={aiContext}
                    jobContext={activeCV.data.jobPosting}
                    onJobContextChange={setJobContext}
                    onChange={(languages) =>
                      updateActiveData((d) => ({ ...d, languages }))
                    }
                  />
                )}
                {activeSection === "certifications" && (
                  <CertificationsForm
                    items={activeCV.data.certifications}
                    uiLanguage={uiLanguage}
                    cvLanguage={activeCV.language}
                    cvContext={aiContext}
                    jobContext={activeCV.data.jobPosting}
                    onJobContextChange={setJobContext}
                    onChange={(certifications) =>
                      updateActiveData((d) => ({ ...d, certifications }))
                    }
                  />
                )}
                {activeSection === "projects" && (
                  <ProjectsForm
                    items={activeCV.data.projects}
                    uiLanguage={uiLanguage}
                    cvLanguage={activeCV.language}
                    cvContext={aiContext}
                    jobContext={activeCV.data.jobPosting}
                    onJobContextChange={setJobContext}
                    onChange={(projects) =>
                      updateActiveData((d) => ({ ...d, projects }))
                    }
                  />
                )}
                {activeSection === "custom" && (
                  <CustomSectionsForm
                    sections={activeCV.data.customSections}
                    uiLanguage={uiLanguage}
                    cvLanguage={activeCV.language}
                    cvContext={aiContext}
                    jobContext={activeCV.data.jobPosting}
                    onJobContextChange={setJobContext}
                    onChange={(customSections) =>
                      updateActiveData((d) => ({ ...d, customSections }))
                    }
                  />
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Live A4 Preview */}
        <div
          className={cn(
            "min-h-0 min-w-0 flex-1 overflow-hidden",
            mobileMode === "edit" ? "hidden lg:block" : "block"
          )}
        >
          <PreviewPane cv={activeCV} uiLanguage={uiLanguage} />
        </div>
      </div>

      <AIWorkspaceDialog
        open={aiWorkspaceOpen}
        onOpenChange={setAiWorkspaceOpen}
        cv={activeCV}
        uiLanguage={uiLanguage}
        onJobTextChange={setJobContext}
        initialTab={aiInitialTab}
      />
    </div>
  );
}
