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

export function TimelinePreview({ cv }: { cv: CVRecord }) {
  const { data, language, accentColor } = cv;
  const accent = accentColor || "#0d9488";
  const labels = getCVLabels(language);
  const contacts = getContactEntries(data);
  const sections = getVisibleSections(data);
  const skillGroups = groupSkillsByCategory(data.skills, labels.otherSkills);

  return (
    <div className="cv-a4-page font-sans text-zinc-800 px-11 py-10 text-[11px] leading-[1.48]">
      <header className="pb-5 mb-6 border-b border-zinc-200 flex items-end justify-between gap-6">
        <div>
          <h1 className="font-display text-[28px] font-bold tracking-tight text-zinc-950 leading-none">
            {data.personal.fullName.trim() || labels.emptyName}
          </h1>
          {data.personal.jobTitle.trim() && (
            <p className="mt-2 text-[13px] font-semibold" style={{ color: accent }}>
              {data.personal.jobTitle}
            </p>
          )}
        </div>
        {contacts.length > 0 && (
          <div className="text-right text-[10px] text-zinc-500 space-y-0.5 break-all max-w-[260px]">
            {contacts.map((c) => (
              <p key={c.kind}>{c.value}</p>
            ))}
          </div>
        )}
      </header>

      <div className="space-y-5">
        {sections.map((section) => {
          if (section === "summary") {
            return (
              <section key={section} className="rounded-lg bg-zinc-50/90 border border-zinc-200/80 px-4 py-3">
                <h2
                  className="text-[10px] font-bold uppercase tracking-[0.14em] mb-1.5"
                  style={{ color: accent }}
                >
                  {labels.sections.summary}
                </h2>
                <p className="text-[10.8px] text-zinc-700 whitespace-pre-line leading-relaxed">
                  {data.summary}
                </p>
              </section>
            );
          }

          if (section === "experience") {
            return (
              <section key={section}>
                <h2
                  className="font-display text-[11px] font-bold uppercase tracking-[0.14em] mb-3"
                  style={{ color: accent }}
                >
                  {labels.sections.experience}
                </h2>
                <div className="space-y-4">
                  {data.experience.map((item) => (
                    <div key={item.id} className="grid grid-cols-12 gap-4">
                      <div className="col-span-3 text-right pr-2 pt-0.5 text-[9.8px] font-semibold text-zinc-500 tabular-nums">
                        {formatDateRange(item.startDate, item.endDate, item.current, language)}
                      </div>
                      <div className="col-span-9 relative border-l-2 border-zinc-200 pl-5 pb-1">
                        <span
                          className="absolute -left-[6px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-white shadow-sm"
                          style={{ backgroundColor: accent }}
                        />
                        <h3 className="text-[12px] font-bold text-zinc-950">{item.position}</h3>
                        {(item.company || item.location) && (
                          <p className="text-[10.5px] font-medium" style={{ color: accent }}>
                            {[item.company, item.location].filter(Boolean).join(" · ")}
                          </p>
                        )}
                        {item.description.trim() && (
                          <p className="mt-1 text-[10.6px] text-zinc-700 whitespace-pre-line">{item.description}</p>
                        )}
                        {item.highlights.filter((h) => h.trim()).length > 0 && (
                          <ul className="mt-1.5 list-disc pl-4 space-y-0.5 text-[10.4px] text-zinc-700">
                            {item.highlights
                              .filter((h) => h.trim())
                              .map((h, i) => (
                                <li key={i}>{h}</li>
                              ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            );
          }

          if (section === "education") {
            return (
              <section key={section}>
                <h2
                  className="font-display text-[11px] font-bold uppercase tracking-[0.14em] mb-3"
                  style={{ color: accent }}
                >
                  {labels.sections.education}
                </h2>
                <div className="space-y-3">
                  {data.education.map((item) => (
                    <div key={item.id} className="grid grid-cols-12 gap-4">
                      <div className="col-span-3 text-right pr-2 pt-0.5 text-[9.8px] font-semibold text-zinc-500 tabular-nums">
                        {formatDateRange(item.startDate, item.endDate, item.current, language)}
                      </div>
                      <div className="col-span-9 relative border-l-2 border-zinc-200 pl-5">
                        <span
                          className="absolute -left-[5px] top-1.5 h-2 w-2 rounded-full bg-zinc-400 border-2 border-white"
                        />
                        <h3 className="text-[11.5px] font-bold text-zinc-950">{item.school}</h3>
                        <p className="text-[10.5px] text-zinc-700">
                          {cleanDegreeLine(item.degree, item.field)}
                          {item.gpa ? ` · ${labels.gpa}: ${item.gpa}` : ""}
                        </p>
                        {item.description && (
                          <p className="mt-0.5 text-[10.2px] text-zinc-600 whitespace-pre-line">{item.description}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            );
          }

          if (section === "skills") {
            return (
              <section key={section} className="pt-1 border-t border-zinc-200">
                <h2
                  className="font-display text-[11px] font-bold uppercase tracking-[0.14em] mb-2.5 pt-3"
                  style={{ color: accent }}
                >
                  {labels.sections.skills}
                </h2>
                <div className="grid grid-cols-2 gap-x-6 gap-y-2">
                  {skillGroups.map((group) => (
                    <div key={group.category}>
                      <p className="text-[9.8px] font-semibold text-zinc-500 mb-1">
                        {group.category}
                      </p>
                      <div className="flex flex-wrap gap-1">
                        {group.items.map((skill) => (
                          <span
                            key={skill.id}
                            className="rounded-full border border-zinc-200 bg-zinc-50 px-2 py-0.5 text-[9.8px] font-medium text-zinc-800"
                          >
                            {formatSkillLabel(skill, labels.skillLevels)}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            );
          }

          if (section === "projects") {
            return (
              <section key={section} className="pt-1 border-t border-zinc-200">
                <h2
                  className="font-display text-[11px] font-bold uppercase tracking-[0.14em] mb-2.5 pt-3"
                  style={{ color: accent }}
                >
                  {labels.sections.projects}
                </h2>
                <div className="grid grid-cols-2 gap-3">
                  {data.projects.map((item) => (
                    <div key={item.id} className="rounded-md border border-zinc-200 p-2.5">
                      <div className="flex items-baseline justify-between gap-2">
                        <h3 className="text-[11px] font-bold text-zinc-950">{item.name}</h3>
                        <span className="text-[9px] text-zinc-500 shrink-0 tabular-nums">
                          {formatDateRange(item.startDate, item.endDate, false, language)}
                        </span>
                      </div>
                      {item.technologies && (
                        <p className="text-[9.5px] font-medium mt-0.5" style={{ color: accent }}>
                          {item.technologies}
                        </p>
                      )}
                      {item.description && (
                        <p className="mt-1 text-[10px] text-zinc-700 whitespace-pre-line">{item.description}</p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            );
          }

          if (section === "certifications") {
            return (
              <section key={section} className="pt-1 border-t border-zinc-200">
                <h2
                  className="font-display text-[11px] font-bold uppercase tracking-[0.14em] mb-2 pt-3"
                  style={{ color: accent }}
                >
                  {labels.sections.certifications}
                </h2>
                <div className="grid grid-cols-2 gap-x-6 gap-y-1.5">
                  {data.certifications.map((item) => (
                    <div key={item.id} className="text-[10.4px]">
                      <span className="font-semibold text-zinc-900">{item.name}</span>
                      <p className="text-[9.6px] text-zinc-500">
                        {[item.issuer, formatCVDate(item.date, language)].filter(Boolean).join(" · ")}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            );
          }

          if (section === "languages") {
            return (
              <section key={section} className="pt-1 border-t border-zinc-200">
                <h2
                  className="font-display text-[11px] font-bold uppercase tracking-[0.14em] mb-2 pt-3"
                  style={{ color: accent }}
                >
                  {labels.sections.languages}
                </h2>
                <div className="flex flex-wrap gap-x-6 gap-y-1 text-[10.5px]">
                  {data.languages
                    .filter((l) => l.name.trim())
                    .map((l) => (
                      <span key={l.id}>
                        <span className="font-semibold text-zinc-900">{l.name}</span>{" "}
                        <span className="text-zinc-500">
                          ({labels.languageProficiencies[l.proficiency]})
                        </span>
                      </span>
                    ))}
                </div>
              </section>
            );
          }

          if (section === "custom") {
            return (
              <React.Fragment key={section}>
                {data.customSections.map((cs) => (
                  <section key={cs.id} className="pt-1 border-t border-zinc-200">
                    <h2
                      className="font-display text-[11px] font-bold uppercase tracking-[0.14em] mb-2 pt-3"
                      style={{ color: accent }}
                    >
                      {cs.title}
                    </h2>
                    <div className="space-y-2">
                      {cs.items.map((entry) => (
                        <div key={entry.id} className="grid grid-cols-12 gap-4">
                          <div className="col-span-3 text-right pr-2 text-[9.6px] text-zinc-500">
                            {formatCVDate(entry.date, language)}
                          </div>
                          <div className="col-span-9">
                            <p className="font-semibold text-[10.8px] text-zinc-950">{entry.title}</p>
                            {entry.subtitle && (
                              <p className="text-[10px] text-zinc-600">{entry.subtitle}</p>
                            )}
                            {entry.description && (
                              <p className="text-[10.2px] text-zinc-700 whitespace-pre-line">{entry.description}</p>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                ))}
              </React.Fragment>
            );
          }

          return null;
        })}
      </div>
    </div>
  );
}
