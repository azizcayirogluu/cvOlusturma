import type {
  CVData,
  CVLanguage,
  SectionKey,
  SkillItem,
  SkillLevel,
} from "@/lib/schema";

export type OrderableSectionKey = Exclude<SectionKey, "personal">;

export function getVisibleSections(data: CVData): OrderableSectionKey[] {
  return data.sectionOrder.filter((key) => {
    if (!data.sectionVisibility[key]) return false;
    switch (key) {
      case "summary":
        return Boolean(data.summary.trim());
      case "experience":
        return data.experience.length > 0;
      case "education":
        return data.education.length > 0;
      case "skills":
        return data.skills.length > 0;
      case "languages":
        return data.languages.length > 0;
      case "certifications":
        return data.certifications.length > 0;
      case "projects":
        return data.projects.length > 0;
      case "custom":
        return data.customSections.length > 0;
      default:
        return false;
    }
  });
}

export function groupSkillsByCategory(
  skills: SkillItem[],
  fallbackLabel: string
): Array<{ category: string; items: SkillItem[] }> {
  const map = new Map<string, SkillItem[]>();
  for (const skill of skills) {
    if (!skill.name.trim()) continue;
    const key = skill.category.trim() || fallbackLabel;
    const bucket = map.get(key) ?? [];
    bucket.push(skill);
    map.set(key, bucket);
  }
  return Array.from(map.entries()).map(([category, items]) => ({
    category,
    items,
  }));
}

export function formatSkillLabel(
  skill: SkillItem,
  levelLabels: Record<SkillLevel, string>
): string {
  const name = skill.name.trim();
  if (!skill.level) return name;
  return `${name} (${levelLabels[skill.level]})`;
}

export function getContactEntries(
  data: CVData
): Array<{ kind: "email" | "phone" | "location" | "website" | "linkedin" | "github"; value: string }> {
  const p = data.personal;
  const entries: Array<{
    kind: "email" | "phone" | "location" | "website" | "linkedin" | "github";
    value: string;
  }> = [];
  if (p.email.trim()) entries.push({ kind: "email", value: p.email.trim() });
  if (p.phone.trim()) entries.push({ kind: "phone", value: p.phone.trim() });
  if (p.location.trim()) entries.push({ kind: "location", value: p.location.trim() });
  if (p.website.trim()) entries.push({ kind: "website", value: p.website.trim() });
  if (p.linkedin.trim()) entries.push({ kind: "linkedin", value: p.linkedin.trim() });
  if (p.github.trim()) entries.push({ kind: "github", value: p.github.trim() });
  return entries;
}

export function cleanDegreeLine(degree: string, field: string): string {
  return [degree.trim(), field.trim()].filter(Boolean).join(" — ");
}

export function hasAnyContent(data: CVData, _lang: CVLanguage): boolean {
  return (
    Boolean(data.personal.fullName.trim()) ||
    Boolean(data.personal.jobTitle.trim()) ||
    getVisibleSections(data).length > 0
  );
}
