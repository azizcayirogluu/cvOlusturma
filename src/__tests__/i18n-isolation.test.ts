import { describe, expect, it } from "vitest";
import { getCVLabels } from "@/lib/i18n/cv-labels";
import { getSampleCVData } from "@/lib/sample-data";

const TURKISH_CHARS = /[ğĞşŞıİöÖüÜçÇ]/;

describe("CV language isolation", () => {
  it("keeps English CV labels completely free of Turkish characters or headings", () => {
    const enLabels = getCVLabels("en");
    const serialized = JSON.stringify({
      sections: enLabels.sections,
      contact: enLabels.contact,
      present: enLabels.present,
      gpa: enLabels.gpa,
      credentialId: enLabels.credentialId,
      skillLevels: enLabels.skillLevels,
      languageProficiencies: enLabels.languageProficiencies,
      emptyName: enLabels.emptyName,
    });
    expect(serialized).not.toMatch(TURKISH_CHARS);
    expect(enLabels.sections.experience).toBe("Work Experience");
    expect(enLabels.present).toBe("Present");
  });

  it("keeps English sample CV data strictly English", () => {
    const enData = getSampleCVData("en");
    expect(JSON.stringify(enData)).not.toMatch(TURKISH_CHARS);
  });

  it("provides proper Turkish section labels and sample content", () => {
    const trLabels = getCVLabels("tr");
    const trData = getSampleCVData("tr");
    expect(trLabels.sections.experience).toBe("İş Deneyimi");
    expect(trLabels.sections.education).toBe("Eğitim");
    expect(trLabels.sections.skills).toBe("Yetenekler");
    expect(trLabels.present).toBe("Devam ediyor");
    expect(trData.personal.fullName).toBe("Deniz Yılmaz");
    expect(JSON.stringify(trData)).toMatch(TURKISH_CHARS);
  });
});
