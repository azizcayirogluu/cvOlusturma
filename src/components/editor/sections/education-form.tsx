"use client";

import * as React from "react";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { SortableItem } from "../sortable-item";
import type { EducationItem, UILanguage } from "@/lib/schema";
import { getUIStrings } from "@/lib/i18n/ui";
import { arrayMove, generateId } from "@/lib/utils";
import { AIFieldAssistant } from "../ai-field-assistant";
import type { AIFormContextProps } from "@/lib/ai/types";

interface EducationFormProps extends AIFormContextProps {
  items: EducationItem[];
  uiLanguage: UILanguage;
  onChange: (next: EducationItem[]) => void;
}

export function EducationForm({
  items,
  uiLanguage,
  onChange,
  cvContext,
  jobContext,
  onJobContextChange,
  cvLanguage,
}: EducationFormProps) {
  const ui = getUIStrings(uiLanguage);
  const t = ui.editor.sections.education;
  const [expandedId, setExpandedId] = React.useState<string | null>(
    items[0]?.id ?? null
  );

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const addItem = () => {
    const created: EducationItem = {
      id: generateId(),
      school: "",
      degree: "",
      field: "",
      location: "",
      startDate: "",
      endDate: "",
      current: false,
      gpa: "",
      description: "",
    };
    onChange([created, ...items]);
    setExpandedId(created.id);
  };

  const updateItem = (id: string, patch: Partial<EducationItem>) => {
    onChange(items.map((item) => (item.id === id ? { ...item, ...patch } : item)));
  };

  const removeItem = (id: string) => {
    onChange(items.filter((item) => item.id !== id));
    if (expandedId === id) setExpandedId(null);
  };

  const move = (from: number, to: number) => onChange(arrayMove(items, from, to));

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    const oldIdx = items.findIndex((i) => i.id === active.id);
    const newIdx = items.findIndex((i) => i.id === over.id);
    if (oldIdx !== -1 && newIdx !== -1) move(oldIdx, newIdx);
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
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext
            items={items.map((i) => i.id)}
            strategy={verticalListSortingStrategy}
          >
            <div className="space-y-2.5">
              {items.map((item, idx) => (
                <SortableItem
                  key={item.id}
                  id={item.id}
                  index={idx}
                  total={items.length}
                  title={item.school.trim() || t.untitled}
                  subtitle={
                    [item.degree, item.field].filter(Boolean).join(" · ") ||
                    undefined
                  }
                  expanded={expandedId === item.id}
                  onToggleExpand={() =>
                    setExpandedId(expandedId === item.id ? null : item.id)
                  }
                  onMoveUp={() => move(idx, idx - 1)}
                  onMoveDown={() => move(idx, idx + 1)}
                  onRemove={() => removeItem(item.id)}
                  labels={{
                    drag: ui.editor.dragToReorder,
                    moveUp: ui.editor.moveUp,
                    moveDown: ui.editor.moveDown,
                    remove: ui.editor.remove,
                  }}
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1.5 sm:col-span-2">
                      <Label htmlFor={`edu-school-${item.id}`}>{t.school}</Label>
                      <Input
                        id={`edu-school-${item.id}`}
                        value={item.school}
                        onChange={(e) =>
                          updateItem(item.id, { school: e.target.value })
                        }
                        placeholder={t.schoolPlaceholder}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor={`edu-deg-${item.id}`}>{t.degree}</Label>
                      <Input
                        id={`edu-deg-${item.id}`}
                        value={item.degree}
                        onChange={(e) =>
                          updateItem(item.id, { degree: e.target.value })
                        }
                        placeholder={t.degreePlaceholder}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor={`edu-field-${item.id}`}>{t.field}</Label>
                      <Input
                        id={`edu-field-${item.id}`}
                        value={item.field}
                        onChange={(e) =>
                          updateItem(item.id, { field: e.target.value })
                        }
                        placeholder={t.fieldPlaceholder}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor={`edu-loc-${item.id}`}>{t.location}</Label>
                      <Input
                        id={`edu-loc-${item.id}`}
                        value={item.location}
                        onChange={(e) =>
                          updateItem(item.id, { location: e.target.value })
                        }
                        placeholder={t.locationPlaceholder}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor={`edu-gpa-${item.id}`}>{t.gpa}</Label>
                      <Input
                        id={`edu-gpa-${item.id}`}
                        value={item.gpa}
                        onChange={(e) =>
                          updateItem(item.id, { gpa: e.target.value })
                        }
                        placeholder={t.gpaPlaceholder}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor={`edu-start-${item.id}`}>{t.startDate}</Label>
                      <Input
                        id={`edu-start-${item.id}`}
                        value={item.startDate}
                        onChange={(e) =>
                          updateItem(item.id, { startDate: e.target.value })
                        }
                        placeholder={ui.common.monthPlaceholder}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor={`edu-end-${item.id}`}>{t.endDate}</Label>
                      <Input
                        id={`edu-end-${item.id}`}
                        disabled={item.current}
                        value={item.current ? "" : item.endDate}
                        onChange={(e) =>
                          updateItem(item.id, { endDate: e.target.value })
                        }
                        placeholder={ui.common.monthPlaceholder}
                      />
                    </div>
                    <p className="sm:col-span-2 -mt-1 text-[11px] text-muted-foreground">{ui.common.dateHint}</p>
                    <div className="sm:col-span-2 flex items-center gap-2.5">
                      <Switch
                        id={`edu-cur-${item.id}`}
                        checked={item.current}
                        onCheckedChange={(checked) =>
                          updateItem(item.id, {
                            current: checked,
                            endDate: checked ? "" : item.endDate,
                          })
                        }
                      />
                      <Label
                        htmlFor={`edu-cur-${item.id}`}
                        className="cursor-pointer font-normal text-muted-foreground"
                      >
                        {t.current}
                      </Label>
                    </div>
                    <div className="space-y-1.5 sm:col-span-2">
                      <Label htmlFor={`edu-desc-${item.id}`}>
                        {t.description}
                      </Label>
                      <Textarea
                        id={`edu-desc-${item.id}`}
                        rows={2}
                        value={item.description}
                        onChange={(e) =>
                          updateItem(item.id, { description: e.target.value })
                        }
                        placeholder={t.descriptionPlaceholder}
                      />
                      <AIFieldAssistant fieldType="education-description" currentValue={item.description} language={cvLanguage} uiLanguage={uiLanguage} cvContext={cvContext} jobContext={jobContext} onJobContextChange={onJobContextChange} onAccept={(description) => updateItem(item.id, { description })} />
                    </div>
                  </div>
                </SortableItem>
              ))}
            </div>
          </SortableContext>
        </DndContext>
      )}
    </div>
  );
}
