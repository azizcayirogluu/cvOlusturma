"use client";

import * as React from "react";
import type { CVRecord } from "@/lib/schema";
import { ATSClassicPreview } from "./templates/ats-classic";
import { ModernProfessionalPreview } from "./templates/modern-professional";
import { ExecutivePreview } from "./templates/executive";
import { MinimalPreview } from "./templates/minimal";
import { CreativePreview } from "./templates/creative";
import { AcademicPreview } from "./templates/academic";
import { CorporatePreview } from "./templates/corporate";
import { TimelinePreview } from "./templates/timeline";
import { NordicPreview } from "./templates/nordic";
import { CompactPreview } from "./templates/compact";

export function CVPreviewRenderer({ cv }: { cv: CVRecord }) {
  switch (cv.templateId) {
    case "ats-classic":
      return <ATSClassicPreview cv={cv} />;
    case "modern-professional":
      return <ModernProfessionalPreview cv={cv} />;
    case "executive":
      return <ExecutivePreview cv={cv} />;
    case "minimal":
      return <MinimalPreview cv={cv} />;
    case "creative":
      return <CreativePreview cv={cv} />;
    case "academic":
      return <AcademicPreview cv={cv} />;
    case "corporate":
      return <CorporatePreview cv={cv} />;
    case "timeline":
      return <TimelinePreview cv={cv} />;
    case "nordic":
      return <NordicPreview cv={cv} />;
    case "compact":
      return <CompactPreview cv={cv} />;
    default:
      return <ATSClassicPreview cv={cv} />;
  }
}
