"use client";

import * as React from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { PersonalInfo, UILanguage } from "@/lib/schema";
import { getUIStrings } from "@/lib/i18n/ui";
import { isValidOptionalEmail, isValidOptionalWebUrl } from "@/lib/validation";

interface PersonalInfoFormProps {
  value: PersonalInfo;
  uiLanguage: UILanguage;
  onChange: (next: PersonalInfo) => void;
}

export function PersonalInfoForm({
  value,
  uiLanguage,
  onChange,
}: PersonalInfoFormProps) {
  const t = getUIStrings(uiLanguage).editor.sections.personal;
  const [touched, setTouched] = React.useState<Record<string, boolean>>({});
  const emailInvalid = touched.email && !isValidOptionalEmail(value.email);
  const websiteInvalid = touched.website && !isValidOptionalWebUrl(value.website);
  const linkedinInvalid = touched.linkedin && !isValidOptionalWebUrl(value.linkedin);
  const githubInvalid = touched.github && !isValidOptionalWebUrl(value.github);

  const update = (field: keyof PersonalInfo, val: string) => {
    onChange({ ...value, [field]: val });
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-base font-semibold tracking-tight text-foreground">
          {t.title}
        </h2>
        <p className="mt-1 text-xs text-muted-foreground">{t.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div className="space-y-1.5 sm:col-span-2">
          <Label htmlFor="personal-fullName">{t.fullName}</Label>
          <Input
            id="personal-fullName"
            value={value.fullName}
            onChange={(e) => update("fullName", e.target.value)}
            placeholder={t.fullNamePlaceholder}
          />
        </div>

        <div className="space-y-1.5 sm:col-span-2">
          <Label htmlFor="personal-jobTitle">{t.jobTitle}</Label>
          <Input
            id="personal-jobTitle"
            value={value.jobTitle}
            onChange={(e) => update("jobTitle", e.target.value)}
            placeholder={t.jobTitlePlaceholder}
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="personal-email">{t.email}</Label>
          <Input
            id="personal-email"
            type="email"
            value={value.email}
            onChange={(e) => update("email", e.target.value)}
            onBlur={() => setTouched((state) => ({ ...state, email: true }))}
            placeholder={t.emailPlaceholder}
            aria-invalid={Boolean(emailInvalid)}
            aria-describedby={emailInvalid ? "personal-email-error" : undefined}
          />
          {emailInvalid && <p id="personal-email-error" role="alert" className="text-xs text-destructive">{t.emailInvalid}</p>}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="personal-phone">{t.phone}</Label>
          <Input
            id="personal-phone"
            type="tel"
            value={value.phone}
            onChange={(e) => update("phone", e.target.value)}
            placeholder={t.phonePlaceholder}
          />
        </div>

        <div className="space-y-1.5 sm:col-span-2">
          <Label htmlFor="personal-location">{t.location}</Label>
          <Input
            id="personal-location"
            value={value.location}
            onChange={(e) => update("location", e.target.value)}
            placeholder={t.locationPlaceholder}
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="personal-website">{t.website}</Label>
          <Input
            id="personal-website"
            value={value.website}
            onChange={(e) => update("website", e.target.value)}
            onBlur={() => setTouched((state) => ({ ...state, website: true }))}
            placeholder={t.websitePlaceholder}
            aria-invalid={Boolean(websiteInvalid)}
            aria-describedby={websiteInvalid ? "personal-website-error" : undefined}
          />
          {websiteInvalid && <p id="personal-website-error" role="alert" className="text-xs text-destructive">{t.urlInvalid}</p>}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="personal-linkedin">{t.linkedin}</Label>
          <Input
            id="personal-linkedin"
            value={value.linkedin}
            onChange={(e) => update("linkedin", e.target.value)}
            onBlur={() => setTouched((state) => ({ ...state, linkedin: true }))}
            placeholder={t.linkedinPlaceholder}
            aria-invalid={Boolean(linkedinInvalid)}
            aria-describedby={linkedinInvalid ? "personal-linkedin-error" : undefined}
          />
          {linkedinInvalid && <p id="personal-linkedin-error" role="alert" className="text-xs text-destructive">{t.urlInvalid}</p>}
        </div>

        <div className="space-y-1.5 sm:col-span-2">
          <Label htmlFor="personal-github">{t.github}</Label>
          <Input
            id="personal-github"
            value={value.github}
            onChange={(e) => update("github", e.target.value)}
            onBlur={() => setTouched((state) => ({ ...state, github: true }))}
            placeholder={t.githubPlaceholder}
            aria-invalid={Boolean(githubInvalid)}
            aria-describedby={githubInvalid ? "personal-github-error" : undefined}
          />
          {githubInvalid && <p id="personal-github-error" role="alert" className="text-xs text-destructive">{t.urlInvalid}</p>}
        </div>
      </div>
    </div>
  );
}
