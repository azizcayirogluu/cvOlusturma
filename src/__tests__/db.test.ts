import { beforeEach, describe, expect, it } from "vitest";
import {
  clearAllLocalData,
  deleteCV,
  duplicateCV,
  exportAllData,
  getCV,
  getSettings,
  importBackupJson,
  inspectBackupJson,
  MAX_BACKUP_BYTES,
  listCVs,
  renameCV,
  restoreCV,
  saveCV,
  updateSettings,
} from "@/lib/db";
import { createSampleCVRecord } from "@/lib/sample-data";

describe("IndexedDB persistence layer (Dexie)", () => {
  beforeEach(async () => {
    await clearAllLocalData();
  });

  it("saves, lists, renames, duplicates, deletes, and restores CVs", async () => {
    const sample = createSampleCVRecord("tr", "modern-professional");
    await saveCV(sample);

    const list = await listCVs();
    expect(list).toHaveLength(1);
    expect(list[0]?.id).toBe(sample.id);

    const renamed = await renameCV(sample.id, "Kıdemli Frontend CV");
    expect(renamed?.title).toBe("Kıdemli Frontend CV");

    const copy = await duplicateCV(sample.id, "(Kopya)");
    expect(copy).toBeDefined();
    expect(copy?.id).not.toBe(sample.id);
    expect(copy?.title).toContain("(Kopya)");
    expect(await listCVs()).toHaveLength(2);

    const beforeDelete = await getCV(sample.id);
    await deleteCV(sample.id);
    expect(await getCV(sample.id)).toBeUndefined();
    expect(await listCVs()).toHaveLength(1);

    await restoreCV(beforeDelete!);
    expect(await listCVs()).toHaveLength(2);
  });

  it("persists settings independently from CVs", async () => {
    const initial = await getSettings();
    expect(initial.uiLanguage).toBe("tr");

    await updateSettings({
      uiLanguage: "en",
      defaultCVLanguage: "en",
      theme: "dark",
    });

    const reloaded = await getSettings();
    expect(reloaded.uiLanguage).toBe("en");
    expect(reloaded.defaultCVLanguage).toBe("en");
    expect(reloaded.theme).toBe("dark");
  });

  it("round-trips full JSON export and import without overwriting existing CVs", async () => {
    const cv = createSampleCVRecord("en", "creative");
    await saveCV(cv);

    const exported = await exportAllData();
    expect(exported.app).toBe("kariyol");
    expect(exported.cvs).toHaveLength(1);

    const result = await importBackupJson(JSON.stringify(exported));
    expect(result.importedCount).toBe(1);
    expect(result.settingsRestored).toBe(true);
    expect(await listCVs()).toHaveLength(2);
  });

  it("restores settings atomically with a full backup and previews the changes", async () => {
    const cv = createSampleCVRecord("en", "creative");
    await saveCV(cv);
    await updateSettings({ uiLanguage: "en", defaultCVLanguage: "en", theme: "dark" });
    const backup = await exportAllData();

    await clearAllLocalData();
    const preview = await inspectBackupJson(JSON.stringify(backup));
    expect(preview).toEqual({ cvCount: 1, settingsIncluded: true, conflicts: 0, version: 2 });
    const result = await importBackupJson(JSON.stringify(backup));

    expect(result.settingsRestored).toBe(true);
    expect(await getSettings()).toMatchObject({ uiLanguage: "en", defaultCVLanguage: "en", theme: "dark" });
    expect(await listCVs()).toHaveLength(1);
  });

  it("accepts version 1 backups and rejects unsupported versions", async () => {
    const backup = await exportAllData();
    const legacy = { ...backup, version: 1 };
    expect((await importBackupJson(JSON.stringify(legacy))).settingsRestored).toBe(true);
    await expect(
      importBackupJson(JSON.stringify({ ...backup, version: 99 }))
    ).rejects.toThrow("UNSUPPORTED_VERSION");
  });

  it("rejects oversized backups and overlong imported text", async () => {
    await expect(importBackupJson(" ".repeat(MAX_BACKUP_BYTES + 1))).rejects.toThrow(
      "IMPORT_LIMIT_EXCEEDED"
    );
    const cv = createSampleCVRecord("tr", "ats-classic");
    cv.data.summary = "x".repeat(50_001);
    await expect(importBackupJson(JSON.stringify(cv))).rejects.toThrow(
      "IMPORT_LIMIT_EXCEEDED"
    );
  });

  it("preserves existing records when a backup contains a colliding ID", async () => {
    const original = createSampleCVRecord("tr", "ats-classic");
    original.title = "My existing CV";
    await saveCV(original);
    const incoming = { ...original, title: "Incoming copy" };
    const preview = await inspectBackupJson(JSON.stringify(incoming));
    const result = await importBackupJson(JSON.stringify(incoming));
    expect(preview.conflicts).toBe(1);
    expect(await getCV(original.id)).toMatchObject({ title: "My existing CV" });
    expect(result.cvs[0]?.title).toContain("Incoming copy");
    expect(result.cvs[0]?.id).not.toBe(original.id);
  });

  it("rejects corrupted JSON and invalid schemas", async () => {
    await expect(importBackupJson("{not valid json")).rejects.toThrow("INVALID_JSON");
    await expect(importBackupJson(JSON.stringify({ hello: "world" }))).rejects.toThrow(
      "INVALID_SCHEMA"
    );
  });
});
