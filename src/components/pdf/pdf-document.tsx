import * as React from "react";
import type { CVRecord } from "@/lib/schema";
import { ATSClassicPDF } from "./templates/ats-classic-pdf";
import { ModernProfessionalPDF } from "./templates/modern-professional-pdf";
import { ExecutivePDF } from "./templates/executive-pdf";
import { MinimalPDF } from "./templates/minimal-pdf";
import { CreativePDF } from "./templates/creative-pdf";
import { AcademicPDF } from "./templates/academic-pdf";
import { CorporatePDF } from "./templates/corporate-pdf";
import { TimelinePDF } from "./templates/timeline-pdf";
import { NordicPDF } from "./templates/nordic-pdf";
import { CompactPDF } from "./templates/compact-pdf";

export function CVPDFDocument({ cv }: { cv: CVRecord }) {
  switch (cv.templateId) {
    case "ats-classic":
      return <ATSClassicPDF cv={cv} />;
    case "modern-professional":
      return <ModernProfessionalPDF cv={cv} />;
    case "executive":
      return <ExecutivePDF cv={cv} />;
    case "minimal":
      return <MinimalPDF cv={cv} />;
    case "creative":
      return <CreativePDF cv={cv} />;
    case "academic":
      return <AcademicPDF cv={cv} />;
    case "corporate":
      return <CorporatePDF cv={cv} />;
    case "timeline":
      return <TimelinePDF cv={cv} />;
    case "nordic":
      return <NordicPDF cv={cv} />;
    case "compact":
      return <CompactPDF cv={cv} />;
    default:
      return <ATSClassicPDF cv={cv} />;
  }
}
