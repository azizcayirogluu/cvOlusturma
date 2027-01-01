export type AIFieldType =
  | "professional-summary"
  | "experience-description"
  | "experience-bullets"
  | "education-description"
  | "technical-skills"
  | "project-description"
  | "certificate-description"
  | "language-description"
  | "custom-section";

export type AIRewriteStyle =
  | "professional"
  | "concise"
  | "corporate"
  | "engaging"
  | "bullets"
  | "strong-verbs"
  | "achievements"
  | "job-optimized"
  | "clarity";

export type AIProviderId = "gemini";

export interface AICVContext {
  targetRole: string;
  summary: string;
  experience: string[];
  education: string[];
  skills: string[];
  projects: string[];
  jobPosting: string;
}

export interface AIRewriteRequest {
  fieldType: AIFieldType;
  currentValue: string;
  language: "tr" | "en";
  style: AIRewriteStyle;
  consent: boolean;
  includeContext?: boolean;
  context?: Partial<AICVContext>;
}

export interface AIFormContextProps {
  cvContext: AICVContext;
  jobContext: string;
  onJobContextChange: (value: string) => void;
  cvLanguage: "tr" | "en";
}

export interface AIAnalysisInput {
  language: "tr" | "en";
  targetRole: string;
  summary: string;
  experience: string[];
  education: string[];
  skills: string[];
  languages: string[];
  certifications: string[];
  projects: string[];
  customSections: string[];
  consent: boolean;
}

export interface AIAnalysisResult {
  overallScore: number;
  atsScore: number;
  clarityScore: number;
  summary: string;
  strengths: string[];
  missingInfo: string[];
  repetitions: string[];
  keywords: string[];
  suggestions: string[];
  modelUsed: string;
}

export interface AIJobMatchImage {
  mimeType: "image/png" | "image/jpeg" | "image/webp";
  base64Data: string;
}

export interface AIJobMatchInput {
  language: "tr" | "en";
  jobText?: string;
  jobUrl?: string;
  jobImage?: AIJobMatchImage;
  cv: {
    targetRole: string;
    summary: string;
    experience: string[];
    education: string[];
    skills: string[];
    projects: string[];
  };
  consent: boolean;
}

export interface AIJobMatchResult {
  matchScore: number;
  roleTitle: string;
  summary: string;
  matchedSkills: string[];
  missingRequirements: string[];
  suggestedUpdates: Array<{
    section: string;
    suggestion: string;
  }>;
  warning: string;
  sourceNote?: string;
  modelUsed: string;
}

export interface AIStatusResponse {
  provider: AIProviderId;
  configured: boolean;
  models: {
    fast: string;
    complex: string;
  };
}

export interface AIProvider {
  readonly id: AIProviderId;
  rewrite(request: AIRewriteRequest, signal?: AbortSignal): Promise<{ text: string; modelUsed: string }>;
  analyzeCV(input: AIAnalysisInput, signal?: AbortSignal): Promise<AIAnalysisResult>;
  matchJob(input: AIJobMatchInput, signal?: AbortSignal): Promise<AIJobMatchResult>;
}
