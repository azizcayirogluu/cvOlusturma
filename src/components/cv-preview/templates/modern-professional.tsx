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

const MAIN_ORDER = new Set(["summary", "experience", "projects", "education", "custom"]);

export function ModernProfessionalPreview({ cv }: { cv: CVRecord }) {
  const { data, language, accentColor } = cv;
  const accent = accentColor || "#1e3a8a";
  const labels = getCVLabels(language);
  const contacts = getContactEntries(data);
  const sections = getVisibleSections(data);
  const mainSections = sections.filter((s) => MAIN_ORDER.has(s));
  const skillGroups = groupSkillsByCategory(data.skills, labels.otherSkills);

  return (
    <div className="cv-a4-page font-sans text-zinc-800 text-[11.5px] leading-[1.48] flex flex-col">
      <div className="h-[6px] w-full shrink-0" style={{ backgroundColor: accent }} />

      <div className="flex flex-1">
        {/* Main Column */}
        <div className="w-[65%] px-9 py-8 space-y-5">
          <header className="pb-3 border-b border-zinc-200">
            <h1 className="font-display text-[26px] font-bold tracking-tight text-zinc-950 leading-tight">
              {data.personal.fullName.trim() || labels.emptyName}
            </h1>
            {data.personal.jobTitle.trim() && (
              <p
                className="mt-1 text-[13px] font-medium"
                style={{ color: accent }}
              >
                {data.personal.jobTitle}
              </p>
            )}
          </header>

          {mainSections.map((section) => {
            if (section === "summary") {
              return (
                <section key={section}>
                  <h2
                    className="text-[10.5px] font-bold uppercase tracking-[0.12em] mb-2"
                    style={{ color: accent }}
                  >
                    {labels.sections.summary}
                  </h2>
                  <p className="text-[11px] text-zinc-700 whitespace-pre-line leading-relaxed">
                    {data.summary}
                  </p>
                </section>
              );
            }

            if (section === "experience") {
              return (
                <section key={section}>
                  <h2
                    className="text-[10.5px] font-bold uppercase tracking-[0.12em] mb-2.5"
                    style={{ color: accent }}
                  >
                    {labels.sections.experience}
                  </h2>
                  <div className="space-y-4">
                    {data.experience.map((item) => (
                      <div key={item.id}>
                        <div className="flex items-baseline justify-between gap-2">
                          <h3 className="text-[12.5px] font-semibold text-zinc-950">
                            {item.position}
                          </h3>
                          <span className="text-[10px] font-medium text-zinc-500 shrink-0">
                            {formatDateRange(item.startDate, item.endDate, item.current, language)}
                          </span>
                        </div>
                        {(item.company || item.location) && (
                          <p className="text-[11px] font-medium text-zinc-600">
                            {[item.company, item.location].filter(Boolean).join(" · ")}
                          </p>
                        )}
                        {item.description.trim() && (
                          <p className="mt-1 text-[11px] text-zinc-700 whitespace-pre-line">
                            {item.description}
                          </p>
                        )}
                        {item.highlights.filter((h) => h.trim()).length > 0 && (
                          <ul className="mt-1.5 space-y-1 text-[10.8px] text-zinc-700 list-disc pl-4">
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
                  <h2
                    className="text-[10.5px] font-bold uppercase tracking-[0.12em] mb-2.5"
                    style={{ color: accent }}
                  >
                    {labels.sections.projects}
                  </h2>
                  <div className="space-y-3">
                    {data.projects.map((item) => (
                      <div key={item.id}>
                        <div className="flex items-baseline justify-between gap-2">
                          <h3 className="text-[12px] font-semibold text-zinc-950">
                            {item.name}
                            {item.role && (
                              <span className="font-normal text-zinc-500"> · {item.role}</span>
                            )}
                          </h3>
                          <span className="text-[10px] text-zinc-500 shrink-0">
                            {formatDateRange(item.startDate, item.endDate, false, language)}
                          </span>
                        </div>
                        {item.technologies && (
                          <p className="text-[10.5px] font-medium text-zinc-500">
                            {item.technologies}
                          </p>
                        )}
                        {item.description.trim() && (
                          <p className="mt-0.5 text-[11px] text-zinc-700 whitespace-pre-line">
                            {item.description}
                          </p>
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
                  <h2
                    className="text-[10.5px] font-bold uppercase tracking-[0.12em] mb-2.5"
                    style={{ color: accent }}
                  >
                    {labels.sections.education}
                  </h2>
                  <div className="space-y-2.5">
                    {data.education.map((item) => (
                      <div key={item.id}>
                        <div className="flex items-baseline justify-between gap-2">
                          <h3 className="text-[12px] font-semibold text-zinc-950">
                            {item.school}
                          </h3>
                          <span className="text-[10px] text-zinc-500 shrink-0">
                            {formatDateRange(item.startDate, item.endDate, item.current, language)}
                          </span>
                        </div>
                        <p className="text-[11px] text-zinc-700">
                          {cleanDegreeLine(item.degree, item.field)}
                          {item.gpa ? ` · ${labels.gpa}: ${item.gpa}` : ""}
                        </p>
                        {item.description && (
                          <p className="mt-0.5 text-[10.5px] text-zinc-600 whitespace-pre-line">
                            {item.description}
                          </p>
                        )}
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
                      <h2
                        className="text-[10.5px] font-bold uppercase tracking-[0.12em] mb-2"
                        style={{ color: accent }}
                      >
                        {cs.title}
                      </h2>
                      <div className="space-y-2">
                        {cs.items.map((entry) => (
                          <div key={entry.id}>
                            <div className="flex items-baseline justify-between gap-2">
                              <span className="text-[11.5px] font-semibold text-zinc-950">
                                {entry.title}
                              </span>
                              <span className="text-[10px] text-zinc-500 shrink-0">
                                {formatCVDate(entry.date, language)}
                              </span>
                            </div>
                            {entry.subtitle && (
                              <p className="text-[10.5px] text-zinc-600">{entry.subtitle}</p>
                            )}
                            {entry.description && (
                              <p className="text-[10.8px] text-zinc-700 whitespace-pre-line">{entry.description}</p>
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

        {/* Right Sidebar */}
        <aside className="w-[35%] bg-zinc-50/90 border-l border-zinc-200 px-6 py-8 space-y-6">
          {contacts.length > 0 && (
            <section className="space-y-1.5">
              <h2
                className="text-[10px] font-bold uppercase tracking-[0.12em] pb-1 border-b border-zinc-200"
                style={{ color: accent }}
              >
                {language === "tr" ? "İletişim" : "Contact"}
              </h2>
              <ul className="space-y-1.5 pt-1 text-[10.5px] text-zinc-700 break-all">
                {contacts.map((c) => (
                  <li key={c.kind}>
                    <span className="block text-[9.5px] uppercase tracking-wider text-zinc-400">
                      {labels.contact[c.kind]}
                    </span>
                    <span className="font-medium text-zinc-800">{c.value}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {data.sectionVisibility.skills && data.skills.length > 0 && (
            <section className="space-y-2.5">
              <h2
                className="text-[10px] font-bold uppercase tracking-[0.12em] pb-1 border-b border-zinc-200"
                style={{ color: accent }}
              >
                {labels.sections.skills}
              </h2>
              <div className="space-y-2.5">
                {skillGroups.map((group) => (
                  <div key={group.category}>
                    <p className="text-[10px] font-semibold text-zinc-500 mb-1">
                      {group.category}
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {group.items.map((skill) => (
                        <span
                          key={skill.id}
                          className="rounded border border-zinc-200 bg-white px-1.5 py-0.5 text-[10px] font-medium text-zinc-800"
                        >
                          {formatSkillLabel(skill, labels.skillLevels)}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {data.sectionVisibility.languages && data.languages.length > 0 && (
            <section className="space-y-2">
              <h2
                className="text-[10px] font-bold uppercase tracking-[0.12em] pb-1 border-b border-zinc-200"
                style={{ color: accent }}
              >
                {labels.sections.languages}
              </h2>
              <div className="space-y-1.5">
                {data.languages
                  .filter((l) => l.name.trim())
                  .map((lang) => (
                    <div key={lang.id} className="flex items-center justify-between gap-2 text-[10.5px]">
                      <span className="font-medium text-zinc-900">{lang.name}</span>
                      <span className="text-[10px] text-zinc-500 text-right">
                        {labels.languageProficiencies[lang.proficiency]}
                      </span>
                    </div>
                  ))}
              </div>
            </section>
          )}

          {data.sectionVisibility.certifications && data.certifications.length > 0 && (
            <section className="space-y-2">
              <h2
                className="text-[10px] font-bold uppercase tracking-[0.12em] pb-1 border-b border-zinc-200"
                style={{ color: accent }}
              >
                {labels.sections.certifications}
              </h2>
              <div className="space-y-2">
                {data.certifications.map((cert) => (
                  <div key={cert.id} className="text-[10.5px]">
                    <p className="font-semibold text-zinc-900 leading-snug">{cert.name}</p>
                    <p className="text-[10px] text-zinc-600">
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
