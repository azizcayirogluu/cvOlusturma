"use client";

import * as React from "react";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { UILanguage } from "@/lib/schema";
import { getUIStrings } from "@/lib/i18n/ui";
import { AIFieldAssistant } from "../ai-field-assistant";
import type { AIFormContextProps } from "@/lib/ai/types";

interface SummaryFormProps extends AIFormContextProps {
  value: string;
  uiLanguage: UILanguage;
  onChange: (next: string) => void;
}

export function SummaryForm({ value, uiLanguage, onChange, cvContext, jobContext, onJobContextChange, cvLanguage }: SummaryFormProps) {
  const t = getUIStrings(uiLanguage).editor.sections.summary;

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-base font-semibold tracking-tight text-foreground">
          {t.title}
        </h2>
        <p className="mt-1 text-xs text-muted-foreground">{t.subtitle}</p>
      </div>

      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <Label htmlFor="summary-textarea">{t.label}</Label>
          <span className="text-[11px] tabular-nums text-muted-foreground">
            {value.length} {t.charCount}
          </span>
        </div>
        <Textarea
          id="summary-textarea"
          rows={6}
          className="min-h-[160px]"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={t.placeholder}
        />
        <AIFieldAssistant fieldType="professional-summary" currentValue={value} language={cvLanguage} uiLanguage={uiLanguage} cvContext={cvContext} jobContext={jobContext} onJobContextChange={onJobContextChange} onAccept={onChange} />
      </div>
    </div>
  );
}
