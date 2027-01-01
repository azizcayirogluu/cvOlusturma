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

export function CompactPreview({ cv }: { cv: CVRecord }) {
  const { data, language, accentColor } = cv;
  const accent = accentColor || "#1e3a8a";
  const labels = getCVLabels(language);
  const contacts = getContactEntries(data);
  const sections = getVisibleSections(data);
  const skillGroups = groupSkillsByCategory(data.skills, labels.otherSkills);

  return (
    <div className="cv-a4-page font-sans text-zinc-800 px-8 py-7 text-[10px] leading-[1.36]">
      <header
        className="flex items-end justify-between gap-4 pb-2.5 mb-3.5 border-b-2"
        style={{ borderColor: accent }}
      >
        <div>
          <h1 className="text-[22px] font-bold tracking-tight text-zinc-950 leading-none">
            {data.personal.fullName.trim() || labels.emptyName}
          </h1>
          {data.personal.jobTitle.trim() && (
            <p className="mt-1 text-[11px] font-semibold" style={{ color: accent }}>
              {data.personal.jobTitle}
            </p>
          )}
        </div>
        {contacts.length > 0 && (
          <p className="text-right text-[9px] text-zinc-600 max-w-[340px] leading-snug break-words">
            {contacts.map((c) => c.value).join(" · ")}
          </p>
        )}
      </header>

      <div className="grid grid-cols-12 gap-5">
        {/* Dense Main Column */}
        <main className="col-span-8 space-y-3.5">
          {sections.includes("summary") && (
            <section>
              <h2
                className="text-[9px] font-bold uppercase tracking-[0.12em] mb-1 pb-0.5 border-b border-zinc-200"
                style={{ color: accent }}
              >
                {labels.sections.summary}
              </h2>
              <p className="text-[9.8px] text-zinc-700 whitespace-pre-line">{data.summary}</p>
            </section>
          )}

          {sections.includes("experience") && (
            <section>
              <h2
                className="text-[9px] font-bold uppercase tracking-[0.12em] mb-1.5 pb-0.5 border-b border-zinc-200"
                style={{ color: accent }}
              >
                {labels.sections.experience}
              </h2>
              <div className="space-y-2.5">
                {data.experience.map((item) => (
                  <div key={item.id}>
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="text-[10.4px] font-bold text-zinc-950">
                        {item.position}
                        {item.company && (
                          <span className="font-medium text-zinc-600"> — {item.company}</span>
                        )}
                      </h3>
                      <span className="text-[8.8px] text-zinc-500 shrink-0 tabular-nums">
                        {formatDateRange(item.startDate, item.endDate, item.current, language)}
                      </span>
                    </div>
                    {item.description.trim() && (
                      <p className="mt-0.5 text-[9.5px] text-zinc-700 whitespace-pre-line">{item.description}</p>
                    )}
                    {item.highlights.filter((h) => h.trim()).length > 0 && (
                      <ul className="mt-0.5 list-disc pl-3.5 space-y-0.5 text-[9.4px] text-zinc-700">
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
                className="text-[9px] font-bold uppercase tracking-[0.12em] mb-1.5 pb-0.5 border-b border-zinc-200"
                style={{ color: accent }}
              >
                {labels.sections.projects}
              </h2>
              <div className="space-y-1.5">
                {data.projects.map((item) => (
                  <div key={item.id}>
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-[10px] font-bold text-zinc-950">
                        {item.name}
                        {item.technologies && (
                          <span className="font-normal text-zinc-500"> · {item.technologies}</span>
                        )}
                      </span>
                      <span className="text-[8.6px] text-zinc-500 shrink-0 tabular-nums">
                        {formatDateRange(item.startDate, item.endDate, false, language)}
                      </span>
                    </div>
                    {item.description && (
                      <p className="text-[9.4px] text-zinc-700 whitespace-pre-line">{item.description}</p>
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
                  className="text-[9px] font-bold uppercase tracking-[0.12em] mb-1 pb-0.5 border-b border-zinc-200"
                  style={{ color: accent }}
                >
                  {cs.title}
                </h2>
                <div className="space-y-1">
                  {cs.items.map((entry) => (
                    <div key={entry.id} className="text-[9.5px]">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="font-semibold text-zinc-950">{entry.title}</span>
                        <span className="text-[8.6px] text-zinc-500">
                          {formatCVDate(entry.date, language)}
                        </span>
                      </div>
                      {entry.description && <p className="text-zinc-700 whitespace-pre-line">{entry.description}</p>}
                    </div>
                  ))}
                </div>
              </section>
            ))}
        </main>

        {/* Compact Right Column */}
        <aside className="col-span-4 border-l border-zinc-200 pl-4 space-y-3.5">
          {sections.includes("education") && (
            <section>
              <h2
                className="text-[9px] font-bold uppercase tracking-[0.12em] mb-1.5 pb-0.5 border-b border-zinc-200"
                style={{ color: accent }}
              >
                {labels.sections.education}
              </h2>
              <div className="space-y-2">
                {data.education.map((item) => (
                  <div key={item.id} className="text-[9.4px]">
                    <p className="font-bold text-zinc-950 leading-snug">{item.school}</p>
                    <p className="text-zinc-700">{cleanDegreeLine(item.degree, item.field)}</p>
                    <p className="text-[8.6px] text-zinc-500 tabular-nums">
                      {formatDateRange(item.startDate, item.endDate, item.current, language)}
                      {item.gpa ? ` · ${item.gpa}` : ""}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {sections.includes("skills") && (
            <section>
              <h2
                className="text-[9px] font-bold uppercase tracking-[0.12em] mb-1.5 pb-0.5 border-b border-zinc-200"
                style={{ color: accent }}
              >
                {labels.sections.skills}
              </h2>
              <div className="space-y-1.5">
                {skillGroups.map((g) => (
                  <div key={g.category} className="text-[9.2px]">
                    <p className="font-semibold text-zinc-500">{g.category}</p>
                    <p className="text-zinc-800">
                      {g.items.map((sk) => formatSkillLabel(sk, labels.skillLevels)).join(", ")}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {sections.includes("certifications") && (
            <section>
              <h2
                className="text-[9px] font-bold uppercase tracking-[0.12em] mb-1.5 pb-0.5 border-b border-zinc-200"
                style={{ color: accent }}
              >
                {labels.sections.certifications}
              </h2>
              <div className="space-y-1.5 text-[9.2px]">
                {data.certifications.map((cert) => (
                  <div key={cert.id}>
                    <p className="font-semibold text-zinc-900 leading-snug">{cert.name}</p>
                    <p className="text-[8.5px] text-zinc-500">
                      {[cert.issuer, formatCVDate(cert.date, language)].filter(Boolean).join(" · ")}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {sections.includes("languages") && (
            <section>
              <h2
                className="text-[9px] font-bold uppercase tracking-[0.12em] mb-1.5 pb-0.5 border-b border-zinc-200"
                style={{ color: accent }}
              >
                {labels.sections.languages}
              </h2>
              <div className="space-y-0.5 text-[9.2px]">
                {data.languages
                  .filter((l) => l.name.trim())
                  .map((l) => (
                    <div key={l.id} className="flex items-center justify-between gap-1">
                      <span className="font-semibold text-zinc-900">{l.name}</span>
                      <span className="text-[8.5px] text-zinc-500">
                        {labels.languageProficiencies[l.proficiency]}
                      </span>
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
