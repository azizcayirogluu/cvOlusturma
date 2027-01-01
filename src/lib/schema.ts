import { z } from "zod";

export const cvLanguageSchema = z.enum(["tr", "en"]);
export type CVLanguage = z.infer<typeof cvLanguageSchema>;

export const uiLanguageSchema = z.enum(["tr", "en"]);
export type UILanguage = z.infer<typeof uiLanguageSchema>;

export const themePreferenceSchema = z.enum(["light", "dark", "system"]);
export type ThemePreference = z.infer<typeof themePreferenceSchema>;

export const templateIdSchema = z.enum([
  "ats-classic",
  "modern-professional",
  "executive",
  "minimal",
  "creative",
  "academic",
  "corporate",
  "timeline",
  "nordic",
  "compact",
]);
export type TemplateId = z.infer<typeof templateIdSchema>;

export const sectionKeySchema = z.enum([
  "personal",
  "summary",
  "experience",
  "education",
  "skills",
  "languages",
  "certifications",
  "projects",
  "custom",
]);
export type SectionKey = z.infer<typeof sectionKeySchema>;

export const skillLevelSchema = z.enum([
  "beginner",
  "intermediate",
  "advanced",
  "expert",
]);
export type SkillLevel = z.infer<typeof skillLevelSchema>;

export const languageProficiencySchema = z.enum([
  "a1",
  "a2",
  "b1",
  "b2",
  "c1",
  "c2",
  "native",
]);
export type LanguageProficiency = z.infer<typeof languageProficiencySchema>;

export const personalInfoSchema = z.object({
  fullName: z.string().default(""),
  jobTitle: z.string().default(""),
  email: z.string().default(""),
  phone: z.string().default(""),
  location: z.string().default(""),
  website: z.string().default(""),
  linkedin: z.string().default(""),
  github: z.string().default(""),
  photoDataUrl: z.string().optional(),
});
export type PersonalInfo = z.infer<typeof personalInfoSchema>;

export const experienceItemSchema = z.object({
  id: z.string(),
  position: z.string().default(""),
  company: z.string().default(""),
  location: z.string().default(""),
  startDate: z.string().default(""),
  endDate: z.string().default(""),
  current: z.boolean().default(false),
  description: z.string().default(""),
  highlights: z.array(z.string()).default([]),
});
export type ExperienceItem = z.infer<typeof experienceItemSchema>;

export const educationItemSchema = z.object({
  id: z.string(),
  school: z.string().default(""),
  degree: z.string().default(""),
  field: z.string().default(""),
  location: z.string().default(""),
  startDate: z.string().default(""),
  endDate: z.string().default(""),
  current: z.boolean().default(false),
  gpa: z.string().default(""),
  description: z.string().default(""),
});
export type EducationItem = z.infer<typeof educationItemSchema>;

export const skillItemSchema = z.object({
  id: z.string(),
  name: z.string().default(""),
  category: z.string().default(""),
  level: skillLevelSchema.optional(),
});
export type SkillItem = z.infer<typeof skillItemSchema>;

export const languageItemSchema = z.object({
  id: z.string(),
  name: z.string().default(""),
  proficiency: languageProficiencySchema.default("b2"),
  description: z.string().max(4000).default(""),
});
export type LanguageItem = z.infer<typeof languageItemSchema>;

export const certificationItemSchema = z.object({
  id: z.string(),
  name: z.string().default(""),
  issuer: z.string().default(""),
  date: z.string().default(""),
  expiryDate: z.string().default(""),
  credentialId: z.string().default(""),
  url: z.string().default(""),
  description: z.string().max(6000).default(""),
});
export type CertificationItem = z.infer<typeof certificationItemSchema>;

export const projectItemSchema = z.object({
  id: z.string(),
  name: z.string().default(""),
  role: z.string().default(""),
  url: z.string().default(""),
  startDate: z.string().default(""),
  endDate: z.string().default(""),
  technologies: z.string().default(""),
  description: z.string().default(""),
});
export type ProjectItem = z.infer<typeof projectItemSchema>;

export const customSectionEntrySchema = z.object({
  id: z.string(),
  title: z.string().default(""),
  subtitle: z.string().default(""),
  date: z.string().default(""),
  description: z.string().default(""),
});
export type CustomSectionEntry = z.infer<typeof customSectionEntrySchema>;

export const customSectionSchema = z.object({
  id: z.string(),
  title: z.string().default(""),
  items: z.array(customSectionEntrySchema).default([]),
});
export type CustomSection = z.infer<typeof customSectionSchema>;

export const DEFAULT_SECTION_ORDER: Exclude<SectionKey, "personal">[] = [
  "summary",
  "experience",
  "education",
  "skills",
  "projects",
  "certifications",
  "languages",
  "custom",
];

