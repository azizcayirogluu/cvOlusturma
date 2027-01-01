import * as React from "react";
import type { CVRecord } from "@/lib/schema";
import { getCVLabels, getProficiencyDots } from "@/lib/i18n/cv-labels";
import { formatCVDate, formatDateRange } from "@/lib/date-utils";
import {
  cleanDegreeLine,
  formatSkillLabel,
  getContactEntries,
  getVisibleSections,
  groupSkillsByCategory,
} from "../template-helpers";

const MAIN_ORDER = new Set(["summary", "experience", "projects", "education", "custom"]);

export function CorporatePreview({ cv }: { cv: CVRecord }) {
  const { data, language, accentColor } = cv;
  const accent = accentColor || "#122B45";
  const labels = getCVLabels(language);
  const contacts = getContactEntries(data);
  const sections = getVisibleSections(data);
  const mainSections = sections.filter((s) => MAIN_ORDER.has(s));
  const skillGroups = groupSkillsByCategory(data.skills, labels.otherSkills);

  return (
    <div className="cv-a4-page font-sans text-zinc-800 text-[11px] leading-[1.48] flex flex-col">
      {/* Full-width Navy Banner */}
      <header
        className="px-10 py-7 text-white shrink-0"
        style={{ backgroundColor: accent }}
      >
        <h1 className="font-display text-[28px] font-bold tracking-tight leading-tight">
          {data.personal.fullName.trim() || labels.emptyName}
        </h1>
        {data.personal.jobTitle.trim() && (
          <p className="mt-1 text-[13px] font-medium text-white/80 tracking-wide">
            {data.personal.jobTitle}
          </p>
        )}
        <div className="mt-3 h-[2px] w-14 bg-[#36B69A] rounded-full" />
      </header>

      <div className="flex flex-1">
        {/* Left Structured Sidebar */}
        <aside className="w-[33%] bg-slate-50/90 border-r border-slate-200 px-6 py-7 space-y-6 shrink-0">
          {contacts.length > 0 && (
            <section className="space-y-2">
              <h2
                className="text-[10px] font-bold uppercase tracking-[0.14em] pb-1 border-b border-slate-300"
                style={{ color: accent }}
              >
                {language === "tr" ? "İletişim" : "Contact"}
              </h2>
              <ul className="space-y-2 pt-0.5 text-[10.2px] text-zinc-700 break-all">
                {contacts.map((c) => (
                  <li key={c.kind}>
                    <span className="block text-[9px] uppercase tracking-wider text-zinc-400">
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
                className="text-[10px] font-bold uppercase tracking-[0.14em] pb-1 border-b border-slate-300"
                style={{ color: accent }}
              >
                {labels.sections.skills}
              </h2>
              <div className="space-y-2.5">
                {skillGroups.map((group) => (
                  <div key={group.category}>
                    <p className="text-[9.8px] font-semibold text-zinc-500 mb-1">
                      {group.category}
                    </p>
                    <ul className="space-y-1 text-[10.2px] text-zinc-800">
                      {group.items.map((skill) => (
                        <li key={skill.id} className="flex items-start gap-1.5">
                          <span
                            className="mt-1.5 h-1.5 w-1.5 rounded-full shrink-0"
                            style={{ backgroundColor: accent }}
                          />
                          <span>{formatSkillLabel(skill, labels.skillLevels)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          )}

          {data.sectionVisibility.languages && data.languages.length > 0 && (
            <section className="space-y-2">
              <h2
                className="text-[10px] font-bold uppercase tracking-[0.14em] pb-1 border-b border-slate-300"
                style={{ color: accent }}
              >
                {labels.sections.languages}
              </h2>
              <div className="space-y-2">
                {data.languages
                  .filter((l) => l.name.trim())
                  .map((lang) => {
                    const dots = getProficiencyDots(lang.proficiency);
                    return (
                      <div key={lang.id} className="space-y-0.5">
                        <div className="flex items-center justify-between text-[10.2px]">
                          <span className="font-semibold text-zinc-900">{lang.name}</span>
                          <span className="text-[9.2px] text-zinc-500">
                            {labels.languageProficiencies[lang.proficiency]}
                          </span>
                        </div>
                        <div className="flex gap-1">
                          {[1, 2, 3, 4, 5].map((i) => (
                            <span
                              key={i}
                              className="h-1 flex-1 rounded-full"
                              style={{
                                backgroundColor: i <= dots ? accent : "#e2e8f0",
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
            <section className="space-y-2">
              <h2
                className="text-[10px] font-bold uppercase tracking-[0.14em] pb-1 border-b border-slate-300"
                style={{ color: accent }}
              >
                {labels.sections.certifications}
              </h2>
              <div className="space-y-2">
                {data.certifications.map((cert) => (
                  <div key={cert.id} className="text-[10px]">
                    <p className="font-semibold text-zinc-900 leading-snug">{cert.name}</p>
                    <p className="text-[9.4px] text-zinc-500">
                      {[cert.issuer, formatCVDate(cert.date, language)].filter(Boolean).join(" · ")}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </aside>

        {/* Right Main Narrative */}
        <main className="flex-1 px-8 py-7 space-y-5 bg-white">
          {mainSections.map((section) => {
            if (section === "summary") {
              return (
                <section key={section}>
                  <h2
                    className="text-[10.5px] font-bold uppercase tracking-[0.14em] pb-1 mb-2 border-b-2"
                    style={{ color: accent, borderColor: accent }}
                  >
                    {labels.sections.summary}
                  </h2>
                  <p className="text-[10.8px] text-zinc-700 leading-relaxed whitespace-pre-line">
                    {data.summary}
                  </p>
                </section>
              );
            }

            if (section === "experience") {
              return (
                <section key={section}>
                  <h2
                    className="text-[10.5px] font-bold uppercase tracking-[0.14em] pb-1 mb-3 border-b-2"
                    style={{ color: accent, borderColor: accent }}
                  >
                    {labels.sections.experience}
                  </h2>
                  <div className="space-y-4">
                    {data.experience.map((item) => (
                      <div key={item.id}>
                        <div className="flex items-baseline justify-between gap-2">
                          <h3 className="text-[12px] font-bold text-zinc-950">
                            {item.position}
                          </h3>
                          <span className="text-[9.8px] font-medium text-zinc-500 shrink-0 tabular-nums">
                            {formatDateRange(item.startDate, item.endDate, item.current, language)}
                          </span>
                        </div>
                        {(item.company || item.location) && (
                          <p className="text-[10.5px] font-semibold" style={{ color: accent }}>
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
                    ))}
                  </div>
                </section>
              );
            }

            if (section === "education") {
              return (
                <section key={section}>
                  <h2
                    className="text-[10.5px] font-bold uppercase tracking-[0.14em] pb-1 mb-2.5 border-b-2"
                    style={{ color: accent, borderColor: accent }}
                  >
                    {labels.sections.education}
                  </h2>
                  <div className="space-y-2.5">
                    {data.education.map((item) => (
                      <div key={item.id}>
                        <div className="flex items-baseline justify-between gap-2">
                          <h3 className="text-[11.5px] font-bold text-zinc-950">{item.school}</h3>
                          <span className="text-[9.8px] text-zinc-500 shrink-0 tabular-nums">
                            {formatDateRange(item.startDate, item.endDate, item.current, language)}
                          </span>
                        </div>
                        <p className="text-[10.5px] text-zinc-700">
                          {cleanDegreeLine(item.degree, item.field)}
                          {item.gpa ? ` · ${labels.gpa}: ${item.gpa}` : ""}
                        </p>
                        {item.description && (
                          <p className="mt-0.5 text-[10.2px] text-zinc-600 whitespace-pre-line">{item.description}</p>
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
                    className="text-[10.5px] font-bold uppercase tracking-[0.14em] pb-1 mb-2.5 border-b-2"
                    style={{ color: accent, borderColor: accent }}
                  >
                    {labels.sections.projects}
                  </h2>
                  <div className="space-y-2.5">
                    {data.projects.map((item) => (
                      <div key={item.id}>
                        <div className="flex items-baseline justify-between gap-2">
                          <h3 className="text-[11.5px] font-bold text-zinc-950">
                            {item.name}
                            {item.role && (
                              <span className="font-normal text-zinc-500"> · {item.role}</span>
                            )}
                          </h3>
                          <span className="text-[9.8px] text-zinc-500 shrink-0 tabular-nums">
                            {formatDateRange(item.startDate, item.endDate, false, language)}
                          </span>
                        </div>
                        {item.technologies && (
                          <p className="text-[10px] font-medium text-zinc-500">
                            {item.technologies}
                          </p>
                        )}
                        {item.description && (
                          <p className="mt-0.5 text-[10.5px] text-zinc-700 whitespace-pre-line">{item.description}</p>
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
                        className="text-[10.5px] font-bold uppercase tracking-[0.14em] pb-1 mb-2 border-b-2"
                        style={{ color: accent, borderColor: accent }}
                      >
                        {cs.title}
                      </h2>
                      <div className="space-y-2">
                        {cs.items.map((entry) => (
                          <div key={entry.id}>
                            <div className="flex items-baseline justify-between gap-2">
                              <span className="text-[11px] font-semibold text-zinc-950">
                                {entry.title}
                              </span>
                              <span className="text-[9.8px] text-zinc-500 shrink-0">
                                {formatCVDate(entry.date, language)}
                              </span>
                            </div>
                            {entry.subtitle && (
                              <p className="text-[10.2px] text-zinc-600">{entry.subtitle}</p>
                            )}
                            {entry.description && (
                              <p className="text-[10.4px] text-zinc-700 whitespace-pre-line">{entry.description}</p>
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
    </div>
  );
}
