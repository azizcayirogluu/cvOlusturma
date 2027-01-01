import type {
  CVLanguage,
  LanguageProficiency,
  SkillLevel,
} from "../schema";

export interface CVLabels {
  sections: {
    summary: string;
    experience: string;
    education: string;
    skills: string;
    languages: string;
    certifications: string;
    projects: string;
  };
  contact: {
    email: string;
    phone: string;
    location: string;
    website: string;
    linkedin: string;
    github: string;
  };
  present: string;
  gpa: string;
  credentialId: string;
  role: string;
  technologies: string;
  otherSkills: string;
  skillLevels: Record<SkillLevel, string>;
  languageProficiencies: Record<LanguageProficiency, string>;
  emptyName: string;
  pageOf: (page: number, total: number) => string;
}

const CV_LABELS_TR: CVLabels = {
  sections: {
    summary: "Özet",
    experience: "İş Deneyimi",
    education: "Eğitim",
    skills: "Yetenekler",
    languages: "Diller",
    certifications: "Sertifikalar",
    projects: "Projeler",
  },
  contact: {
    email: "E-posta",
    phone: "Telefon",
    location: "Konum",
    website: "Web Sitesi",
    linkedin: "LinkedIn",
    github: "GitHub",
  },
  present: "Devam ediyor",
  gpa: "Not Ortalaması",
  credentialId: "Belge No",
  role: "Rol",
  technologies: "Teknolojiler",
  otherSkills: "Diğer",
  skillLevels: {
    beginner: "Başlangıç",
    intermediate: "Orta",
    advanced: "İleri",
    expert: "Uzman",
  },
  languageProficiencies: {
    a1: "Başlangıç (A1)",
    a2: "Temel (A2)",
    b1: "Orta (B1)",
    b2: "İyi (B2)",
    c1: "İleri (C1)",
    c2: "Yetkin (C2)",
    native: "Ana Dil",
  },
  emptyName: "Ad Soyad",
  pageOf: (page, total) => `Sayfa ${page} / ${total}`,
};

const CV_LABELS_EN: CVLabels = {
  sections: {
    summary: "Professional Summary",
    experience: "Work Experience",
    education: "Education",
    skills: "Skills",
    languages: "Languages",
    certifications: "Certifications",
    projects: "Projects",
  },
  contact: {
    email: "Email",
    phone: "Phone",
    location: "Location",
    website: "Website",
    linkedin: "LinkedIn",
    github: "GitHub",
  },
  present: "Present",
  gpa: "GPA",
  credentialId: "Credential ID",
  role: "Role",
  technologies: "Technologies",
  otherSkills: "General",
  skillLevels: {
    beginner: "Beginner",
    intermediate: "Intermediate",
    advanced: "Advanced",
    expert: "Expert",
  },
  languageProficiencies: {
    a1: "Beginner (A1)",
    a2: "Elementary (A2)",
    b1: "Intermediate (B1)",
    b2: "Upper-Intermediate (B2)",
    c1: "Advanced (C1)",
    c2: "Proficient (C2)",
    native: "Native",
  },
  emptyName: "Full Name",
  pageOf: (page, total) => `Page ${page} of ${total}`,
};

export function getCVLabels(lang: CVLanguage): CVLabels {
  return lang === "tr" ? CV_LABELS_TR : CV_LABELS_EN;
}

export function getProficiencyDots(level: LanguageProficiency): number {
  switch (level) {
    case "a1":
      return 1;
    case "a2":
      return 2;
    case "b1":
      return 3;
    case "b2":
      return 3;
    case "c1":
      return 4;
    case "c2":
      return 5;
    case "native":
      return 5;
  }
}

export function getSkillLevelScore(level?: SkillLevel): number {
  switch (level) {
    case "beginner":
      return 1;
    case "intermediate":
      return 2;
    case "advanced":
      return 3;
    case "expert":
      return 4;
    default:
      return 0;
  }
}
