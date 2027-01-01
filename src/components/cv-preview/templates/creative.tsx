import * as React from "react";
import type { CVRecord } from "@/lib/schema";
import { getCVLabels, getProficiencyDots } from "@/lib/i18n/cv-labels";
import { formatCVDate, formatDateRange } from "@/lib/date-utils";
import { getInitials } from "@/lib/utils";
import {
  cleanDegreeLine,
  getContactEntries,
  formatSkillLabel,
  getVisibleSections,
} from "../template-helpers";

const MAIN_ORDER = new Set(["summary", "experience", "projects", "education", "custom"]);

export function CreativePreview({ cv }: { cv: CVRecord }) {
  const { data, language, accentColor } = cv;
  const accent = accentColor || "#0f766e";
  const labels = getCVLabels(language);
  const contacts = getContactEntries(data);
  const sections = getVisibleSections(data);
  const mainSections = sections.filter((s) => MAIN_ORDER.has(s));

  return (
    <div className="cv-a4-page font-sans text-zinc-800 text-[11.2px] leading-[1.48] flex">
      {/* High-contrast Dark Left Sidebar */}
      <aside className="w-[34%] bg-zinc-900 text-zinc-100 px-7 py-9 flex flex-col gap-6 shrink-0">
        <div className="space-y-4">
          <div
            className="h-14 w-14 rounded-xl flex items-center justify-center text-white font-display text-[20px] font-bold tracking-tight"
            style={{ backgroundColor: accent }}
          >
            {getInitials(data.personal.fullName)}
          </div>
          <div>
            <h1 className="font-display text-[22px] font-bold text-white leading-tight tracking-tight">
              {data.personal.fullName.trim() || labels.emptyName}
            </h1>
            {data.personal.jobTitle.trim() && (
              <p className="mt-1 text-[11.5px] font-medium text-zinc-300">
                {data.personal.jobTitle}
              </p>
            )}
          </div>
        </div>

        {contacts.length > 0 && (
          <section className="space-y-2 border-t border-zinc-800 pt-5">
            <h2 className="text-[9.5px] font-bold uppercase tracking-[0.16em] text-zinc-400">
              {language === "tr" ? "İletişim" : "Contact"}
            </h2>
            <ul className="space-y-1.5 text-[10.5px] text-zinc-200 break-all">
              {contacts.map((c) => (
                <li key={c.kind}>
                  <span className="block text-[9px] uppercase tracking-wider text-zinc-500">
                    {labels.contact[c.kind]}
                  </span>
                  <span>{c.value}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {data.sectionVisibility.skills && data.skills.length > 0 && (
          <section className="space-y-2.5 border-t border-zinc-800 pt-5">
            <h2 className="text-[9.5px] font-bold uppercase tracking-[0.16em] text-zinc-400">
              {labels.sections.skills}
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {data.skills
                .filter((s) => s.name.trim())
                .map((skill) => (
                  <span
                    key={skill.id}
                    className="rounded-md bg-zinc-800 border border-zinc-700/80 px-2 py-0.5 text-[10px] font-medium text-zinc-100"
                  >
                    {formatSkillLabel(skill, labels.skillLevels)}
                  </span>
                ))}
            </div>
          </section>
        )}

        {data.sectionVisibility.languages && data.languages.length > 0 && (
          <section className="space-y-2.5 border-t border-zinc-800 pt-5">
            <h2 className="text-[9.5px] font-bold uppercase tracking-[0.16em] text-zinc-400">
              {labels.sections.languages}
            </h2>
            <div className="space-y-2">
              {data.languages
                .filter((l) => l.name.trim())
                .map((lang) => {
                  const dots = getProficiencyDots(lang.proficiency);
                  return (
                    <div key={lang.id} className="space-y-1">
                      <div className="flex items-center justify-between text-[10.5px]">
                        <span className="font-medium text-zinc-100">{lang.name}</span>
                        <span className="text-[9.5px] text-zinc-400">
                          {labels.languageProficiencies[lang.proficiency]}
                        </span>
                      </div>
                      <div className="flex gap-1">
                        {[1, 2, 3, 4, 5].map((i) => (
                          <span
                            key={i}
                            className="h-1.5 flex-1 rounded-full"
                            style={{
                              backgroundColor: i <= dots ? accent : "#27272a",
                            }}
                          />
                        ))}
                      </div>
                    </div>
                  );
                })}
            </div>
          </section>
        )}

        {data.sectionVisibility.certifications && data.certifications.length > 0 && (
          <section className="space-y-2 border-t border-zinc-800 pt-5">
            <h2 className="text-[9.5px] font-bold uppercase tracking-[0.16em] text-zinc-400">
              {labels.sections.certifications}
            </h2>
            <div className="space-y-2">
              {data.certifications.map((cert) => (
                <div key={cert.id} className="text-[10.2px]">
                  <p className="font-medium text-zinc-100 leading-snug">{cert.name}</p>
                  <p className="text-[9.5px] text-zinc-400">
                    {[cert.issuer, formatCVDate(cert.date, language)].filter(Boolean).join(" · ")}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}
      </aside>

      {/* Main Light Content Area */}
      <main className="flex-1 px-9 py-9 space-y-6 bg-white">
        {mainSections.map((section) => {
          if (section === "summary") {
            return (
              <section key={section}>
                <div className="flex items-center gap-2 mb-2">
                  <span
                    className="h-2 w-2 rounded-full shrink-0"
                    style={{ backgroundColor: accent }}
                  />
                  <h2 className="font-display text-[11px] font-bold uppercase tracking-[0.12em] text-zinc-900">
                    {labels.sections.summary}
                  </h2>
                </div>
                <p className="text-[11px] text-zinc-700 leading-relaxed whitespace-pre-line">
                  {data.summary}
                </p>
              </section>
            );
          }

          if (section === "experience") {
            return (
              <section key={section}>
                <div className="flex items-center gap-2 mb-3">
                  <span
                    className="h-2 w-2 rounded-full shrink-0"
                    style={{ backgroundColor: accent }}
                  />
                  <h2 className="font-display text-[11px] font-bold uppercase tracking-[0.12em] text-zinc-900">
                    {labels.sections.experience}
                  </h2>
                </div>
                <div className="space-y-4 border-l border-zinc-200 pl-4 ml-1">
                  {data.experience.map((item) => (
                    <div key={item.id} className="relative">
                      <span
                        className="absolute -left-[20.5px] top-1.5 h-2 w-2 rounded-full border-2 border-white"
                        style={{ backgroundColor: accent }}
                      />
                      <div className="flex items-baseline justify-between gap-2">
                        <h3 className="text-[12.2px] font-bold text-zinc-950">
                          {item.position}
                        </h3>
                        <span className="text-[9.8px] font-medium text-zinc-500 shrink-0">
                          {formatDateRange(item.startDate, item.endDate, item.current, language)}
                        </span>
                      </div>
                      {(item.company || item.location) && (
                        <p className="text-[10.8px] font-medium" style={{ color: accent }}>
                          {[item.company, item.location].filter(Boolean).join(" · ")}
                        </p>
                      )}
                      {item.description.trim() && (
                        <p className="mt-1 text-[10.8px] text-zinc-700 whitespace-pre-line">{item.description}</p>
                      )}
                      {item.highlights.filter((h) => h.trim()).length > 0 && (
                        <ul className="mt-1 list-disc pl-4 space-y-0.5 text-[10.6px] text-zinc-700">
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
            );
          }

          if (section === "projects") {
            return (
              <section key={section}>
                <div className="flex items-center gap-2 mb-2.5">
                  <span
                    className="h-2 w-2 rounded-full shrink-0"
                    style={{ backgroundColor: accent }}
                  />
                  <h2 className="font-display text-[11px] font-bold uppercase tracking-[0.12em] text-zinc-900">
                    {labels.sections.projects}
                  </h2>
                </div>
                <div className="grid grid-cols-1 gap-2.5">
                  {data.projects.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-md border border-zinc-200 bg-zinc-50/60 px-3.5 py-2.5"
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <h3 className="text-[11.5px] font-bold text-zinc-950">
                          {item.name}
                          {item.role && (
                            <span className="font-normal text-zinc-500"> · {item.role}</span>
                          )}
                        </h3>
                        <span className="text-[9.5px] text-zinc-500 shrink-0">
                          {formatDateRange(item.startDate, item.endDate, false, language)}
                        </span>
                      </div>
                      {item.technologies && (
                        <p className="text-[9.8px] font-medium mt-0.5" style={{ color: accent }}>
                          {item.technologies}
                        </p>
                      )}
                      {item.description && (
                        <p className="mt-1 text-[10.5px] text-zinc-700 whitespace-pre-line">{item.description}</p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            );
          }

          if (section === "education") {
            return (
              <section key={section}>
                <div className="flex items-center gap-2 mb-2.5">
                  <span
                    className="h-2 w-2 rounded-full shrink-0"
                    style={{ backgroundColor: accent }}
                  />
                  <h2 className="font-display text-[11px] font-bold uppercase tracking-[0.12em] text-zinc-900">
                    {labels.sections.education}
                  </h2>
                </div>
                <div className="space-y-2.5">
                  {data.education.map((item) => (
                    <div key={item.id}>
                      <div className="flex items-baseline justify-between gap-2">
                        <h3 className="text-[11.8px] font-bold text-zinc-950">
                          {item.school}
                        </h3>
                        <span className="text-[9.8px] text-zinc-500 shrink-0">
                          {formatDateRange(item.startDate, item.endDate, item.current, language)}
                        </span>
                      </div>
                      <p className="text-[10.8px] text-zinc-700">
                        {cleanDegreeLine(item.degree, item.field)}
                        {item.gpa ? ` · ${labels.gpa}: ${item.gpa}` : ""}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            );
          }

          if (section === "custom") {
            return (
              <React.Fragment key={section}>
                {data.customSections.map((cs) => (
                  <section key={cs.id}>
                    <div className="flex items-center gap-2 mb-2.5">
                      <span
                        className="h-2 w-2 rounded-full shrink-0"
                        style={{ backgroundColor: accent }}
                      />
                      <h2 className="font-display text-[11px] font-bold uppercase tracking-[0.12em] text-zinc-900">
                        {cs.title}
                      </h2>
                    </div>
                    <div className="space-y-2">
                      {cs.items.map((entry) => (
                        <div key={entry.id}>
                          <div className="flex items-baseline justify-between gap-2">
                            <span className="text-[11.2px] font-semibold text-zinc-950">
                              {entry.title}
                            </span>
                            <span className="text-[9.8px] text-zinc-500 shrink-0">
                              {formatCVDate(entry.date, language)}
                            </span>
                          </div>
                          {entry.subtitle && (
                            <p className="text-[10.5px] text-zinc-600">{entry.subtitle}</p>
                          )}
                          {entry.description && (
                            <p className="text-[10.5px] text-zinc-700 whitespace-pre-line">{entry.description}</p>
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
      </main>
    </div>
  );
}
