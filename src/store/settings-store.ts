"use client";

import { create } from "zustand";
import { getDefaultSettings, getSettings, updateSettings } from "@/lib/db";
import type {
  AppSettings,
  CVLanguage,
  ThemePreference,
  UILanguage,
} from "@/lib/schema";

interface SettingsState {
  settings: AppSettings;
  hydrated: boolean;
  hydrate: () => Promise<void>;
  setUILanguage: (lang: UILanguage) => Promise<boolean>;
  setDefaultCVLanguage: (lang: CVLanguage) => Promise<boolean>;
  setThemePreference: (theme: ThemePreference) => Promise<boolean>;
  reset: () => void;
}

export const useSettingsStore = create<SettingsState>((set, get) => ({
  settings: getDefaultSettings(),
  hydrated: false,

  hydrate: async () => {
    try {
      const loaded = await getSettings();
      set({ settings: loaded, hydrated: true });
    } catch {
      set({ hydrated: true });
    }
  },

  setUILanguage: async (uiLanguage) => {
    try {
      const saved = await updateSettings({ uiLanguage });
      set({ settings: saved });
      return true;
    } catch {
      set({ settings: get().settings });
      return false;
    }
  },

  setDefaultCVLanguage: async (defaultCVLanguage) => {
    try {
      const saved = await updateSettings({ defaultCVLanguage });
      set({ settings: saved });
      return true;
    } catch {
      set({ settings: get().settings });
      return false;
    }
  },

  setThemePreference: async (theme) => {
    try {
      const saved = await updateSettings({ theme });
      set({ settings: saved });
      return true;
    } catch {
      set({ settings: get().settings });
      return false;
    }
  },

  reset: () => {
    set({ settings: getDefaultSettings(), hydrated: true });
  },
}));
