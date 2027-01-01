import * as React from "react";
import type { CVRecord } from "@/lib/schema";
import { getCVLabels } from "@/lib/i18n/cv-labels";
import { formatCVDate, formatDateRange } from "@/lib/date-utils";
import {
  cleanDegreeLine,
  getContactEntries,
  getVisibleSections,
  formatSkillLabel,
  groupSkillsByCategory,
} from "../template-helpers";

export function MinimalPreview({ cv }: { cv: CVRecord }) {
  const { data, language, accentColor } = cv;
  const accent = accentColor || "#18181b";
  const labels = getCVLabels(language);
  const contacts = getContactEntries(data);
  const sections = getVisibleSections(data);
  const skillGroups = groupSkillsByCategory(data.skills, labels.otherSkills);

  return (
    <div className="cv-a4-page font-sans text-zinc-900 px-12 py-12 text-[11px] leading-[1.52]">
      <header className="grid grid-cols-12 gap-6 pb-6 border-b border-zinc-200 mb-6 items-end">
        <div className="col-span-8">
          <h1 className="text-[28px] font-semibold tracking-[-0.03em] text-zinc-950 leading-none">
            {data.personal.fullName.trim() || labels.emptyName}
          </h1>
          {data.personal.jobTitle.trim() && (
            <p className="mt-2 text-[12.5px] font-normal text-zinc-500">
              {data.personal.jobTitle}
            </p>
          )}
        </div>
        <div className="col-span-4 space-y-0.5 text-right text-[10px] text-zinc-500 break-all">
          {contacts.map((c) => (
            <p key={c.kind}>{c.value}</p>
          ))}
        </div>
      </header>

      <div className="divide-y divide-zinc-100">
        {sections.map((section) => {
          if (section === "summary") {
            return (
              <section key={section} className="grid grid-cols-12 gap-6 py-4 first:pt-0">
                <h2
                  className="col-span-3 text-[10px] font-semibold uppercase tracking-[0.1em] pt-0.5"
                  style={{ color: accent }}
                >
                  {labels.sections.summary}
                </h2>
                <p className="col-span-9 text-[11px] text-zinc-700 whitespace-pre-line">
                  {data.summary}
                </p>
              </section>
            );
          }

          if (section === "experience") {
            return (
              <section key={section} className="grid grid-cols-12 gap-6 py-4">
                <h2
                  className="col-span-3 text-[10px] font-semibold uppercase tracking-[0.1em] pt-0.5"
                  style={{ color: accent }}
                >
                  {labels.sections.experience}
                </h2>
                <div className="col-span-9 space-y-4">
                  {data.experience.map((item) => (
                    <div key={item.id}>
                      <div className="flex items-baseline justify-between gap-3">
                        <h3 className="text-[12px] font-semibold text-zinc-950">
                          {item.position}
                          {item.company && (
                            <span className="font-normal text-zinc-500"> · {item.company}</span>
                          )}
                        </h3>
                        <span className="text-[10px] text-zinc-400 shrink-0 tabular-nums">
                          {formatDateRange(item.startDate, item.endDate, item.current, language)}
                        </span>
                      </div>
                      {item.description.trim() && (
                        <p className="mt-1 text-[10.8px] text-zinc-700 whitespace-pre-line">{item.description}</p>
                      )}
                      {item.highlights.filter((h) => h.trim()).length > 0 && (
                        <ul className="mt-1.5 space-y-0.5 text-[10.6px] text-zinc-600">
                          {item.highlights
                            .filter((h) => h.trim())
                            .map((h, i) => (
                              <li key={i} className="pl-3 relative">
                                <span className="absolute left-0 text-zinc-300">—</span>
                                {h}
                              </li>
                            ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            );
          }

          if (section === "education") {
            return (
              <section key={section} className="grid grid-cols-12 gap-6 py-4">
                <h2
                  className="col-span-3 text-[10px] font-semibold uppercase tracking-[0.1em] pt-0.5"
                  style={{ color: accent }}
                >
                  {labels.sections.education}
                </h2>
                <div className="col-span-9 space-y-2.5">
                  {data.education.map((item) => (
                    <div key={item.id} className="flex items-baseline justify-between gap-3">
                      <div>
                        <h3 className="text-[11.5px] font-semibold text-zinc-950">
                          {item.school}
                        </h3>
                        <p className="text-[10.6px] text-zinc-600">
                          {cleanDegreeLine(item.degree, item.field)}
                          {item.gpa ? ` · ${labels.gpa}: ${item.gpa}` : ""}
                        </p>
                      </div>
                      <span className="text-[10px] text-zinc-400 shrink-0 tabular-nums">
                        {formatDateRange(item.startDate, item.endDate, item.current, language)}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            );
          }

          if (section === "skills") {
            return (
              <section key={section} className="grid grid-cols-12 gap-6 py-4">
                <h2
                  className="col-span-3 text-[10px] font-semibold uppercase tracking-[0.1em] pt-0.5"
                  style={{ color: accent }}
                >
                  {labels.sections.skills}
                </h2>
                <div className="col-span-9 space-y-1.5">
                  {skillGroups.map((group) => (
                    <div key={group.category} className="flex gap-2 text-[10.8px]">
                      <span className="w-24 shrink-0 text-zinc-400 font-medium">
                        {group.category}
                      </span>
                      <span className="text-zinc-800">
                        {group.items.map((s) => formatSkillLabel(s, labels.skillLevels)).join(", ")}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            );
          }

          if (section === "projects") {
            return (
              <section key={section} className="grid grid-cols-12 gap-6 py-4">
                <h2
                  className="col-span-3 text-[10px] font-semibold uppercase tracking-[0.1em] pt-0.5"
                  style={{ color: accent }}
                >
                  {labels.sections.projects}
                </h2>
                <div className="col-span-9 space-y-2.5">
                  {data.projects.map((item) => (
                    <div key={item.id}>
                      <div className="flex items-baseline justify-between gap-3">
                        <h3 className="text-[11.5px] font-semibold text-zinc-950">
                          {item.name}
                          {item.role && (
                            <span className="font-normal text-zinc-500"> · {item.role}</span>
                          )}
                        </h3>
                        <span className="text-[10px] text-zinc-400 shrink-0 tabular-nums">
                          {formatDateRange(item.startDate, item.endDate, false, language)}
                        </span>
                      </div>
                      {item.technologies && (
                        <p className="text-[10px] text-zinc-400">{item.technologies}</p>
                      )}
                      {item.description && (
                        <p className="mt-0.5 text-[10.6px] text-zinc-600 whitespace-pre-line">{item.description}</p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            );
          }

          if (section === "certifications") {
            return (
              <section key={section} className="grid grid-cols-12 gap-6 py-4">
                <h2
                  className="col-span-3 text-[10px] font-semibold uppercase tracking-[0.1em] pt-0.5"
                  style={{ color: accent }}
                >
                  {labels.sections.certifications}
                </h2>
                <div className="col-span-9 space-y-1.5">
                  {data.certifications.map((item) => (
                    <div key={item.id} className="flex items-baseline justify-between gap-3 text-[10.8px]">
                      <span>
                        <span className="font-medium text-zinc-900">{item.name}</span>
                        {item.issuer ? ` — ${item.issuer}` : ""}
                      </span>
                      <span className="text-[10px] text-zinc-400 shrink-0 tabular-nums">
                        {formatCVDate(item.date, language)}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            );
          }

          if (section === "languages") {
            return (
              <section key={section} className="grid grid-cols-12 gap-6 py-4">
                <h2
                  className="col-span-3 text-[10px] font-semibold uppercase tracking-[0.1em] pt-0.5"
                  style={{ color: accent }}
                >
                  {labels.sections.languages}
                </h2>
                <div className="col-span-9 flex flex-wrap gap-x-6 gap-y-1 text-[10.8px]">
                  {data.languages
                    .filter((l) => l.name.trim())
                    .map((l) => (
                      <span key={l.id}>
                        <span className="font-medium text-zinc-900">{l.name}</span>{" "}
                        <span className="text-zinc-400">
                          {labels.languageProficiencies[l.proficiency]}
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
                  <section key={cs.id} className="grid grid-cols-12 gap-6 py-4">
                    <h2
                      className="col-span-3 text-[10px] font-semibold uppercase tracking-[0.1em] pt-0.5"
                      style={{ color: accent }}
                    >
                      {cs.title}
                    </h2>
                    <div className="col-span-9 space-y-2">
                      {cs.items.map((entry) => (
                        <div key={entry.id}>
                          <div className="flex items-baseline justify-between gap-3">
                            <span className="font-semibold text-[11px] text-zinc-900">
                              {entry.title}
                            </span>
                            <span className="text-[10px] text-zinc-400 shrink-0">
                              {formatCVDate(entry.date, language)}
                            </span>
                          </div>
                          {entry.subtitle && (
                            <p className="text-[10.5px] text-zinc-500">{entry.subtitle}</p>
                          )}
                          {entry.description && (
                            <p className="text-[10.6px] text-zinc-700 whitespace-pre-line">{entry.description}</p>
                          )}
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
