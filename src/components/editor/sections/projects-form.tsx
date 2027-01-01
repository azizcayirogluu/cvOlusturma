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
import { Textarea } from "@/components/ui/textarea";
import { SortableItem } from "../sortable-item";
import type { ProjectItem, UILanguage } from "@/lib/schema";
import { getUIStrings } from "@/lib/i18n/ui";
import { arrayMove, generateId } from "@/lib/utils";
import { isValidOptionalWebUrl } from "@/lib/validation";
import { AIFieldAssistant } from "../ai-field-assistant";
import type { AIFormContextProps } from "@/lib/ai/types";

interface ProjectsFormProps extends AIFormContextProps {
  items: ProjectItem[];
  uiLanguage: UILanguage;
  onChange: (next: ProjectItem[]) => void;
}

export function ProjectsForm({
  items,
  uiLanguage,
  onChange,
  cvContext,
  jobContext,
  onJobContextChange,
  cvLanguage,
}: ProjectsFormProps) {
  const ui = getUIStrings(uiLanguage);
  const t = ui.editor.sections.projects;
  const [touchedUrls, setTouchedUrls] = React.useState<Record<string, boolean>>({});
  const [expandedId, setExpandedId] = React.useState<string | null>(
    items[0]?.id ?? null
  );

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const addItem = () => {
    const created: ProjectItem = {
      id: generateId(),
      name: "",
      role: "",
      url: "",
      startDate: "",
      endDate: "",
      technologies: "",
      description: "",
    };
    onChange([created, ...items]);
    setExpandedId(created.id);
  };

  const updateItem = (id: string, patch: Partial<ProjectItem>) => {
    onChange(items.map((item) => (item.id === id ? { ...item, ...patch } : item)));
  };

  const urlError = (id: string, value: string) =>
    touchedUrls[id] && !isValidOptionalWebUrl(value);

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
                  title={item.name.trim() || t.untitled}
                  subtitle={item.technologies || item.role || undefined}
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
                    <div className="space-y-1.5">
                      <Label htmlFor={`proj-name-${item.id}`}>{t.name}</Label>
                      <Input
                        id={`proj-name-${item.id}`}
                        value={item.name}
                        onChange={(e) =>
                          updateItem(item.id, { name: e.target.value })
                        }
                        placeholder={t.namePlaceholder}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor={`proj-role-${item.id}`}>{t.role}</Label>
                      <Input
                        id={`proj-role-${item.id}`}
                        value={item.role}
                        onChange={(e) =>
                          updateItem(item.id, { role: e.target.value })
                        }
                        placeholder={t.rolePlaceholder}
                      />
                    </div>
                    <div className="space-y-1.5 sm:col-span-2">
                      <Label htmlFor={`proj-tech-${item.id}`}>
                        {t.technologies}
                      </Label>
                      <Input
                        id={`proj-tech-${item.id}`}
                        value={item.technologies}
                        onChange={(e) =>
                          updateItem(item.id, { technologies: e.target.value })
                        }
                        placeholder={t.technologiesPlaceholder}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor={`proj-start-${item.id}`}>
                        {t.startDate}
                      </Label>
                      <Input
                        id={`proj-start-${item.id}`}
                        value={item.startDate}
                        onChange={(e) =>
                          updateItem(item.id, { startDate: e.target.value })
                        }
                        placeholder={ui.common.monthPlaceholder}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor={`proj-end-${item.id}`}>{t.endDate}</Label>
                      <Input
                        id={`proj-end-${item.id}`}
                        value={item.endDate}
                        onChange={(e) =>
                          updateItem(item.id, { endDate: e.target.value })
                        }
                        placeholder={ui.common.monthPlaceholder}
                      />
                    </div>
                    <p className="sm:col-span-2 -mt-1 text-[11px] text-muted-foreground">{ui.common.dateHint}</p>
                    <div className="space-y-1.5 sm:col-span-2">
                      <Label htmlFor={`proj-url-${item.id}`}>{t.url}</Label>
                      <Input
                        id={`proj-url-${item.id}`}
                        value={item.url}
                        onChange={(e) =>
                          updateItem(item.id, { url: e.target.value })
                        }
                        onBlur={() => setTouchedUrls((state) => ({ ...state, [item.id]: true }))}
                        placeholder={t.urlPlaceholder}
                        aria-invalid={Boolean(urlError(item.id, item.url))}
                        aria-describedby={urlError(item.id, item.url) ? `proj-url-error-${item.id}` : undefined}
                      />
                      {urlError(item.id, item.url) && <p id={`proj-url-error-${item.id}`} role="alert" className="text-xs text-destructive">{ui.editor.sections.personal.urlInvalid}</p>}
                    </div>
                    <div className="space-y-1.5 sm:col-span-2">
                      <Label htmlFor={`proj-desc-${item.id}`}>
                        {t.description}
                      </Label>
                      <Textarea
                        id={`proj-desc-${item.id}`}
                        rows={3}
                        value={item.description}
                        onChange={(e) =>
                          updateItem(item.id, { description: e.target.value })
                        }
                        placeholder={t.descriptionPlaceholder}
                      />
                      <AIFieldAssistant fieldType="project-description" currentValue={item.description} language={cvLanguage} uiLanguage={uiLanguage} cvContext={cvContext} jobContext={jobContext} onJobContextChange={onJobContextChange} onAccept={(description) => updateItem(item.id, { description })} />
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
