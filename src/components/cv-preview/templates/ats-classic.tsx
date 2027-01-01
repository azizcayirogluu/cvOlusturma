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

export function ATSClassicPreview({ cv }: { cv: CVRecord }) {
  const { data, language } = cv;
  const labels = getCVLabels(language);
  const contacts = getContactEntries(data);
  const sections = getVisibleSections(data);
  const skillGroups = groupSkillsByCategory(data.skills, labels.otherSkills);

  return (
    <div className="cv-a4-page font-serif text-zinc-900 px-12 py-11 text-[12px] leading-[1.48]">
      <header className="text-center pb-4 mb-4 border-b border-zinc-900">
        <h1 className="text-[26px] font-bold tracking-tight text-zinc-950 leading-tight">
          {data.personal.fullName.trim() || labels.emptyName}
        </h1>
        {data.personal.jobTitle.trim() && (
          <p className="mt-1 text-[13px] font-normal text-zinc-700">
            {data.personal.jobTitle}
          </p>
        )}
        {contacts.length > 0 && (
          <p className="mt-2 text-[11px] text-zinc-700 flex flex-wrap justify-center gap-x-2.5 gap-y-0.5">
            {contacts.map((c, idx) => (
              <React.Fragment key={c.kind}>
                {idx > 0 && <span className="text-zinc-400">|</span>}
                <span>{c.value}</span>
              </React.Fragment>
            ))}
          </p>
        )}
      </header>

      <div className="space-y-5">
        {sections.map((section) => {
          if (section === "summary") {
            return (
              <section key={section}>
                <h2 className="text-[11.5px] font-bold uppercase tracking-[0.09em] border-b border-zinc-400 pb-1 mb-2 text-zinc-950">
                  {labels.sections.summary}
                </h2>
                <p className="text-[11.5px] text-zinc-800 whitespace-pre-line">
                  {data.summary}
                </p>
              </section>
            );
          }

          if (section === "experience") {
            return (
              <section key={section}>
                <h2 className="text-[11.5px] font-bold uppercase tracking-[0.09em] border-b border-zinc-400 pb-1 mb-2.5 text-zinc-950">
                  {labels.sections.experience}
                </h2>
                <div className="space-y-3.5">
                  {data.experience.map((item) => (
                    <div key={item.id}>
                      <div className="flex items-baseline justify-between gap-4">
                        <h3 className="font-bold text-[12.5px] text-zinc-950">
                          {item.position}
                        </h3>
                        <span className="text-[10.5px] text-zinc-600 shrink-0">
                          {formatDateRange(item.startDate, item.endDate, item.current, language)}
                        </span>
                      </div>
                      {(item.company || item.location) && (
                        <p className="text-[11.5px] italic text-zinc-700">
                          {[item.company, item.location].filter(Boolean).join(" · ")}
                        </p>
                      )}
                      {item.description.trim() && (
                        <p className="mt-1 text-[11.5px] text-zinc-800 whitespace-pre-line">
                          {item.description}
                        </p>
                      )}
                      {item.highlights.filter((h) => h.trim()).length > 0 && (
                        <ul className="mt-1 list-disc pl-4 space-y-0.5 text-[11.5px] text-zinc-800">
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
                <h2 className="text-[11.5px] font-bold uppercase tracking-[0.09em] border-b border-zinc-400 pb-1 mb-2.5 text-zinc-950">
                  {labels.sections.education}
                </h2>
                <div className="space-y-2.5">
                  {data.education.map((item) => (
                    <div key={item.id}>
                      <div className="flex items-baseline justify-between gap-4">
                        <h3 className="font-bold text-[12px] text-zinc-950">
                          {item.school}
                        </h3>
                        <span className="text-[10.5px] text-zinc-600 shrink-0">
                          {formatDateRange(item.startDate, item.endDate, item.current, language)}
                        </span>
                      </div>
                      <p className="text-[11.5px] italic text-zinc-700">
                        {cleanDegreeLine(item.degree, item.field)}
                        {item.gpa ? ` · ${labels.gpa}: ${item.gpa}` : ""}
                      </p>
                      {item.description.trim() && (
                        <p className="mt-0.5 text-[11px] text-zinc-800 whitespace-pre-line">
                          {item.description}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            );
          }

          if (section === "skills") {
            return (
              <section key={section}>
                <h2 className="text-[11.5px] font-bold uppercase tracking-[0.09em] border-b border-zinc-400 pb-1 mb-2 text-zinc-950">
                  {labels.sections.skills}
                </h2>
                <div className="space-y-1">
                  {skillGroups.map((group) => (
                    <p key={group.category} className="text-[11.5px] text-zinc-800">
                      <span className="font-bold text-zinc-950">{group.category}:</span>{" "}
                      {group.items.map((s) => formatSkillLabel(s, labels.skillLevels)).join(", ")}
                    </p>
                  ))}
                </div>
              </section>
            );
          }

          if (section === "projects") {
            return (
              <section key={section}>
                <h2 className="text-[11.5px] font-bold uppercase tracking-[0.09em] border-b border-zinc-400 pb-1 mb-2.5 text-zinc-950">
                  {labels.sections.projects}
                </h2>
                <div className="space-y-2.5">
                  {data.projects.map((item) => (
                    <div key={item.id}>
                      <div className="flex items-baseline justify-between gap-4">
                        <h3 className="font-bold text-[12px] text-zinc-950">
                          {item.name}
                          {item.role && (
                            <span className="font-normal italic text-zinc-700"> — {item.role}</span>
                          )}
                        </h3>
                        <span className="text-[10.5px] text-zinc-600 shrink-0">
                          {formatDateRange(item.startDate, item.endDate, false, language)}
                        </span>
                      </div>
                      {item.technologies && (
                        <p className="text-[11px] text-zinc-600 italic">
                          {item.technologies}
                        </p>
                      )}
                      {item.description.trim() && (
                        <p className="mt-0.5 text-[11.5px] text-zinc-800 whitespace-pre-line">
                          {item.description}
                        </p>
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
                <h2 className="text-[11.5px] font-bold uppercase tracking-[0.09em] border-b border-zinc-400 pb-1 mb-2 text-zinc-950">
                  {labels.sections.certifications}
                </h2>
                <div className="space-y-1.5">
                  {data.certifications.map((item) => (
                    <div key={item.id} className="flex items-baseline justify-between gap-4 text-[11.5px]">
                      <span>
                        <span className="font-bold text-zinc-950">{item.name}</span>
                        {item.issuer ? ` — ${item.issuer}` : ""}
                        {item.credentialId ? ` (${labels.credentialId}: ${item.credentialId})` : ""}
                      </span>
                      <span className="text-[10.5px] text-zinc-600 shrink-0">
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
              <section key={section}>
                <h2 className="text-[11.5px] font-bold uppercase tracking-[0.09em] border-b border-zinc-400 pb-1 mb-2 text-zinc-950">
                  {labels.sections.languages}
                </h2>
                <p className="text-[11.5px] text-zinc-800">
                  {data.languages
                    .filter((l) => l.name.trim())
                    .map((l) => `${l.name} (${labels.languageProficiencies[l.proficiency]})`)
                    .join(" · ")}
                </p>
              </section>
            );
          }

          if (section === "custom") {
            return (
              <React.Fragment key={section}>
                {data.customSections.map((cs) => (
                  <section key={cs.id}>
                    <h2 className="text-[11.5px] font-bold uppercase tracking-[0.09em] border-b border-zinc-400 pb-1 mb-2 text-zinc-950">
                      {cs.title}
                    </h2>
                    <div className="space-y-2">
                      {cs.items.map((entry) => (
                        <div key={entry.id}>
                          <div className="flex items-baseline justify-between gap-4">
                            <span className="font-bold text-[11.5px] text-zinc-950">
                              {entry.title}
                            </span>
                            <span className="text-[10.5px] text-zinc-600 shrink-0">
                              {formatCVDate(entry.date, language)}
                            </span>
                          </div>
                          {entry.subtitle && (
                            <p className="text-[11px] italic text-zinc-700">
                              {entry.subtitle}
                            </p>
                          )}
                          {entry.description && (
                            <p className="text-[11.5px] text-zinc-800 whitespace-pre-line">
                              {entry.description}
                            </p>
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
