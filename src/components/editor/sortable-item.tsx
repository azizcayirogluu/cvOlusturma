"use client";

import * as React from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { ChevronDown, ChevronUp, GripVertical, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface SortableItemProps {
  id: string;
  index: number;
  total: number;
  title: string;
  subtitle?: string;
  expanded: boolean;
  onToggleExpand: () => void;
  onMoveUp: () => void;
  onMoveDown: () => void;
  onRemove: () => void;
  labels: {
    drag: string;
    moveUp: string;
    moveDown: string;
    remove: string;
  };
  children: React.ReactNode;
}

export function SortableItem({
  id,
  index,
  total,
  title,
  subtitle,
  expanded,
  onToggleExpand,
  onMoveUp,
  onMoveDown,
  onRemove,
  labels,
  children,
}: SortableItemProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  const style: React.CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        "rounded-xl border border-border bg-card shadow-[0_1px_2px_rgba(15,41,66,0.03)] transition-all",
        expanded && "border-brand-blue/30 ring-1 ring-brand-blue/10",
        isDragging && "z-20 shadow-xl ring-2 ring-brand-teal/40 opacity-95"
      )}
    >
      <div className="flex items-center gap-1.5 px-2.5 py-2.5">
        <button
          type="button"
          className="cursor-grab touch-none rounded-md p-1.5 text-muted-foreground/60 hover:bg-accent hover:text-foreground active:cursor-grabbing"
          aria-label={labels.drag}
          {...attributes}
          {...listeners}
        >
          <GripVertical className="h-3.5 w-3.5" />
        </button>

        <button
          type="button"
          onClick={onToggleExpand}
          className="min-w-0 flex-1 text-left px-1 py-0.5 focus-visible:outline-none"
        >
          <p className="truncate text-sm font-semibold text-foreground">{title}</p>
          {subtitle && (
            <p className="truncate text-xs text-muted-foreground mt-0.5">{subtitle}</p>
          )}
        </button>

        <div className="flex items-center gap-0.5 shrink-0">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="h-7 w-7 text-muted-foreground hover:text-primary"
            disabled={index === 0}
            onClick={onMoveUp}
            aria-label={labels.moveUp}
          >
            <ChevronUp className="h-3.5 w-3.5" />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="h-7 w-7 text-muted-foreground hover:text-primary"
            disabled={index === total - 1}
            onClick={onMoveDown}
            aria-label={labels.moveDown}
          >
            <ChevronDown className="h-3.5 w-3.5" />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="h-7 w-7 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
            onClick={onRemove}
            aria-label={labels.remove}
          >
            <Trash2 className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>

      {expanded && (
        <div className="border-t border-border/80 bg-muted/20 px-3 py-3 sm:px-4 sm:py-4 space-y-3.5 rounded-b-xl">
          {children}
        </div>
      )}
    </div>
  );
}
