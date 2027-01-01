"use client";

import * as React from "react";
import {
  AlignLeft,
  Award,
  Briefcase,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  FolderGit2,
  GraduationCap,
  Languages,
  Layers,
  User,
  Wrench,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { CVData, CVRecord, SectionKey, UILanguage } from "@/lib/schema";
import { getCVCompletionScore } from "@/lib/schema";
import { getUIStrings } from "@/lib/i18n/ui";

type OrderableKey = Exclude<SectionKey, "personal">;

const SECTION_ICONS: Record<SectionKey, React.ElementType> = {
  personal: User,
  summary: AlignLeft,
  experience: Briefcase,
  education: GraduationCap,
  skills: Wrench,
  languages: Languages,
  certifications: Award,
  projects: FolderGit2,
  custom: Layers,
};

function getSectionCount(data: CVData, key: SectionKey): number | null {
  switch (key) {
    case "personal":
      return null;
    case "summary":
      return data.summary.trim() ? 1 : 0;
    case "experience":
      return data.experience.length;
    case "education":
      return data.education.length;
    case "skills":
      return data.skills.length;
    case "languages":
      return data.languages.length;
    case "certifications":
      return data.certifications.length;
    case "projects":
      return data.projects.length;
    case "custom":
      return data.customSections.length;
  }
}

function isSectionComplete(data: CVData, key: SectionKey): boolean {
  switch (key) {
    case "personal":
      return Boolean(data.personal.fullName.trim() && (data.personal.email.trim() || data.personal.phone.trim()));
    case "summary":
      return Boolean(data.summary.trim());
    case "experience":
      return data.experience.length > 0;
    case "education":
      return data.education.length > 0;
    case "skills":
      return data.skills.length > 0;
    case "languages":
      return data.languages.length > 0;
    case "certifications":
      return data.certifications.length > 0;
    case "projects":
      return data.projects.length > 0;
    case "custom":
      return data.customSections.length > 0;
  }
}

interface SectionNavProps {
  cv: CVRecord;
  activeSection: SectionKey;
  uiLanguage: UILanguage;
  onSelect: (key: SectionKey) => void;
  onToggleVisibility: (key: OrderableKey) => void;
  onMoveSection: (from: number, to: number) => void;
}

export function SectionNav({
  cv,
  activeSection,
  uiLanguage,
  onSelect,
  onToggleVisibility,
  onMoveSection,
}: SectionNavProps) {
  const ui = getUIStrings(uiLanguage);
  const { data } = cv;
  const completion = getCVCompletionScore(cv);

  const getTitle = (key: SectionKey): string => ui.editor.sections[key].title;

  return (
    <nav className="space-y-4" aria-label={ui.editor.sectionsTitle}>
      {/* Compact Overall Completion */}
      <div className="rounded-xl border border-border bg-card p-3 space-y-2 shadow-[0_1px_2px_rgba(15,41,66,0.03)]">
        <div className="flex items-center justify-between text-[11px]">
          <span className="font-semibold text-foreground">
            {ui.dashboard.completion}
          </span>
          <span className="font-semibold tabular-nums text-brand-teal">
            {completion}%
          </span>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-secondary">
          <div
            className="h-full rounded-full bg-gradient-to-r from-primary to-brand-teal transition-all duration-300"
            style={{ width: `${completion}%` }}
          />
        </div>
      </div>

      <div className="space-y-1">
        <p className="px-2.5 pb-1 text-[10.5px] font-semibold uppercase tracking-wider text-muted-foreground">
          {ui.editor.sectionsTitle}
        </p>

        {/* Fixed Personal Info section */}
        {(() => {
          const Icon = SECTION_ICONS.personal;
          const active = activeSection === "personal";
          const done = isSectionComplete(data, "personal");
          return (
            <button
              type="button"
              onClick={() => onSelect("personal")}
              className={cn(
                "relative flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs font-medium transition-all",
                active
                  ? "bg-secondary text-primary font-semibold shadow-[inset_3px_0_0_hsl(var(--brand-teal))]"
                  : "text-muted-foreground hover:bg-accent/70 hover:text-foreground"
              )}
            >
              <Icon className={cn("h-3.5 w-3.5 shrink-0", active && "text-brand-teal")} />
              <span className="flex-1 truncate">{getTitle("personal")}</span>
              {done && (
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
              )}
            </button>
          );
        })()}

        {/* Orderable & hideable sections */}
        {data.sectionOrder.map((key, idx) => {
          const Icon = SECTION_ICONS[key];
          const active = activeSection === key;
          const visible = data.sectionVisibility[key];
          const count = getSectionCount(data, key);
          const done = isSectionComplete(data, key);

          return (
            <div
              key={key}
              className={cn(
                "group relative flex items-center gap-0.5 rounded-lg pr-1 transition-all",
                active
                  ? "bg-secondary text-primary font-semibold shadow-[inset_3px_0_0_hsl(var(--brand-teal))]"
                  : "text-muted-foreground hover:bg-accent/70 hover:text-foreground"
              )}
            >
              <button
                type="button"
                onClick={() => onSelect(key)}
                className="flex min-w-0 flex-1 items-center gap-2.5 px-2.5 py-2 text-left text-xs"
              >
                <Icon
                  className={cn(
                    "h-3.5 w-3.5 shrink-0",
                    active && "text-brand-teal",
                    !visible && "opacity-40"
                  )}
                />
                <span className={cn("flex-1 truncate", !visible && "opacity-50 line-through")}>
                  {getTitle(key)}
                </span>
                {done && visible && (
                  <span className="flex items-center gap-1 shrink-0 group-hover:hidden">
                    {count !== null && count > 1 && (
                      <span className="rounded bg-card/80 px-1 text-[9.5px] font-semibold tabular-nums text-muted-foreground">
                        {count}
                      </span>
                    )}
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  </span>
                )}
              </button>

              <div className="flex items-center opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity shrink-0">
                <button
                  type="button"
                  disabled={idx === 0}
                  onClick={() => onMoveSection(idx, idx - 1)}
                  className="rounded p-0.5 text-muted-foreground hover:bg-card hover:text-foreground disabled:opacity-25"
                  aria-label={ui.editor.moveUp}
                >
                  <ChevronUp className="h-3 w-3" />
                </button>
                <button
                  type="button"
                  disabled={idx === data.sectionOrder.length - 1}
                  onClick={() => onMoveSection(idx, idx + 1)}
                  className="rounded p-0.5 text-muted-foreground hover:bg-card hover:text-foreground disabled:opacity-25"
                  aria-label={ui.editor.moveDown}
                >
                  <ChevronDown className="h-3 w-3" />
                </button>
                <button
                  type="button"
                  onClick={() => onToggleVisibility(key)}
                  className="rounded p-0.5 text-muted-foreground hover:bg-card hover:text-foreground"
                  aria-label={visible ? ui.editor.hideSection : ui.editor.showSection}
                >
                  {visible ? (
                    <Eye className="h-3 w-3" />
                  ) : (
                    <EyeOff className="h-3 w-3" />
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </nav>
  );
}
