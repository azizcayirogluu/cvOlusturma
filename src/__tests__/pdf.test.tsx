// @vitest-environment node
import * as React from "react";
import { beforeAll, describe, expect, it } from "vitest";
import { pdf } from "@react-pdf/renderer";
import { registerPDFFonts } from "@/components/pdf/pdf-fonts";
import { CVPDFDocument } from "@/components/pdf/pdf-document";
import { createSampleCVRecord } from "@/lib/sample-data";
import { TEMPLATES } from "@/lib/templates";
import { generateId } from "@/lib/utils";
import { getPdfContactHref, getPdfExternalHref } from "@/components/pdf/pdf-link";

describe("PDF rendering engine (all 6 templates)", () => {
  beforeAll(() => {
    registerPDFFonts("");
  });

  for (const tpl of TEMPLATES) {
    it(`generates valid PDF bytes for ${tpl.id} (Turkish + English)`, async () => {
      const trCV = createSampleCVRecord("tr", tpl.id);
      const trBlob = await pdf(<CVPDFDocument cv={trCV} />).toBlob();
      expect(trBlob.size).toBeGreaterThan(2000);
      const trHeader = await trBlob.slice(0, 5).text();
      expect(trHeader).toBe("%PDF-");

      const enCV = createSampleCVRecord("en", tpl.id);
      const enBlob = await pdf(<CVPDFDocument cv={enCV} />).toBlob();
      expect(enBlob.size).toBeGreaterThan(2000);
      const enHeader = await enBlob.slice(0, 5).text();
      expect(enHeader).toBe("%PDF-");
    }, 20000);
  }

  it("creates clickable contact, project, and certification links in every template", async () => {
    for (const tpl of TEMPLATES) {
      const cv = createSampleCVRecord("en", tpl.id);
      cv.data.personal.email = "alex@example.com";
      cv.data.personal.phone = "+1 (555) 123-4567";
      cv.data.personal.website = "example.com/portfolio";
      cv.data.personal.linkedin = "https://linkedin.com/in/alex";
      cv.data.personal.github = "github.com/alex";
      cv.data.projects[0]!.url = "example.com/project";
      cv.data.certifications[0]!.url = "example.com/certificate";

      const blob = await pdf(<CVPDFDocument cv={cv} />).toBlob();
      const raw = await blob.text();
      expect(raw, tpl.id).toContain("/Subtype /Link");
      expect(raw, tpl.id).toContain("mailto:alex@example.com");
      expect(raw, tpl.id).toContain("tel:+15551234567");
      expect(raw, tpl.id).toContain("https://example.com/portfolio");
      expect(raw, tpl.id).toContain("https://example.com/project");
      expect(raw, tpl.id).toContain("https://example.com/certificate");
    }
  }, 60000);

  it("normalizes bare domains and rejects unsafe URL protocols", () => {
    expect(getPdfExternalHref("example.com/portfolio")).toBe("https://example.com/portfolio");
    expect(getPdfExternalHref("javascript:alert(1)")).toBeUndefined();
    expect(getPdfContactHref("email", "alex@example.com")).toBe("mailto:alex@example.com");
    expect(getPdfContactHref("location", "Istanbul")).toBeUndefined();
  });

  it("handles multi-page Turkish CV content cleanly without throwing", async () => {
    const cv = createSampleCVRecord("tr", "ats-classic");
    const longEntries = Array.from({ length: 12 }, (_, idx) => ({
      id: generateId(),
      position: `Kıdemli Sistem Mimarı #${idx + 1}`,
      company: "Çağıl Teknoloji ve Danışmanlık A.Ş.",
      location: "İstanbul / Şişli",
      startDate: "2020-01",
      endDate: "2024-06",
      current: false,
      description:
        "Ölçeklenebilir dağıtık mimariler, Türkçe karakter desteği (ğ, Ğ, ş, Ş, ı, İ, ö, Ö, ü, Ü, ç, Ç) ve yüksek erişilebilirlikli kullanıcı arayüzleri geliştirildi.",
      highlights: [
        "Yük altında yanıt sürelerini %45 düşürdüm.",
        "Tasarım sistemi standardizasyonu ve otomatik kalite kapıları kurdum.",
      ],
    }));
    cv.data.experience = longEntries;

    const blob = await pdf(<CVPDFDocument cv={cv} />).toBlob();
    expect(blob.size).toBeGreaterThan(5000);
    const header = await blob.slice(0, 5).text();
    expect(header).toBe("%PDF-");
  }, 20000);

  it("keeps long Turkish content across multiple real PDF pages in all templates", async () => {
    for (const tpl of TEMPLATES) {
      const cv = createSampleCVRecord("tr", tpl.id);
      cv.data.experience = Array.from({ length: 12 }, (_, idx) => ({
        id: generateId(),
        position: `Kıdemli Sistem Mimarı ${idx + 1}`,
        company: "Çağıl Teknoloji ve Danışmanlık A.Ş.",
        location: "İstanbul / Şişli",
        startDate: "2020-01",
        endDate: "2024-06",
        current: false,
        description: "Ölçeklenebilir yazılım mimarileri, erişilebilir arayüzler ve yerel veri koruma süreçleri geliştirdim. ".repeat(3),
        highlights: [
          "Türkçe karakterler: ğ Ğ ş Ş ı İ ö Ö ü Ü ç Ç.",
          "Kullanıcı odaklı süreçlerle ölçülebilir kalite iyileştirmeleri sağladım.",
        ],
      }));
      cv.data.education = Array.from({ length: 4 }, (_, idx) => ({
        id: generateId(), school: `Üniversite ve Araştırma Enstitüsü ${idx + 1}`,
        degree: "Yüksek Lisans", field: "Bilgisayar Bilimleri", location: "Ankara",
        startDate: "2015-09", endDate: "2019-06", current: false, gpa: "3.8 / 4.0",
        description: "Dağıtık sistemler ve insan bilgisayar etkileşimi üzerine araştırma.",
      }));
      cv.data.projects = Array.from({ length: 8 }, (_, idx) => ({
        id: generateId(), name: `Geniş Kapsamlı Açık Kaynak Projesi ${idx + 1}`,
        role: "Teknik lider", url: "example.com/project", startDate: "2021-01", endDate: "2022-12",
        technologies: "TypeScript, React, IndexedDB", description: "Uzun açıklama: " + "Gizliliği koruyan çevrimdışı kullanıcı deneyimi tasarladım. ".repeat(3),
      }));
      cv.data.certifications = Array.from({ length: 10 }, (_, idx) => ({
        id: generateId(), name: `Erişilebilirlik ve Güvenli Yazılım Sertifikası ${idx + 1}`,
        issuer: "Uluslararası Teknoloji Enstitüsü", date: "2023-05", expiryDate: "",
        credentialId: `CERT-${idx + 1000}`, url: "example.com/certificate", description: "",
      }));

      const blob = await pdf(<CVPDFDocument cv={cv} />).toBlob();
      const raw = await blob.text();
      const pageCount = [...raw.matchAll(/\/Type\s*\/Page\b/g)].length;
      expect(raw.slice(0, 5), tpl.id).toBe("%PDF-");
      expect(blob.size, tpl.id).toBeGreaterThan(5000);
      expect(pageCount, tpl.id).toBeGreaterThanOrEqual(2);
      expect(pageCount, tpl.id).toBeLessThan(16);
    }
  }, 60000);
});