export const sectionVisibilitySchema = z.object({
  summary: z.boolean().default(true),
  experience: z.boolean().default(true),
  education: z.boolean().default(true),
  skills: z.boolean().default(true),
  languages: z.boolean().default(true),
  certifications: z.boolean().default(true),
  projects: z.boolean().default(true),
  custom: z.boolean().default(true),
});
export type SectionVisibility = z.infer<typeof sectionVisibilitySchema>;

export const cvDataSchema = z.object({
  personal: personalInfoSchema.default({}),
  summary: z.string().default(""),
  jobPosting: z.string().max(20_000).default(""),
  experience: z.array(experienceItemSchema).default([]),
  education: z.array(educationItemSchema).default([]),
  skills: z.array(skillItemSchema).default([]),
  languages: z.array(languageItemSchema).default([]),
  certifications: z.array(certificationItemSchema).default([]),
  projects: z.array(projectItemSchema).default([]),
  customSections: z.array(customSectionSchema).default([]),
  sectionOrder: z
    .array(
      z.enum([
        "summary",
        "experience",
        "education",
        "skills",
        "languages",
        "certifications",
        "projects",
        "custom",
      ])
    )
    .default(DEFAULT_SECTION_ORDER),
  sectionVisibility: sectionVisibilitySchema.default({}),
});
export type CVData = z.infer<typeof cvDataSchema>;

export const cvRecordSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1).max(120),
  language: cvLanguageSchema,
  templateId: templateIdSchema,
  accentColor: z.string().regex(/^#[0-9a-fA-F]{6}$/).default("#18181b"),
  data: cvDataSchema,
  createdAt: z.string(),
  updatedAt: z.string(),
});
export type CVRecord = z.infer<typeof cvRecordSchema>;

export const appSettingsSchema = z.object({
  id: z.literal("default"),
  uiLanguage: uiLanguageSchema.default("tr"),
  defaultCVLanguage: cvLanguageSchema.default("tr"),
  theme: themePreferenceSchema.default("system"),
  updatedAt: z.string(),
});
export type AppSettings = z.infer<typeof appSettingsSchema>;

export const exportPayloadSchema = z.object({
  app: z.union([z.literal("kariyol"), z.literal("cvora")]),
  version: z.number().int().positive(),
  exportedAt: z.string(),
  cvs: z.array(cvRecordSchema),
  settings: appSettingsSchema.optional(),
});
export type ExportPayload = z.infer<typeof exportPayloadSchema>;

export const createCVFormSchema = z.object({
  title: z.string().trim().min(1).max(120),
  language: cvLanguageSchema,
  templateId: templateIdSchema,
  accentColor: z.string().regex(/^#[0-9a-fA-F]{6}$/).optional(),
});
export type CreateCVFormValues = z.infer<typeof createCVFormSchema>;

export function createEmptyCVData(): CVData {
  return {
    personal: {
      fullName: "",
      jobTitle: "",
      email: "",
      phone: "",
      location: "",
      website: "",
      linkedin: "",
      github: "",
    },
    summary: "",
    jobPosting: "",
    experience: [],
    education: [],
    skills: [],
    languages: [],
    certifications: [],
    projects: [],
    customSections: [],
    sectionOrder: [...DEFAULT_SECTION_ORDER],
    sectionVisibility: {
      summary: true,
      experience: true,
      education: true,
      skills: true,
      languages: true,
      certifications: true,
      projects: true,
      custom: true,
    },
  };
}

export function getCVCompletionScore(cv: CVRecord): number {
  const { data } = cv;
  const hasExperience = data.experience.some(
    (item) => Boolean(item.position.trim() || item.company.trim() || item.description.trim() || item.highlights.some((line) => line.trim()))
  );
  const hasEducation = data.education.some(
    (item) => Boolean(item.school.trim() || item.degree.trim() || item.field.trim())
  );
  const hasSkills = data.skills.some((item) => Boolean(item.name.trim()));
  const hasLanguages = data.languages.some((item) => Boolean(item.name.trim()));
  const hasCertifications = data.certifications.some((item) => Boolean(item.name.trim()));
  const hasProjects = data.projects.some((item) => Boolean(item.name.trim() || item.description.trim()));
  const hasCustom = data.customSections.some(
    (section) => Boolean(section.title.trim() && section.items.some((item) => Boolean(item.title.trim() || item.description.trim())))
  );
  const checks = [
    Boolean(data.personal.fullName.trim()),
    Boolean(data.personal.jobTitle.trim()),
    Boolean(data.personal.email.trim() || data.personal.phone.trim()),
    Boolean(data.summary.trim()),
    hasExperience,
    hasEducation,
    hasSkills,
    hasLanguages || hasCertifications || hasProjects || hasCustom,
  ];
  const done = checks.filter(Boolean).length;
  return Math.round((done / checks.length) * 100);
}
