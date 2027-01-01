"use client";

import * as React from "react";
import { ChevronDown, ChevronUp, Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { SkillItem, SkillLevel, UILanguage } from "@/lib/schema";
import { getUIStrings } from "@/lib/i18n/ui";
import { arrayMove, generateId } from "@/lib/utils";
import { AIFieldAssistant } from "../ai-field-assistant";
import type { AIFormContextProps } from "@/lib/ai/types";

interface SkillsFormProps extends AIFormContextProps {
  items: SkillItem[];
  uiLanguage: UILanguage;
  onChange: (next: SkillItem[]) => void;
}

export function SkillsForm({
  items,
  uiLanguage,
  onChange,
  cvContext,
  jobContext,
  onJobContextChange,
  cvLanguage,
}: SkillsFormProps) {
  const ui = getUIStrings(uiLanguage);
  const t = ui.editor.sections.skills;
  const [quickName, setQuickName] = React.useState("");
  const [quickCategory, setQuickCategory] = React.useState("");

  const addQuick = () => {
    const trimmed = quickName.trim();
    if (!trimmed) return;
    onChange([
      ...items,
      {
        id: generateId(),
        name: trimmed,
        category: quickCategory.trim(),
      },
    ]);
    setQuickName("");
  };

  const updateItem = (id: string, patch: Partial<SkillItem>) => {
    onChange(items.map((item) => (item.id === id ? { ...item, ...patch } : item)));
  };

  const removeItem = (id: string) => {
    onChange(items.filter((item) => item.id !== id));
  };

  const serializedSkills = items
    .filter((i) => i.name.trim())
    .map((i) => (i.category.trim() ? `${i.name} (${i.category})` : i.name))
    .join(", ");

  const applyAISkills = (text: string) => {
    const parsed = text
      .split(/[\n,]+/)
      .map((entry) => entry.replace(/^[-•*]\s*/, "").trim())
      .filter(Boolean);
    if (parsed.length === 0) return;

    const next: SkillItem[] = parsed.map((raw) => {
      const match = /^(.+?)\s*\((.+?)\)$/.exec(raw);
      if (match) {
        return {
          id: generateId(),
          name: (match[1] ?? "").trim(),
          category: (match[2] ?? "").trim(),
        };
      }
      return { id: generateId(), name: raw, category: "" };
    });
    onChange(next);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h2 className="text-base font-semibold tracking-tight text-foreground">
            {t.title}
          </h2>
          <p className="mt-1 text-xs text-muted-foreground">{t.subtitle}</p>
        </div>
        {items.length > 0 && (
          <AIFieldAssistant
            fieldType="technical-skills"
            currentValue={serializedSkills}
            language={cvLanguage}
            uiLanguage={uiLanguage}
            cvContext={cvContext}
            jobContext={jobContext}
            onJobContextChange={onJobContextChange}
            onAccept={applyAISkills}
          />
        )}
      </div>

      {/* Quick Add Row */}
      <div className="grid grid-cols-1 gap-2 rounded-xl border border-border bg-muted/30 p-3 sm:grid-cols-[minmax(0,1fr)_150px_auto] sm:items-center">
        <Input
          value={quickName}
          onChange={(e) => setQuickName(e.target.value)}
          placeholder={t.quickAddPlaceholder}
          className="h-9 min-w-0 bg-card text-sm"
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              addQuick();
            }
          }}
        />
        <Input
          value={quickCategory}
          onChange={(e) => setQuickCategory(e.target.value)}
          placeholder={t.categoryPlaceholder}
          className="h-9 min-w-0 bg-card text-sm"
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              addQuick();
            }
          }}
        />
        <Button
          type="button"
          className="h-9 shrink-0 px-4"
          onClick={addQuick}
          disabled={!quickName.trim()}
        >
          <Plus className="h-3.5 w-3.5" />
          <span>{t.quickAddBtn}</span>
        </Button>
      </div>

      {items.length === 0 ? (
        <div className="rounded-lg border border-dashed border-border py-10 text-center">
          <p className="text-xs text-muted-foreground">{t.empty}</p>
        </div>
      ) : (
        <div className="space-y-2">
          {items.map((item, idx) => (
            <div
              key={item.id}
              className="flex flex-col gap-2 rounded-lg border border-border bg-card p-2.5 sm:flex-row sm:flex-wrap sm:items-center"
            >
              <div className="flex-1 min-w-[140px]">
                <Label className="sr-only">{t.name}</Label>
                <Input
                  value={item.name}
                  onChange={(e) => updateItem(item.id, { name: e.target.value })}
                  placeholder={t.name}
                  className="h-8 text-xs font-medium"
                />
              </div>

              <div className="flex flex-wrap sm:flex-nowrap items-center gap-1.5 sm:gap-2">
                <div className="min-w-[110px] flex-1 sm:w-[126px] sm:flex-none">
                  <Label className="sr-only">{t.category}</Label>
                  <Input
                    value={item.category}
                    onChange={(e) =>
                      updateItem(item.id, { category: e.target.value })
                    }
                    placeholder={t.categoryPlaceholder}
                    className="h-8 text-xs"
                  />
                </div>

                <div className="w-[124px] shrink-0">
                  <Select
                    value={item.level ?? "none"}
                    onValueChange={(val) =>
                      updateItem(item.id, {
                        level: val === "none" ? undefined : (val as SkillLevel),
                      })
                    }
                  >
                    <SelectTrigger className="h-8 text-xs">
                      <SelectValue placeholder={t.noLevel} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">{t.noLevel}</SelectItem>
                      <SelectItem value="beginner">{t.levels.beginner}</SelectItem>
                      <SelectItem value="intermediate">{t.levels.intermediate}</SelectItem>
                      <SelectItem value="advanced">{t.levels.advanced}</SelectItem>
                      <SelectItem value="expert">{t.levels.expert}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex shrink-0 items-center ml-auto">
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
                    <X className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
