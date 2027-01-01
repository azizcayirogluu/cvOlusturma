"use client";

import * as React from "react";
import { Download, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button, type ButtonProps } from "@/components/ui/button";
import type { CVRecord, UILanguage } from "@/lib/schema";
import { getUIStrings } from "@/lib/i18n/ui";
import { buildCVFilename, downloadBlob } from "@/lib/utils";

export async function generateAndDownloadCVPdf(cv: CVRecord): Promise<void> {
  const [{ pdf }, { registerPDFFonts }, { CVPDFDocument }] = await Promise.all([
    import("@react-pdf/renderer"),
    import("./pdf-fonts"),
    import("./pdf-document"),
  ]);

  registerPDFFonts();
  const blob = await pdf(<CVPDFDocument cv={cv} />).toBlob();
  downloadBlob(
    blob,
    buildCVFilename(cv.data.personal.fullName, cv.title, "pdf")
  );
}

interface PDFDownloadButtonProps extends Omit<ButtonProps, "onClick"> {
  cv: CVRecord;
  uiLanguage: UILanguage;
  label?: string;
  compactOnMobile?: boolean;
}

export function PDFDownloadButton({
  cv,
  uiLanguage,
  label,
  compactOnMobile = false,
  ...props
}: PDFDownloadButtonProps) {
  const t = getUIStrings(uiLanguage);
  const [loading, setLoading] = React.useState(false);

  const handleDownload = async () => {
    setLoading(true);
    try {
      await generateAndDownloadCVPdf(cv);
      toast.success(t.editor.pdfReadyToast);
    } catch (err) {
      console.error("PDF generation failed:", err);
      toast.error(t.editor.pdfErrorToast);
    } finally {
      setLoading(false);
    }
  };

  const fullText = loading
    ? t.editor.generatingPdf
    : (label ?? t.editor.downloadPdf);

  return (
    <Button
      onClick={handleDownload}
      disabled={loading}
      aria-label={compactOnMobile ? fullText : undefined}
      {...props}
    >
      {loading ? (
        <Loader2 className="h-4 w-4 animate-spin shrink-0" />
      ) : (
        <Download className="h-4 w-4 shrink-0" />
      )}
      {compactOnMobile ? (
        <>
          <span className="hidden sm:inline">{fullText}</span>
          <span className="sm:hidden">PDF</span>
        </>
      ) : (
        <span>{fullText}</span>
      )}
    </Button>
  );
}
