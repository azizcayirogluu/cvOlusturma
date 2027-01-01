import { beforeEach, describe, expect, it } from "vitest";
import { clearAllLocalData, getDefaultSettings, getSettings } from "@/lib/db";
import { useSettingsStore } from "@/store/settings-store";

describe("settings persistence store", () => {
  beforeEach(async () => {
    await clearAllLocalData();
    useSettingsStore.setState({ settings: getDefaultSettings(), hydrated: false });
  });

  it("persists preferences before reflecting them in memory", async () => {
    expect(await useSettingsStore.getState().setUILanguage("en")).toBe(true);
    expect(await useSettingsStore.getState().setThemePreference("dark")).toBe(true);
    expect(await getSettings()).toMatchObject({ uiLanguage: "en", theme: "dark" });
    expect(useSettingsStore.getState().settings).toMatchObject({ uiLanguage: "en", theme: "dark" });
  });

  it("keeps memory state unchanged when a preference cannot be persisted", async () => {
    const before = useSettingsStore.getState().settings;
    const succeeded = await useSettingsStore.getState().setUILanguage("fr" as "tr");
    expect(succeeded).toBe(false);
    expect(useSettingsStore.getState().settings).toEqual(before);
    expect(await getSettings()).toMatchObject({ uiLanguage: "tr" });
  });
});
