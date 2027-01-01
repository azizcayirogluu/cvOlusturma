"use client";

import * as React from "react";
import { Eye, FilePlus2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TemplateSchematic } from "./create-cv-dialog";
import { TEMPLATES } from "@/lib/templates";
import type { TemplateId, UILanguage } from "@/lib/schema";

interface TemplateGallerySectionProps {
  uiLanguage: UILanguage;
  onPreviewTemplate: (templateId: TemplateId) => void;
  onUseTemplate: (templateId: TemplateId) => void;
}

export function TemplateGallerySection({
  uiLanguage,
  onPreviewTemplate,
  onUseTemplate,
}: TemplateGallerySectionProps) {
  const isTr = uiLanguage === "tr";

  return (
    <section
      id="templates-gallery"
      aria-labelledby="template-gallery-title"
      className="space-y-4"
    >
      <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2
            id="template-gallery-title"
            className="font-display text-lg sm:text-xl font-bold tracking-tight text-foreground"
          >
            {isTr ? "Şablon galerisi" : "Template gallery"}
          </h2>
          <p className="mt-0.5 text-sm text-muted-foreground">
            {isTr
              ? "Her şablon farklı tipografi ve yerleşim sunar. Önizleyin veya doğrudan yeni CV başlatın."
              : "Each template features distinct typography and layout. Preview or start a new CV."}
          </p>
        </div>
        <span className="text-xs font-medium text-muted-foreground">
          {TEMPLATES.length} {isTr ? "özgün A4 tasarım" : "distinct A4 layouts"}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {TEMPLATES.map((tpl) => (
          <article
            key={tpl.id}
            className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card shadow-[0_1px_2px_rgba(18,43,69,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-teal/45 hover:shadow-[0_8px_22px_rgba(18,43,69,0.07)]"
          >
            <div className="border-b border-border/70 bg-muted/45 p-4 dark:bg-background/70">
              <div className="mx-auto max-w-[230px] overflow-hidden rounded-md shadow-sm transition-transform duration-200 group-hover:scale-[1.02]">
                <TemplateSchematic id={tpl.id} className="h-[138px]" />
              </div>
            </div>

            <div className="flex flex-1 flex-col gap-2.5 p-4">
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-[15px] font-semibold text-foreground">
                  {tpl.name}
                </h3>
                <Badge variant="outline" className="shrink-0 text-[10.5px] font-medium">
                  {tpl.tag[uiLanguage]}
                </Badge>
              </div>

              <p className="text-xs leading-relaxed text-muted-foreground">
                {tpl.description[uiLanguage]}
              </p>

              <div className="mt-auto flex items-center gap-2 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="h-8 flex-1"
                  onClick={() => onPreviewTemplate(tpl.id)}
                >
                  <Eye className="h-3.5 w-3.5 text-primary" />
                  <span>{isTr ? "Önizle" : "Preview"}</span>
                </Button>
                <Button
                  type="button"
                  size="sm"
                  className="h-8 flex-1"
                  onClick={() => onUseTemplate(tpl.id)}
                >
                  <FilePlus2 className="h-3.5 w-3.5" />
                  <span>{isTr ? "Kullan" : "Use"}</span>
                </Button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
