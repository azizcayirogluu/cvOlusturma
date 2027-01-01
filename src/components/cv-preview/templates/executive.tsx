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

export function ExecutivePreview({ cv }: { cv: CVRecord }) {
  const { data, language, accentColor } = cv;
  const accent = accentColor || "#18181b";
  const labels = getCVLabels(language);
  const contacts = getContactEntries(data);
  const sections = getVisibleSections(data);
  const skillGroups = groupSkillsByCategory(data.skills, labels.otherSkills);

  return (
    <div className="cv-a4-page font-serif text-zinc-900 px-14 py-12 text-[11.8px] leading-[1.52]">
      <header className="text-center pb-5 mb-6">
        <h1 className="text-[30px] font-semibold tracking-[0.06em] uppercase text-zinc-950 leading-tight">
          {data.personal.fullName.trim() || labels.emptyName}
        </h1>
        {data.personal.jobTitle.trim() && (
          <p
            className="mt-1.5 font-sans text-[11.5px] font-medium uppercase tracking-[0.2em]"
            style={{ color: accent }}
          >
            {data.personal.jobTitle}
          </p>
        )}
        <div
          className="mt-4 h-[3px] w-full border-t-[2px] border-b border-solid"
          style={{ borderColor: accent }}
        />
        {contacts.length > 0 && (
          <p className="mt-2.5 font-sans text-[10.5px] tracking-wide text-zinc-600 flex flex-wrap justify-center gap-x-4 gap-y-0.5">
            {contacts.map((c) => (
              <span key={c.kind}>{c.value}</span>
            ))}
          </p>
        )}
      </header>

      <div className="space-y-6">
        {sections.map((section) => {
          if (section === "summary") {
            return (
              <section key={section}>
                <div
                  className="border-l-2 pl-4 py-1 bg-zinc-50/80"
                  style={{ borderColor: accent }}
                >
                  <p className="text-[11.5px] text-zinc-800 italic leading-relaxed whitespace-pre-line">
                    {data.summary}
                  </p>
                </div>
              </section>
            );
          }

          if (section === "experience") {
            return (
              <section key={section}>
                <h2
                  className="font-sans text-[10.5px] font-bold uppercase tracking-[0.18em] mb-3 pb-1 border-b border-zinc-300"
                  style={{ color: accent }}
                >
                  {labels.sections.experience}
                </h2>
                <div className="space-y-4">
                  {data.experience.map((item) => (
                    <div key={item.id}>
                      <div className="flex items-baseline justify-between gap-4">
                        <h3 className="text-[13px] font-semibold text-zinc-950">
                          {item.company}
                        </h3>
                        <span className="font-sans text-[10.5px] text-zinc-600 shrink-0">
                          {formatDateRange(item.startDate, item.endDate, item.current, language)}
                        </span>
                      </div>
                      <p className="text-[11.5px] italic text-zinc-700">
                        {[item.position, item.location].filter(Boolean).join(" — ")}
                      </p>
                      {item.description.trim() && (
                        <p className="mt-1 text-[11.3px] text-zinc-800 whitespace-pre-line">
                          {item.description}
                        </p>
                      )}
                      {item.highlights.filter((h) => h.trim()).length > 0 && (
                        <ul className="mt-1.5 space-y-1 text-[11.2px] text-zinc-800 pl-4 list-disc">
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
                  className="font-sans text-[10.5px] font-bold uppercase tracking-[0.18em] mb-3 pb-1 border-b border-zinc-300"
                  style={{ color: accent }}
                >
                  {labels.sections.education}
                </h2>
                <div className="space-y-2.5">
                  {data.education.map((item) => (
                    <div key={item.id} className="flex items-baseline justify-between gap-4">
                      <div>
                        <h3 className="text-[12px] font-semibold text-zinc-950">
                          {item.school}
                        </h3>
                        <p className="text-[11.2px] italic text-zinc-700">
                          {cleanDegreeLine(item.degree, item.field)}
                          {item.gpa ? ` · ${labels.gpa}: ${item.gpa}` : ""}
                        </p>
                      </div>
                      <span className="font-sans text-[10.5px] text-zinc-600 shrink-0">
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
              <section key={section}>
                <h2
                  className="font-sans text-[10.5px] font-bold uppercase tracking-[0.18em] mb-2.5 pb-1 border-b border-zinc-300"
                  style={{ color: accent }}
                >
                  {labels.sections.skills}
                </h2>
                <div className="grid grid-cols-2 gap-x-6 gap-y-2">
                  {skillGroups.map((group) => (
                    <div key={group.category}>
                      <p className="font-sans text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                        {group.category}
                      </p>
                      <p className="text-[11.2px] text-zinc-800">
                        {group.items.map((s) => formatSkillLabel(s, labels.skillLevels)).join(" · ")}
                      </p>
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
                  className="font-sans text-[10.5px] font-bold uppercase tracking-[0.18em] mb-2.5 pb-1 border-b border-zinc-300"
                  style={{ color: accent }}
                >
                  {labels.sections.projects}
                </h2>
                <div className="space-y-2.5">
                  {data.projects.map((item) => (
                    <div key={item.id}>
                      <div className="flex items-baseline justify-between gap-4">
                        <h3 className="text-[12px] font-semibold text-zinc-950">
                          {item.name}
                          {item.role && <span className="font-normal italic text-zinc-600"> — {item.role}</span>}
                        </h3>
                        <span className="font-sans text-[10px] text-zinc-600 shrink-0">
                          {formatDateRange(item.startDate, item.endDate, false, language)}
                        </span>
                      </div>
                      {item.description && (
                        <p className="text-[11.2px] text-zinc-800 whitespace-pre-line">{item.description}</p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            );
          }

          if (section === "certifications") {
            return (
              <section key={section}>
                <h2
                  className="font-sans text-[10.5px] font-bold uppercase tracking-[0.18em] mb-2 pb-1 border-b border-zinc-300"
                  style={{ color: accent }}
                >
                  {labels.sections.certifications}
                </h2>
                <div className="grid grid-cols-2 gap-x-6 gap-y-1.5">
                  {data.certifications.map((item) => (
                    <div key={item.id} className="text-[11px]">
                      <span className="font-semibold text-zinc-950">{item.name}</span>
                      <p className="text-[10.5px] text-zinc-600">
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
              <section key={section}>
                <h2
                  className="font-sans text-[10.5px] font-bold uppercase tracking-[0.18em] mb-2 pb-1 border-b border-zinc-300"
                  style={{ color: accent }}
                >
                  {labels.sections.languages}
                </h2>
                <div className="flex flex-wrap gap-x-6 gap-y-1 text-[11.2px]">
                  {data.languages
                    .filter((l) => l.name.trim())
                    .map((l) => (
                      <span key={l.id}>
                        <span className="font-semibold text-zinc-950">{l.name}</span>{" "}
                        <span className="text-zinc-600 italic">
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
                  <section key={cs.id}>
                    <h2
                      className="font-sans text-[10.5px] font-bold uppercase tracking-[0.18em] mb-2.5 pb-1 border-b border-zinc-300"
                      style={{ color: accent }}
                    >
                      {cs.title}
                    </h2>
                    <div className="space-y-2">
                      {cs.items.map((entry) => (
                        <div key={entry.id}>
                          <div className="flex items-baseline justify-between gap-4">
                            <span className="font-semibold text-[11.5px] text-zinc-950">
                              {entry.title}
                            </span>
                            <span className="font-sans text-[10px] text-zinc-600 shrink-0">
                              {formatCVDate(entry.date, language)}
                            </span>
                          </div>
                          {entry.subtitle && (
                            <p className="text-[11px] italic text-zinc-700">{entry.subtitle}</p>
                          )}
                          {entry.description && (
                            <p className="text-[11px] text-zinc-800 whitespace-pre-line">{entry.description}</p>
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
