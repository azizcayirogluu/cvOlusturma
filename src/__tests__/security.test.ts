// @vitest-environment node
import { describe, expect, it, vi } from "vitest";
vi.mock("server-only", () => ({}));
import { assertSafeExternalUrl } from "@/lib/ai/service";
import { validateJobMatchRequest } from "@/lib/ai/validator";
import { getPdfExternalHref } from "@/components/pdf/pdf-link";
import { safeFilename } from "@/lib/utils";
import { importBackupJson } from "@/lib/db";

describe("Security hardening checks", () => {
  it("blocks SSRF targets including loopback, private IPs, metadata, and non-http schemes", () => {
    const blocked = [
      "http://localhost:3000/api/ai/status",
      "http://127.0.0.1:11434/api/tags",
      "http://[::1]:8080/",
      "http://0.0.0.0/",
      "http://169.254.169.254/latest/meta-data/",
      "http://metadata.google.internal/",
      "http://10.0.0.1/",
      "http://192.168.1.1/",
      "http://172.16.0.1/",
      "http://100.64.0.1/",
      "http://2130706433/",
      "http://0x7f000001/",
      "file:///etc/passwd",
      "javascript:alert(1)",
    ];
    for (const url of blocked) {
      expect(() => assertSafeExternalUrl(url, "en"), url).toThrow();
    }
    expect(assertSafeExternalUrl("https://example.com/jobs/123", "en").hostname).toBe(
      "example.com"
    );
  });

  it("rejects spoofed image uploads whose magic bytes do not match PNG/JPEG/WebP", () => {
    const fakeSvgBase64 = Buffer.from("<svg onload=alert(1)></svg>").toString("base64");
    expect(() =>
      validateJobMatchRequest({
        language: "en",
        consent: true,
        jobImage: { mimeType: "image/png", base64Data: fakeSvgBase64 },
        cv: { targetRole: "", summary: "Test", experience: [], education: [], skills: [], projects: [] },
      })
    ).toThrow(/signature/i);

    // Valid PNG magic bytes header + minimal padding
    const realPngHeader = Buffer.from([
      0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00, 0x00, 0x00, 0x0d, 0x49, 0x48, 0x44, 0x52,
    ]).toString("base64");
    const valid = validateJobMatchRequest({
      language: "en",
      consent: true,
      jobImage: { mimeType: "image/png", base64Data: realPngHeader },
      cv: { targetRole: "", summary: "Test", experience: [], education: [], skills: [], projects: [] },
    });
    expect(valid.jobImage?.mimeType).toBe("image/png");
  });

  it("rejects prototype pollution keys and dangerous filenames", async () => {
    const pollutedJson =
      '{"app":"kariyol","version":2,"exportedAt":"2026-01-01T00:00:00.000Z","cvs":[{"id":"x","title":"t","language":"en","templateId":"minimal","accentColor":"#18181b","data":{"personal":{},"__proto__":{"polluted":true}},"createdAt":"2026-01-01","updatedAt":"2026-01-01"}]}';
    await expect(importBackupJson(pollutedJson)).rejects.toThrow("INVALID_SCHEMA");

    expect(safeFilename("../../etc/passwd", "pdf")).toBe("etcpasswd.pdf");
    expect(safeFilename("..\\..\\secret", "json")).toBe("secret.json");
    expect(safeFilename("%2e%2e%2fattack", "pdf")).toBe("2e2e2fattack.pdf");
  });

  it("rejects XSS URI schemes in PDF external links", () => {
    expect(getPdfExternalHref("javascript:alert(1)")).toBeUndefined();
    expect(getPdfExternalHref("data:text/html,<script>alert(1)</script>")).toBeUndefined();
    expect(getPdfExternalHref("vbscript:msgbox(1)")).toBeUndefined();
    expect(getPdfExternalHref("https://example.com/cv")).toBe("https://example.com/cv");
  });
});
