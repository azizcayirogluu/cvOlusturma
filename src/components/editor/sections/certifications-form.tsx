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
import type { CertificationItem, UILanguage } from "@/lib/schema";
import { getUIStrings } from "@/lib/i18n/ui";
import { arrayMove, generateId } from "@/lib/utils";
import { AIFieldAssistant } from "../ai-field-assistant";
import type { AIFormContextProps } from "@/lib/ai/types";

interface CertificationsFormProps extends AIFormContextProps {
  items: CertificationItem[];
  uiLanguage: UILanguage;
  onChange: (next: CertificationItem[]) => void;
}

export function CertificationsForm({
  items,
  uiLanguage,
  onChange,
  cvContext,
  jobContext,
  onJobContextChange,
  cvLanguage,
}: CertificationsFormProps) {
  const ui = getUIStrings(uiLanguage);
  const t = ui.editor.sections.certifications;
  const [expandedId, setExpandedId] = React.useState<string | null>(
    items[0]?.id ?? null
  );

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const addItem = () => {
    const created: CertificationItem = {
      id: generateId(),
      name: "",
      issuer: "",
      date: "",
      expiryDate: "",
      credentialId: "",
      url: "",
      description: "",
    };
    onChange([created, ...items]);
    setExpandedId(created.id);
  };

  const updateItem = (id: string, patch: Partial<CertificationItem>) => {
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
                  title={item.name.trim() || t.untitled}
                  subtitle={item.issuer || undefined}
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
                      <Label htmlFor={`cert-name-${item.id}`}>{t.name}</Label>
                      <Input
                        id={`cert-name-${item.id}`}
                        value={item.name}
                        onChange={(e) =>
                          updateItem(item.id, { name: e.target.value })
                        }
                        placeholder={t.namePlaceholder}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor={`cert-issuer-${item.id}`}>{t.issuer}</Label>
                      <Input
                        id={`cert-issuer-${item.id}`}
                        value={item.issuer}
                        onChange={(e) =>
                          updateItem(item.id, { issuer: e.target.value })
                        }
                        placeholder={t.issuerPlaceholder}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor={`cert-date-${item.id}`}>{t.date}</Label>
                      <Input
                        id={`cert-date-${item.id}`}
                        value={item.date}
                        onChange={(e) =>
                          updateItem(item.id, { date: e.target.value })
                        }
                        placeholder={ui.common.monthPlaceholder}
                      />
                      <p className="text-[11px] text-muted-foreground">{ui.common.dateHint}</p>
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor={`cert-cred-${item.id}`}>
                        {t.credentialId}
                      </Label>
                      <Input
                        id={`cert-cred-${item.id}`}
                        value={item.credentialId}
                        onChange={(e) =>
                          updateItem(item.id, { credentialId: e.target.value })
                        }
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor={`cert-url-${item.id}`}>{t.url}</Label>
                      <Input
                        id={`cert-url-${item.id}`}
                        value={item.url}
                        onChange={(e) =>
                          updateItem(item.id, { url: e.target.value })
                        }
                      />
                    </div>
                    <div className="space-y-1.5 sm:col-span-2">
                      <Label htmlFor={`cert-description-${item.id}`}>{uiLanguage === "tr" ? "Açıklama (isteğe bağlı)" : "Description (optional)"}</Label>
                      <Textarea id={`cert-description-${item.id}`} rows={2} value={item.description} onChange={(event) => updateItem(item.id, { description: event.target.value })} placeholder={uiLanguage === "tr" ? "Sertifikanın kapsadığı konular" : "What this certification covers"} />
                      <AIFieldAssistant fieldType="certificate-description" currentValue={item.description || `${item.name}${item.issuer ? ` — ${item.issuer}` : ""}`} language={cvLanguage} uiLanguage={uiLanguage} cvContext={cvContext} jobContext={jobContext} onJobContextChange={onJobContextChange} onAccept={(description) => updateItem(item.id, { description })} />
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
