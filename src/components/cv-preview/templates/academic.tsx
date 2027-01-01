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
  type OrderableSectionKey,
} from "../template-helpers";

export function AcademicPreview({ cv }: { cv: CVRecord }) {
  const { data, language } = cv;
  const labels = getCVLabels(language);
  const contacts = getContactEntries(data);
  const visible = getVisibleSections(data);
  const skillGroups = groupSkillsByCategory(data.skills, labels.otherSkills);

  // Academic convention: prioritize Education & Research/Projects ahead of general items
  const priorityOrder: OrderableSectionKey[] = [
    "education",
    "summary",
    "experience",
    "projects",
    "certifications",
    "skills",
    "languages",
    "custom",
  ];
  const sections = priorityOrder.filter((k) => visible.includes(k));

  return (
    <div className="cv-a4-page font-serif text-zinc-900 px-12 py-10 text-[11.3px] leading-[1.44]">
      <header className="text-center pb-3.5 mb-5">
        <h1 className="text-[24px] font-bold tracking-[0.02em] text-zinc-950">
          {data.personal.fullName.trim() || labels.emptyName}
        </h1>
        {data.personal.jobTitle.trim() && (
          <p className="mt-0.5 text-[12px] italic text-zinc-700">
            {data.personal.jobTitle}
          </p>
        )}
        {contacts.length > 0 && (
          <p className="mt-1.5 text-[10.5px] text-zinc-700 flex flex-wrap justify-center gap-x-3 gap-y-0.5">
            {contacts.map((c, idx) => (
              <React.Fragment key={c.kind}>
                {idx > 0 && <span className="text-zinc-400">·</span>}
                <span>{c.value}</span>
              </React.Fragment>
            ))}
          </p>
        )}
      </header>

      <div className="space-y-4">
        {sections.map((section) => {
          if (section === "education") {
            return (
              <section key={section}>
                <h2 className="text-[11px] font-bold uppercase tracking-[0.12em] border-b border-zinc-800 pb-0.5 mb-2 text-zinc-950">
                  {labels.sections.education}
                </h2>
                <div className="space-y-2.5">
                  {data.education.map((item) => (
                    <div key={item.id} className="grid grid-cols-12 gap-3">
                      <div className="col-span-3 text-[10.5px] text-zinc-600 pt-0.5">
                        {formatDateRange(item.startDate, item.endDate, item.current, language)}
                      </div>
                      <div className="col-span-9">
                        <h3 className="font-bold text-[11.8px] text-zinc-950">
                          {item.school}
                          {item.location && (
                            <span className="font-normal text-zinc-600">, {item.location}</span>
                          )}
                        </h3>
                        <p className="text-[11px] italic text-zinc-800">
                          {cleanDegreeLine(item.degree, item.field)}
                          {item.gpa ? ` — ${labels.gpa}: ${item.gpa}` : ""}
                        </p>
                        {item.description && (
                          <p className="mt-0.5 text-[10.8px] text-zinc-700 whitespace-pre-line">
                            {item.description}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            );
          }

          if (section === "summary") {
            return (
              <section key={section}>
                <h2 className="text-[11px] font-bold uppercase tracking-[0.12em] border-b border-zinc-800 pb-0.5 mb-2 text-zinc-950">
                  {labels.sections.summary}
                </h2>
                <p className="text-[11px] text-zinc-800 whitespace-pre-line">
                  {data.summary}
                </p>
              </section>
            );
          }

          if (section === "experience") {
            return (
              <section key={section}>
                <h2 className="text-[11px] font-bold uppercase tracking-[0.12em] border-b border-zinc-800 pb-0.5 mb-2 text-zinc-950">
                  {labels.sections.experience}
                </h2>
                <div className="space-y-3">
                  {data.experience.map((item) => (
                    <div key={item.id} className="grid grid-cols-12 gap-3">
                      <div className="col-span-3 text-[10.5px] text-zinc-600 pt-0.5">
                        {formatDateRange(item.startDate, item.endDate, item.current, language)}
                      </div>
                      <div className="col-span-9">
                        <h3 className="font-bold text-[11.6px] text-zinc-950">
                          {item.position}
                        </h3>
                        <p className="text-[11px] italic text-zinc-700">
                          {[item.company, item.location].filter(Boolean).join(", ")}
                        </p>
                        {item.description.trim() && (
                          <p className="mt-0.5 text-[10.8px] text-zinc-800 whitespace-pre-line">
                            {item.description}
                          </p>
                        )}
                        {item.highlights.filter((h) => h.trim()).length > 0 && (
                          <ul className="mt-1 list-disc pl-4 space-y-0.5 text-[10.7px] text-zinc-800">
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

          if (section === "projects") {
            return (
              <section key={section}>
                <h2 className="text-[11px] font-bold uppercase tracking-[0.12em] border-b border-zinc-800 pb-0.5 mb-2 text-zinc-950">
                  {labels.sections.projects}
                </h2>
                <div className="space-y-2">
                  {data.projects.map((item) => (
                    <div key={item.id} className="grid grid-cols-12 gap-3">
                      <div className="col-span-3 text-[10.5px] text-zinc-600 pt-0.5">
                        {formatDateRange(item.startDate, item.endDate, false, language)}
                      </div>
                      <div className="col-span-9">
                        <h3 className="font-bold text-[11.4px] text-zinc-950">
                          {item.name}
                          {item.role && (
                            <span className="font-normal italic text-zinc-700"> ({item.role})</span>
                          )}
                        </h3>
                        {item.description && (
                          <p className="text-[10.8px] text-zinc-800 whitespace-pre-line">{item.description}</p>
                        )}
                        {item.technologies && (
                          <p className="text-[10.2px] text-zinc-600 italic">
                            {labels.technologies}: {item.technologies}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            );
          }

          if (section === "certifications") {
            return (
              <section key={section}>
                <h2 className="text-[11px] font-bold uppercase tracking-[0.12em] border-b border-zinc-800 pb-0.5 mb-2 text-zinc-950">
                  {labels.sections.certifications}
                </h2>
                <div className="space-y-1">
                  {data.certifications.map((item) => (
                    <div key={item.id} className="grid grid-cols-12 gap-3 text-[11px]">
                      <div className="col-span-3 text-[10.5px] text-zinc-600">
                        {formatCVDate(item.date, language)}
                      </div>
                      <div className="col-span-9">
                        <span className="font-bold text-zinc-950">{item.name}</span>
                        {item.issuer ? `, ${item.issuer}` : ""}
                        {item.credentialId ? ` (${item.credentialId})` : ""}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            );
          }

          if (section === "skills") {
            return (
              <section key={section}>
                <h2 className="text-[11px] font-bold uppercase tracking-[0.12em] border-b border-zinc-800 pb-0.5 mb-2 text-zinc-950">
                  {labels.sections.skills}
                </h2>
                <div className="space-y-1">
                  {skillGroups.map((group) => (
                    <div key={group.category} className="grid grid-cols-12 gap-3 text-[10.9px]">
                      <span className="col-span-3 font-bold text-zinc-900">
                        {group.category}
                      </span>
                      <span className="col-span-9 text-zinc-800">
                        {group.items.map((s) => formatSkillLabel(s, labels.skillLevels)).join(", ")}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            );
          }

          if (section === "languages") {
            return (
              <section key={section}>
                <h2 className="text-[11px] font-bold uppercase tracking-[0.12em] border-b border-zinc-800 pb-0.5 mb-2 text-zinc-950">
                  {labels.sections.languages}
                </h2>
                <p className="text-[11px] text-zinc-800">
                  {data.languages
                    .filter((l) => l.name.trim())
                    .map((l) => `${l.name} — ${labels.languageProficiencies[l.proficiency]}`)
                    .join("; ")}
                </p>
              </section>
            );
          }

          if (section === "custom") {
            return (
              <React.Fragment key={section}>
                {data.customSections.map((cs) => (
                  <section key={cs.id}>
                    <h2 className="text-[11px] font-bold uppercase tracking-[0.12em] border-b border-zinc-800 pb-0.5 mb-2 text-zinc-950">
                      {cs.title}
                    </h2>
                    <div className="space-y-1.5">
                      {cs.items.map((entry) => (
                        <div key={entry.id} className="grid grid-cols-12 gap-3">
                          <div className="col-span-3 text-[10.5px] text-zinc-600">
                            {formatCVDate(entry.date, language)}
                          </div>
                          <div className="col-span-9">
                            <span className="font-bold text-[11px] text-zinc-950">
                              {entry.title}
                            </span>
                            {entry.subtitle && (
                              <span className="italic text-zinc-700"> — {entry.subtitle}</span>
                            )}
                            {entry.description && (
                              <p className="text-[10.7px] text-zinc-800 whitespace-pre-line">{entry.description}</p>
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
