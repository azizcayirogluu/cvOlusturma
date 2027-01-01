import { describe, expect, it } from "vitest";
import {
  createEmptyCVData,
  cvRecordSchema,
  getCVCompletionScore,
} from "@/lib/schema";
import { createSampleCVRecord } from "@/lib/sample-data";
import { buildCVFilename, safeFilename } from "@/lib/utils";
import { formatDateRange } from "@/lib/date-utils";

describe("schema and utilities", () => {
  it("validates sample CV records in both languages", () => {
    const tr = createSampleCVRecord("tr", "ats-classic");
    const en = createSampleCVRecord("en", "executive");
    expect(cvRecordSchema.safeParse(tr).success).toBe(true);
    expect(cvRecordSchema.safeParse(en).success).toBe(true);
    expect(getCVCompletionScore(tr)).toBe(100);
    expect(getCVCompletionScore(en)).toBe(100);
  });

  it("scores an empty CV at 0%", () => {
    const empty = {
      id: "empty-1",
      title: "Draft",
      language: "en" as const,
      templateId: "minimal" as const,
      accentColor: "#18181b",
      data: createEmptyCVData(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    expect(getCVCompletionScore(empty)).toBe(0);
  });

  it("does not count empty section rows toward completion", () => {
    const empty = {
      id: "empty-rows",
      title: "Draft",
      language: "en" as const,
      templateId: "minimal" as const,
      accentColor: "#18181b",
      data: {
        ...createEmptyCVData(),
        experience: [{ id: "exp", position: "", company: "", location: "", startDate: "", endDate: "", current: false, description: "", highlights: [] }],
        education: [{ id: "edu", school: "", degree: "", field: "", location: "", startDate: "", endDate: "", current: false, gpa: "", description: "" }],
        skills: [{ id: "skill", name: "", category: "" }],
        languages: [{ id: "lang", name: "", proficiency: "b2" as const, description: "" }],
      },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    expect(getCVCompletionScore(empty)).toBe(0);
  });

  it("accepts common email and domain-only web address formats", async () => {
    const { isValidOptionalEmail, isValidOptionalWebUrl } = await import("@/lib/validation");
    expect(isValidOptionalEmail("person@example.com")).toBe(true);
    expect(isValidOptionalEmail("bad-address")).toBe(false);
    expect(isValidOptionalWebUrl("linkedin.com/in/person")).toBe(true);
    expect(isValidOptionalWebUrl("javascript:alert(1)")).toBe(false);
    expect(isValidOptionalWebUrl("bad url")).toBe(false);
  });

  it("transliterates Turkish filenames safely", () => {
    expect(safeFilename("Yazılım Mühendisi — Örnek CV", "pdf")).toBe(
      "yazilim-muhendisi-ornek-cv.pdf"
    );
    expect(safeFilename("Çağrı Şahin CV", "json")).toBe("cagri-sahin-cv.json");
    expect(buildCVFilename("Aziz Çayıroğlu", "Örnek CV", "pdf")).toBe(
      "aziz-cayiroglu-kariyol.pdf"
    );
    expect(buildCVFilename("", "Yazılım Mühendisi", "pdf")).toBe(
      "yazilim-muhendisi-kariyol.pdf"
    );
    expect(buildCVFilename("", "", "pdf")).toBe("kariyol-cv.pdf");
  });

  it("formats date ranges in strict CV language", () => {
    expect(formatDateRange("2022-03", "", true, "tr")).toBe(
      "Mar 2022 – Devam ediyor"
    );
    expect(formatDateRange("2022-03", "", true, "en")).toBe(
      "Mar 2022 – Present"
    );
    expect(formatDateRange("2019-06", "2022-02", false, "tr")).toBe(
      "Haz 2019 – Şub 2022"
    );
    expect(formatDateRange("2019-06", "2022-02", false, "en")).toBe(
      "Jun 2019 – Feb 2022"
    );
  });
});
