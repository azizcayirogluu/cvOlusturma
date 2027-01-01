"use client";

import * as React from "react";
import { FileText, Maximize2, ZoomIn, ZoomOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CVPreviewRenderer } from "@/components/cv-preview/cv-preview-renderer";
import type { CVRecord, UILanguage } from "@/lib/schema";
import { getUIStrings } from "@/lib/i18n/ui";

const A4_WIDTH = 794;
const A4_HEIGHT = 1123;

interface PreviewPaneProps {
  cv: CVRecord;
  uiLanguage: UILanguage;
}

export function PreviewPane({ cv, uiLanguage }: PreviewPaneProps) {
  const t = getUIStrings(uiLanguage);
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [fitScale, setFitScale] = React.useState(0.68);
  const [manualZoom, setManualZoom] = React.useState<number | null>(null);

  React.useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const computeScale = () => {
      const gutter = el.clientWidth < 500 ? 24 : 48;
      const available = el.clientWidth - gutter;
      if (available <= 0) return;
      const computed = Math.min(1, Math.max(0.32, available / A4_WIDTH));
      setFitScale(Number(computed.toFixed(3)));
    };

    computeScale();
    const ro = new ResizeObserver(computeScale);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const scale = manualZoom ?? fitScale;
  const contentRef = React.useRef<HTMLDivElement>(null);
  const [pageHeight, setPageHeight] = React.useState(A4_HEIGHT);

  React.useEffect(() => {
    const el = contentRef.current;
    if (!el) return;
    const updateHeight = () => {
      setPageHeight(Math.max(A4_HEIGHT, el.scrollHeight));
    };
    updateHeight();
    const ro = new ResizeObserver(updateHeight);
    ro.observe(el);
    return () => ro.disconnect();
  }, [cv]);

  const pageCount = Math.max(1, Math.ceil((pageHeight - 24) / A4_HEIGHT));

  const zoomIn = () => setManualZoom(Math.min(1.25, Number((scale + 0.1).toFixed(2))));
  const zoomOut = () => setManualZoom(Math.max(0.35, Number((scale - 0.1).toFixed(2))));
  const fit = () => setManualZoom(null);

  const pageLabel =
    uiLanguage === "tr"
      ? `${pageCount} Sayfa`
      : `${pageCount} Page${pageCount === 1 ? "" : "s"}`;

  return (
    <div className="flex h-full flex-col cv-stage-bg overflow-hidden">
      {/* Studio Zoom Toolbar */}
      <div className="flex items-center justify-between gap-2 border-b border-border/80 bg-card/90 backdrop-blur-md px-2.5 sm:px-3.5 py-2 shrink-0">
        <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
          <span className="inline-flex items-center gap-1 rounded-md bg-secondary px-1.5 sm:px-2 py-0.5 text-[10.5px] sm:text-[11px] font-semibold text-primary shrink-0">
            <FileText className="h-3 w-3 text-brand-teal" />
            <span>A4 · {cv.language.toUpperCase()}</span>
          </span>
          <span className="text-[10.5px] sm:text-[11px] font-medium text-muted-foreground tabular-nums truncate">
            {pageLabel}
          </span>
        </div>

        <div className="flex items-center gap-0.5 sm:gap-1 rounded-lg border border-border bg-background/80 p-0.5 shrink-0">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="h-6 w-6 rounded"
            onClick={zoomOut}
            aria-label={t.editor.zoomOut}
          >
            <ZoomOut className="h-3.5 w-3.5" />
          </Button>
          <span className="w-9 sm:w-11 text-center text-[10.5px] sm:text-[11px] font-semibold tabular-nums text-foreground">
            {Math.round(scale * 100)}%
          </span>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="h-6 w-6 rounded"
            onClick={zoomIn}
            aria-label={t.editor.zoomIn}
          >
            <ZoomIn className="h-3.5 w-3.5" />
          </Button>
          <div className="mx-0.5 h-3.5 w-px bg-border" />
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="h-6 px-1.5 sm:px-2 text-[11px] rounded"
            onClick={fit}
            aria-label={t.editor.fitWidth}
          >
            <Maximize2 className="h-3 w-3" />
            <span className="hidden sm:inline">{t.editor.fitWidth}</span>
          </Button>
        </div>
      </div>

      {/* Scrollable A4 Studio Stage */}
      <div
        ref={containerRef}
        className="flex-1 overflow-auto p-3 sm:p-5 lg:p-6 flex justify-center items-start"
      >
        <div
          style={{
            width: `${Math.round(A4_WIDTH * scale)}px`,
            height: `${Math.round(pageHeight * scale)}px`,
            position: "relative",
          }}
        >
          <div
            ref={contentRef}
            style={{
              width: `${A4_WIDTH}px`,
              transform: `scale(${scale})`,
              transformOrigin: "top left",
              position: "relative",
            }}
          >
            <CVPreviewRenderer cv={cv} />

            {/* Subtle visual page break guides for multi-page CVs */}
            {pageCount > 1 &&
              Array.from({ length: pageCount - 1 }, (_, i) => {
                const top = (i + 1) * A4_HEIGHT;
                return (
                  <div
                    key={top}
                    className="pointer-events-none absolute inset-x-0 flex items-center justify-center"
                    style={{ top: `${top}px` }}
                  >
                    <div className="w-full border-t-2 border-dashed border-brand-teal/55" />
                    <span className="absolute rounded-full border border-brand-teal/35 bg-card px-2.5 py-0.5 text-[11px] font-semibold text-brand-teal shadow-sm">
                      {uiLanguage === "tr" ? `Sayfa ${i + 2}` : `Page ${i + 2}`}
                    </span>
                  </div>
                );
              })}
          </div>
        </div>
      </div>
    </div>
  );
}
