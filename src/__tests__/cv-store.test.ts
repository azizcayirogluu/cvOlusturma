import { beforeEach, describe, expect, it } from "vitest";
import { clearAllLocalData, getCV, saveCV } from "@/lib/db";
import { createSampleCVRecord } from "@/lib/sample-data";
import { useCVStore } from "@/store/cv-store";

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

describe("CV autosave store", () => {
  beforeEach(async () => {
    useCVStore.getState().clearActiveCV();
    await clearAllLocalData();
    useCVStore.setState({ cvs: [], listLoaded: false, saveStatus: "idle" });
  });

  it("debounces edits, persists them, and can reload them from IndexedDB", async () => {
    const record = createSampleCVRecord("tr", "modern-professional");
    await saveCV(record);
    await useCVStore.getState().loadActiveCV(record.id);

    useCVStore.getState().updateActiveData((data) => ({
      ...data,
      personal: { ...data.personal, fullName: "Autosave Check" },
    }));
    await wait(500);

    expect(useCVStore.getState().saveStatus).toBe("saved");
    expect((await getCV(record.id))?.data.personal.fullName).toBe("Autosave Check");
    useCVStore.getState().clearActiveCV();
    await useCVStore.getState().loadActiveCV(record.id);
    expect(useCVStore.getState().activeCV?.data.personal.fullName).toBe("Autosave Check");
  });

  it("does not let a delayed save for one CV overwrite the active CV after a switch", async () => {
    const first = createSampleCVRecord("tr", "ats-classic");
    const second = createSampleCVRecord("en", "creative");
    await saveCV(first);
    await saveCV(second);
    await useCVStore.getState().loadActiveCV(first.id);
    useCVStore.getState().updateActiveMeta({ title: "Changed first" });
    const flushFirst = useCVStore.getState().flushActiveSave();
    const loadSecond = useCVStore.getState().loadActiveCV(second.id);
    await Promise.all([flushFirst, loadSecond]);
    useCVStore.getState().updateActiveMeta({ title: "Changed second" });
    await wait(500);

    expect((await getCV(first.id))?.title).toBe("Changed first");
    expect((await getCV(second.id))?.title).toBe("Changed second");
  });

  it("shows an error after failed validation and saves a corrected retry", async () => {
    const record = createSampleCVRecord("tr", "ats-classic");
    await saveCV(record);
    await useCVStore.getState().loadActiveCV(record.id);
    useCVStore.getState().updateActiveMeta({ accentColor: "not-a-color" });
    await wait(500);
    expect(useCVStore.getState().saveStatus).toBe("error");
    expect(useCVStore.getState().saveError).toBe("VALIDATION_ERROR");

    useCVStore.getState().updateActiveMeta({ accentColor: "#123456" });
    await useCVStore.getState().flushActiveSave();
    expect(useCVStore.getState().saveStatus).toBe("saved");
    expect(useCVStore.getState().saveError).toBeNull();
    expect((await getCV(record.id))?.accentColor).toBe("#123456");
  });

  it("serializes rapid edits without letting older snapshots overwrite newer ones", async () => {
    const record = createSampleCVRecord("tr", "modern-professional");
    await saveCV(record);
    await useCVStore.getState().loadActiveCV(record.id);

    useCVStore.getState().updateActiveMeta({ title: "Draft 1" });
    useCVStore.getState().updateActiveMeta({ title: "Draft 2" });
    useCVStore.getState().updateActiveMeta({ title: "Final Draft" });
    await useCVStore.getState().flushActiveSave();

    expect(useCVStore.getState().saveStatus).toBe("saved");
    expect(useCVStore.getState().saveError).toBeNull();
    expect((await getCV(record.id))?.title).toBe("Final Draft");
  });

  it("cancels pending autosave timer when the active CV is removed", async () => {
    const record = createSampleCVRecord("en", "executive");
    await saveCV(record);
    await useCVStore.getState().loadList();
    await useCVStore.getState().loadActiveCV(record.id);

    useCVStore.getState().updateActiveMeta({ title: "Should Not Persist" });
    await useCVStore.getState().remove(record.id);
    await wait(500);

    expect(await getCV(record.id)).toBeUndefined();
    expect(useCVStore.getState().activeCV).toBeNull();
    expect(useCVStore.getState().saveStatus).toBe("idle");
  });

  it("sets error state and saveError when flushActiveSave fails", async () => {
    const record = createSampleCVRecord("tr", "minimal");
    await saveCV(record);
    await useCVStore.getState().loadActiveCV(record.id);

    useCVStore.getState().updateActiveMeta({ accentColor: "invalid-hex" });
    await useCVStore.getState().flushActiveSave();

    expect(useCVStore.getState().saveStatus).toBe("error");
    expect(useCVStore.getState().saveError).toBe("VALIDATION_ERROR");
  });
});
