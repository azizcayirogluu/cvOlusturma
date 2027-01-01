"use client";

import * as React from "react";
import { ChevronDown, ChevronUp, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type {
  CustomSection,
  CustomSectionEntry,
  UILanguage,
} from "@/lib/schema";
import { getUIStrings } from "@/lib/i18n/ui";
import { arrayMove, generateId } from "@/lib/utils";
import { AIFieldAssistant } from "../ai-field-assistant";
import type { AIFormContextProps } from "@/lib/ai/types";

interface CustomSectionsFormProps extends AIFormContextProps {
  sections: CustomSection[];
  uiLanguage: UILanguage;
  onChange: (next: CustomSection[]) => void;
}

export function CustomSectionsForm({
  sections,
  uiLanguage,
  onChange,
  cvContext,
  jobContext,
  onJobContextChange,
  cvLanguage,
}: CustomSectionsFormProps) {
  const ui = getUIStrings(uiLanguage);
  const t = ui.editor.sections.custom;

  const addSection = () => {
    onChange([
      ...sections,
      {
        id: generateId(),
        title: t.untitledSection,
        items: [
          {
            id: generateId(),
            title: "",
            subtitle: "",
            date: "",
            description: "",
          },
        ],
      },
    ]);
  };

  const updateSectionTitle = (id: string, title: string) => {
    onChange(sections.map((s) => (s.id === id ? { ...s, title } : s)));
  };

  const removeSection = (id: string) => {
    onChange(sections.filter((s) => s.id !== id));
  };

  const moveSection = (from: number, to: number) => {
    onChange(arrayMove(sections, from, to));
  };

  const addEntry = (sectionId: string) => {
    onChange(
      sections.map((s) =>
        s.id === sectionId
          ? {
              ...s,
              items: [
                ...s.items,
                {
                  id: generateId(),
                  title: "",
                  subtitle: "",
                  date: "",
                  description: "",
                },
              ],
            }
          : s
      )
    );
  };

  const updateEntry = (
    sectionId: string,
    entryId: string,
    patch: Partial<CustomSectionEntry>
  ) => {
    onChange(
      sections.map((s) =>
        s.id === sectionId
          ? {
              ...s,
              items: s.items.map((e) =>
                e.id === entryId ? { ...e, ...patch } : e
              ),
            }
          : s
      )
    );
  };

  const removeEntry = (sectionId: string, entryId: string) => {
    onChange(
      sections.map((s) =>
        s.id === sectionId
          ? { ...s, items: s.items.filter((e) => e.id !== entryId) }
          : s
      )
    );
  };

  const moveEntry = (sectionId: string, from: number, to: number) => {
    onChange(
      sections.map((s) =>
        s.id === sectionId ? { ...s, items: arrayMove(s.items, from, to) } : s
      )
    );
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
        <Button type="button" size="sm" variant="outline" onClick={addSection} className="shrink-0">
          <Plus className="h-3.5 w-3.5" />
          {t.addSection}
        </Button>
      </div>

      {sections.length === 0 ? (
        <div className="rounded-lg border border-dashed border-border py-10 text-center">
          <p className="text-xs text-muted-foreground">{t.empty}</p>
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={addSection}
            className="mt-3"
          >
            <Plus className="h-3.5 w-3.5" />
            {t.addSection}
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          {sections.map((section, sIdx) => (
            <div
              key={section.id}
              className="rounded-lg border border-border bg-card overflow-hidden"
            >
              <div className="flex items-center gap-2 border-b border-border bg-muted/30 px-3 py-2.5">
                <div className="flex-1">
                  <Label htmlFor={`custom-section-title-${section.id}`} className="sr-only">{t.sectionTitle}</Label>
                  <Input
                    id={`custom-section-title-${section.id}`}
                    value={section.title}
                    onChange={(e) =>
                      updateSectionTitle(section.id, e.target.value)
                    }
                    placeholder={t.sectionTitlePlaceholder}
                    className="h-8 text-sm font-medium bg-background"
                  />
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7 text-muted-foreground"
                  disabled={sIdx === 0}
                  onClick={() => moveSection(sIdx, sIdx - 1)}
                  aria-label={ui.editor.moveUp}
                >
                  <ChevronUp className="h-3.5 w-3.5" />
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7 text-muted-foreground"
                  disabled={sIdx === sections.length - 1}
                  onClick={() => moveSection(sIdx, sIdx + 1)}
                  aria-label={ui.editor.moveDown}
                >
                  <ChevronDown className="h-3.5 w-3.5" />
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7 text-muted-foreground hover:text-destructive"
                  onClick={() => removeSection(section.id)}
                  aria-label={t.removeSection}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>

              <div className="p-3 space-y-3">
                {section.items.map((entry, eIdx) => (
                  <div
                    key={entry.id}
                    className="rounded-md border border-border/80 bg-background/60 p-3 space-y-2.5"
                  >
                    <div className="flex items-center justify-end gap-0.5 -mt-1 -mr-1">
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6 text-muted-foreground"
                        disabled={eIdx === 0}
                        onClick={() => moveEntry(section.id, eIdx, eIdx - 1)}
                        aria-label={ui.editor.moveUp}
                      >
                        <ChevronUp className="h-3 w-3" />
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6 text-muted-foreground"
                        disabled={eIdx === section.items.length - 1}
                        onClick={() => moveEntry(section.id, eIdx, eIdx + 1)}
                        aria-label={ui.editor.moveDown}
                      >
                        <ChevronDown className="h-3 w-3" />
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6 text-muted-foreground hover:text-destructive"
                        onClick={() => removeEntry(section.id, entry.id)}
                        aria-label={ui.editor.remove}
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <div className="space-y-1">
                        <Label htmlFor={`custom-entry-title-${entry.id}`}>{t.entryTitle}</Label>
                        <Input
                          id={`custom-entry-title-${entry.id}`}
                          value={entry.title}
                          onChange={(e) =>
                            updateEntry(section.id, entry.id, {
                              title: e.target.value,
                            })
                          }
                          placeholder={t.entryTitlePlaceholder}
                          className="h-8 text-xs"
                        />
                      </div>
                      <div className="space-y-1">
                        <Label htmlFor={`custom-entry-date-${entry.id}`}>{t.entryDate}</Label>
                        <Input
                          id={`custom-entry-date-${entry.id}`}
                          value={entry.date}
                          onChange={(e) =>
                            updateEntry(section.id, entry.id, {
                              date: e.target.value,
                            })
                          }
                          placeholder={t.entryDatePlaceholder}
                          className="h-8 text-xs"
                        />
                      </div>
                      <div className="space-y-1 sm:col-span-2">
                        <Label htmlFor={`custom-entry-subtitle-${entry.id}`}>{t.entrySubtitle}</Label>
                        <Input
                          id={`custom-entry-subtitle-${entry.id}`}
                          value={entry.subtitle}
                          onChange={(e) =>
                            updateEntry(section.id, entry.id, {
                              subtitle: e.target.value,
                            })
                          }
                          placeholder={t.entrySubtitlePlaceholder}
                          className="h-8 text-xs"
                        />
                      </div>
                      <div className="space-y-1 sm:col-span-2">
                        <Label htmlFor={`custom-entry-description-${entry.id}`}>{t.entryDescription}</Label>
                        <Textarea
                          id={`custom-entry-description-${entry.id}`}
                          rows={2}
                          value={entry.description}
                          onChange={(e) =>
                            updateEntry(section.id, entry.id, {
                              description: e.target.value,
                            })
                          }
                          placeholder={t.entryDescriptionPlaceholder}
                          className="text-xs min-h-[60px]"
                        />
                        <AIFieldAssistant fieldType="custom-section" currentValue={entry.description} language={cvLanguage} uiLanguage={uiLanguage} cvContext={cvContext} jobContext={jobContext} onJobContextChange={onJobContextChange} onAccept={(description) => updateEntry(section.id, entry.id, { description })} />
                      </div>
                    </div>
                  </div>
                ))}

                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  onClick={() => addEntry(section.id)}
                  className="w-full border border-dashed border-border text-xs"
                >
                  <Plus className="h-3.5 w-3.5" />
                  {t.addEntry}
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
