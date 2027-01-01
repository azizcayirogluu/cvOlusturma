"use client";

import * as React from "react";
import { ChevronDown, ChevronUp, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type {
  LanguageItem,
  LanguageProficiency,
  UILanguage,
} from "@/lib/schema";
import { getUIStrings } from "@/lib/i18n/ui";
import { arrayMove, generateId } from "@/lib/utils";
import { AIFieldAssistant } from "../ai-field-assistant";
import type { AIFormContextProps } from "@/lib/ai/types";

interface LanguagesFormProps extends AIFormContextProps {
  items: LanguageItem[];
  uiLanguage: UILanguage;
  onChange: (next: LanguageItem[]) => void;
}

const LEVELS: LanguageProficiency[] = [
  "native",
  "c2",
  "c1",
  "b2",
  "b1",
  "a2",
  "a1",
];

export function LanguagesForm({
  items,
  uiLanguage,
  onChange,
  cvContext,
  jobContext,
  onJobContextChange,
  cvLanguage,
}: LanguagesFormProps) {
  const ui = getUIStrings(uiLanguage);
  const t = ui.editor.sections.languages;

  const addItem = () => {
    onChange([
      ...items,
      { id: generateId(), name: "", proficiency: "b2", description: "" },
    ]);
  };

  const updateItem = (id: string, patch: Partial<LanguageItem>) => {
    onChange(items.map((item) => (item.id === id ? { ...item, ...patch } : item)));
  };

  const removeItem = (id: string) => {
    onChange(items.filter((item) => item.id !== id));
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-2.5">
        <div className="min-w-0">
          <h2 className="text-base font-semibold tracking-tight text-foreground">
            {t.title}
          </h2>
          <p className="mt-1 text-xs text-muted-foreground">{t.subtitle}</p>
        </div>
        <Button type="button" size="sm" variant="outline" onClick={addItem} className="shrink-0">
          <Plus className="h-3.5 w-3.5" />
          {t.addItem}
        </Button>
      </div>

      {items.length === 0 ? (
        <div className="rounded-lg border border-dashed border-border py-10 text-center">
          <p className="text-xs text-muted-foreground">{t.empty}</p>
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={addItem}
            className="mt-3"
          >
            <Plus className="h-3.5 w-3.5" />
            {t.addItem}
          </Button>
        </div>
      ) : (
        <div className="space-y-2.5">
          {items.map((item, idx) => (
            <div
              key={item.id}
              className="space-y-3 rounded-lg border border-border bg-card p-3"
            >
              <div className="flex flex-col gap-2.5 sm:flex-row sm:items-end">
                <div className="flex-1 min-w-0 space-y-1">
                  <Label htmlFor={`lang-name-${item.id}`}>{t.name}</Label>
                  <Input
                    id={`lang-name-${item.id}`}
                    value={item.name}
                    onChange={(e) => updateItem(item.id, { name: e.target.value })}
                    placeholder={t.namePlaceholder}
                    className="h-8 text-sm"
                  />
                </div>
                <div className="flex items-end gap-2">
                  <div className="flex-1 sm:w-44 sm:flex-none space-y-1">
                    <Label>{t.proficiency}</Label>
                    <Select
                      value={item.proficiency}
                      onValueChange={(val) =>
                        updateItem(item.id, {
                          proficiency: val as LanguageProficiency,
                        })
                      }
                    >
                      <SelectTrigger className="h-8 text-xs">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {LEVELS.map((lvl) => (
                          <SelectItem key={lvl} value={lvl}>
                            {t.levels[lvl]}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex items-center justify-end gap-0.5 shrink-0 pb-0.5">
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7 text-muted-foreground hover:text-foreground"
                      disabled={idx === 0}
                      onClick={() => onChange(arrayMove(items, idx, idx - 1))}
                      aria-label={ui.editor.moveUp}
                    >
                      <ChevronUp className="h-3.5 w-3.5" />
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7 text-muted-foreground hover:text-foreground"
                      disabled={idx === items.length - 1}
                      onClick={() => onChange(arrayMove(items, idx, idx + 1))}
                      aria-label={ui.editor.moveDown}
                    >
                      <ChevronDown className="h-3.5 w-3.5" />
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                      onClick={() => removeItem(item.id)}
                      aria-label={ui.editor.remove}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </div>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor={`lang-description-${item.id}`}>{uiLanguage === "tr" ? "Açıklama (isteğe bağlı)" : "Description (optional)"}</Label>
                <Textarea id={`lang-description-${item.id}`} rows={2} value={item.description} onChange={(event) => updateItem(item.id, { description: event.target.value })} placeholder={uiLanguage === "tr" ? "Kullanım düzeyi veya bağlam" : "Proficiency context"} />
                <AIFieldAssistant fieldType="language-description" currentValue={item.description || `${item.name} — ${t.levels[item.proficiency]}`} language={cvLanguage} uiLanguage={uiLanguage} cvContext={cvContext} jobContext={jobContext} onJobContextChange={onJobContextChange} onAccept={(description) => updateItem(item.id, { description })} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
