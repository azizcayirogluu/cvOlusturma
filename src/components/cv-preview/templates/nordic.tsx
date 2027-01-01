import * as React from "react";
import type { CVRecord } from "@/lib/schema";
import { getCVLabels } from "@/lib/i18n/cv-labels";
import { formatCVDate, formatDateRange } from "@/lib/date-utils";
import {
  cleanDegreeLine,
  formatSkillLabel,
  getContactEntries,
  getVisibleSections,
  groupSkillsByCategory,
} from "../template-helpers";

export function NordicPreview({ cv }: { cv: CVRecord }) {
  const { data, language, accentColor } = cv;
  const accent = accentColor || "#334155";
  const labels = getCVLabels(language);
  const contacts = getContactEntries(data);
  const sections = getVisibleSections(data);
  const skillGroups = groupSkillsByCategory(data.skills, labels.otherSkills);

  return (
    <div className="cv-a4-page font-sans text-zinc-800 text-[11px] leading-[1.52] flex flex-col">
      {/* Airy Nordic Header */}
      <header className="bg-slate-100/90 border-b border-slate-200 px-12 py-9 shrink-0">
        <div className="flex items-end justify-between gap-8">
          <div>
            <h1 className="text-[30px] font-semibold tracking-[-0.03em] text-slate-900 leading-none">
              {data.personal.fullName.trim() || labels.emptyName}
            </h1>
            {data.personal.jobTitle.trim() && (
              <p className="mt-2 text-[13px] font-medium" style={{ color: accent }}>
                {data.personal.jobTitle}
              </p>
            )}
          </div>
          {contacts.length > 0 && (
            <div className="text-right text-[10px] text-slate-600 space-y-0.5 break-all">
              {contacts.map((c) => (
                <p key={c.kind}>{c.value}</p>
              ))}
            </div>
          )}
        </div>
        {sections.includes("summary") && (
          <p className="mt-5 pt-4 border-t border-slate-200/80 text-[10.8px] text-slate-700 leading-relaxed whitespace-pre-line">
            {data.summary}
          </p>
        )}
      </header>

      {/* Balanced 2-Column Body */}
      <div className="flex flex-1 px-12 py-8 gap-9">
        <main className="w-[62%] space-y-6">
          {sections.includes("experience") && (
            <section>
              <h2
                className="text-[10px] font-bold uppercase tracking-[0.16em] mb-3"
                style={{ color: accent }}
              >
                {labels.sections.experience}
              </h2>
              <div className="space-y-4">
                {data.experience.map((item) => (
                  <div key={item.id}>
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="text-[12px] font-semibold text-slate-900">{item.position}</h3>
                      <span className="text-[9.6px] text-slate-400 shrink-0 tabular-nums">
                        {formatDateRange(item.startDate, item.endDate, item.current, language)}
                      </span>
                    </div>
                    {(item.company || item.location) && (
                      <p className="text-[10.5px] text-slate-500">
                        {[item.company, item.location].filter(Boolean).join(" · ")}
                      </p>
                    )}
                    {item.description.trim() && (
                      <p className="mt-1 text-[10.6px] text-slate-700 whitespace-pre-line">{item.description}</p>
                    )}
                    {item.highlights.filter((h) => h.trim()).length > 0 && (
                      <ul className="mt-1.5 space-y-0.5 text-[10.3px] text-slate-600 list-disc pl-4">
                        {item.highlights
                          .filter((h) => h.trim())
                          .map((h, i) => (
                            <li key={i}>{h}</li>
                          ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {sections.includes("projects") && (
            <section>
              <h2
                className="text-[10px] font-bold uppercase tracking-[0.16em] mb-2.5"
                style={{ color: accent }}
              >
                {labels.sections.projects}
              </h2>
              <div className="space-y-3">
                {data.projects.map((item) => (
                  <div key={item.id}>
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="text-[11.4px] font-semibold text-slate-900">
                        {item.name}
                        {item.role && (
                          <span className="font-normal text-slate-500"> · {item.role}</span>
                        )}
                      </h3>
                      <span className="text-[9.5px] text-slate-400 shrink-0 tabular-nums">
                        {formatDateRange(item.startDate, item.endDate, false, language)}
                      </span>
                    </div>
                    {item.technologies && (
                      <p className="text-[9.8px] text-slate-500">{item.technologies}</p>
                    )}
                    {item.description && (
                      <p className="mt-0.5 text-[10.4px] text-slate-700 whitespace-pre-line">{item.description}</p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {sections.includes("custom") &&
            data.customSections.map((cs) => (
              <section key={cs.id}>
                <h2
                  className="text-[10px] font-bold uppercase tracking-[0.16em] mb-2.5"
                  style={{ color: accent }}
                >
                  {cs.title}
                </h2>
                <div className="space-y-2">
                  {cs.items.map((entry) => (
                    <div key={entry.id}>
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-[11px] font-semibold text-slate-900">
                          {entry.title}
                        </span>
                        <span className="text-[9.5px] text-slate-400 shrink-0">
                          {formatCVDate(entry.date, language)}
                        </span>
                      </div>
                      {entry.subtitle && (
                        <p className="text-[10px] text-slate-500">{entry.subtitle}</p>
                      )}
                      {entry.description && (
                        <p className="text-[10.3px] text-slate-700 whitespace-pre-line">{entry.description}</p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            ))}
        </main>

        <aside className="w-[38%] border-l border-slate-200 pl-7 space-y-6">
          {sections.includes("education") && (
            <section>
              <h2
                className="text-[10px] font-bold uppercase tracking-[0.16em] mb-2.5"
                style={{ color: accent }}
              >
                {labels.sections.education}
              </h2>
              <div className="space-y-3">
                {data.education.map((item) => (
                  <div key={item.id}>
                    <h3 className="text-[11px] font-semibold text-slate-900">{item.school}</h3>
                    <p className="text-[10.2px] text-slate-600">
                      {cleanDegreeLine(item.degree, item.field)}
                    </p>
                    <p className="text-[9.5px] text-slate-400 mt-0.5 tabular-nums">
                      {formatDateRange(item.startDate, item.endDate, item.current, language)}
                      {item.gpa ? ` · ${labels.gpa}: ${item.gpa}` : ""}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {sections.includes("skills") && (
            <section>
              <h2
                className="text-[10px] font-bold uppercase tracking-[0.16em] mb-2.5"
                style={{ color: accent }}
              >
                {labels.sections.skills}
              </h2>
              <div className="space-y-2.5">
                {skillGroups.map((group) => (
                  <div key={group.category}>
                    <p className="text-[9.6px] font-semibold text-slate-400 mb-1">
                      {group.category}
                    </p>
                    <p className="text-[10.2px] text-slate-700 leading-relaxed">
                      {group.items.map((s) => formatSkillLabel(s, labels.skillLevels)).join(" · ")}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {sections.includes("languages") && (
            <section>
              <h2
                className="text-[10px] font-bold uppercase tracking-[0.16em] mb-2"
                style={{ color: accent }}
              >
                {labels.sections.languages}
              </h2>
              <div className="space-y-1.5 text-[10.2px]">
                {data.languages
                  .filter((l) => l.name.trim())
                  .map((l) => (
                    <div key={l.id} className="flex items-center justify-between gap-2">
                      <span className="font-medium text-slate-900">{l.name}</span>
                      <span className="text-[9.5px] text-slate-400">
                        {labels.languageProficiencies[l.proficiency]}
                      </span>
                    </div>
                  ))}
              </div>
            </section>
          )}

          {sections.includes("certifications") && (
            <section>
              <h2
                className="text-[10px] font-bold uppercase tracking-[0.16em] mb-2"
                style={{ color: accent }}
              >
                {labels.sections.certifications}
              </h2>
              <div className="space-y-2 text-[10.1px]">
                {data.certifications.map((cert) => (
                  <div key={cert.id}>
                    <p className="font-medium text-slate-900 leading-snug">{cert.name}</p>
                    <p className="text-[9.4px] text-slate-400">
                      {[cert.issuer, formatCVDate(cert.date, language)].filter(Boolean).join(" · ")}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </aside>
      </div>
    </div>
  );
}
