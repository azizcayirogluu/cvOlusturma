"use client";

import { create } from "zustand";
import {
  deleteCV as dbDeleteCV,
  duplicateCV as dbDuplicateCV,
  getCV as dbGetCV,
  listCVs as dbListCVs,
  renameCV as dbRenameCV,
  restoreCV as dbRestoreCV,
  saveCV as dbSaveCV,
} from "@/lib/db";
import {
  createEmptyCVData,
  type CVData,
  type CVLanguage,
  type CVRecord,
  type TemplateId,
} from "@/lib/schema";
import { createSampleCVRecord, getSampleCVData } from "@/lib/sample-data";
import { getTemplateMeta } from "@/lib/templates";
import { generateId } from "@/lib/utils";

export type SaveStatus = "idle" | "saving" | "saved" | "error";
export type SaveErrorCode =
  | "VALIDATION_ERROR"
  | "QUOTA_EXCEEDED"
  | "STORAGE_ERROR"
  | "LOAD_ERROR";

function classifyStorageError(error: unknown): SaveErrorCode {
  if (error && typeof error === "object") {
    const name = "name" in error ? String(error.name) : "";
    if (name === "ZodError") return "VALIDATION_ERROR";
    if (name === "QuotaExceededError") return "QUOTA_EXCEEDED";
  }
  return "STORAGE_ERROR";
}

interface CVStoreState {
  cvs: CVRecord[];
  listLoaded: boolean;
  listError: SaveErrorCode | null;
  activeCV: CVRecord | null;
  activeLoading: boolean;
  saveStatus: SaveStatus;
  saveError: SaveErrorCode | null;
  lastSavedAt: string | null;

  loadList: () => Promise<void>;
  createCV: (params: {
    title: string;
    language: CVLanguage;
    templateId: TemplateId;
    withSample?: boolean;
  }) => Promise<CVRecord>;
  createSample: (
    language: CVLanguage,
    templateId?: TemplateId,
  ) => Promise<CVRecord>;
  duplicate: (id: string, suffix?: string) => Promise<CVRecord | undefined>;
  rename: (id: string, title: string) => Promise<void>;
  remove: (id: string) => Promise<CVRecord | undefined>;
  restore: (record: CVRecord) => Promise<void>;

  loadActiveCV: (id: string) => Promise<CVRecord | null>;
  clearActiveCV: () => void;
  updateActiveMeta: (
    patch: Partial<
      Pick<CVRecord, "title" | "language" | "templateId" | "accentColor">
    >,
  ) => void;
  updateActiveData: (updater: (data: CVData) => CVData) => void;
  flushActiveSave: () => Promise<void>;
}

let saveTimer: ReturnType<typeof setTimeout> | null = null;
let activeLoadToken = 0;
let saveQueue: Promise<void> = Promise.resolve();

function clearPendingTimer() {
  if (saveTimer) {
    clearTimeout(saveTimer);
    saveTimer = null;
  }
}

export const useCVStore = create<CVStoreState>((set, get) => {
  const persistRecord = (record: CVRecord) => {
    const operation = saveQueue
      .catch(() => undefined)
      .then(async () => {
        let lastError: unknown;
        for (let attempt = 0; attempt < 3; attempt += 1) {
          try {
            const saved = await dbSaveCV(record);
            set((state) => {
              const sameActiveVersion =
                state.activeCV?.id === saved.id &&
                state.activeCV.updatedAt === record.updatedAt;
              const existsInList = state.cvs.some((cv) => cv.id === saved.id);
              const nextList = existsInList
                ? state.cvs.map((cv) => (cv.id === saved.id ? saved : cv))
                : [saved, ...state.cvs];
              nextList.sort(
                (a, b) =>
                  new Date(b.updatedAt).getTime() -
                  new Date(a.updatedAt).getTime(),
              );
              return {
                ...(sameActiveVersion
                  ? {
                      activeCV: saved,
                      saveStatus: "saved" as const,
                      saveError: null,
                      lastSavedAt: saved.updatedAt,
                    }
                  : {}),
                cvs: nextList,
              };
            });
            return;
          } catch (error) {
            lastError = error;
            // Validation errors won't succeed on retry — fail fast.
            if (classifyStorageError(error) === "VALIDATION_ERROR") {
              break;
            }
            if (attempt < 2) {
              await new Promise((resolve) =>
                setTimeout(resolve, 200 * (attempt + 1)),
              );
            }
          }
        }
        const code = classifyStorageError(lastError);
        const active = get().activeCV;
        if (active?.id === record.id && active.updatedAt === record.updatedAt) {
          set({ saveStatus: "error", saveError: code });
        }
        throw lastError;
      });
    saveQueue = operation.catch(() => undefined);
    return operation;
  };

  const scheduleSave = (record: CVRecord) => {
    set({ saveStatus: "saving", saveError: null });
    clearPendingTimer();
    saveTimer = setTimeout(() => {
      saveTimer = null;
      const latest = get().activeCV;
      if (!latest || latest.id !== record.id) return;
      void persistRecord(latest).catch(() => undefined);
    }, 350);
  };

  return {
    cvs: [],
    listLoaded: false,
    listError: null,
    activeCV: null,
    activeLoading: false,
    saveStatus: "idle",
    saveError: null,
    lastSavedAt: null,

    loadList: async () => {
      try {
        const cvs = await dbListCVs();
        set({ cvs, listLoaded: true, listError: null });
      } catch (error) {
        set({ listLoaded: true, listError: classifyStorageError(error) });
      }
    },

    createCV: async ({ title, language, templateId, withSample = false }) => {
      const now = new Date().toISOString();
      const meta = getTemplateMeta(templateId);
      const record: CVRecord = {
        id: generateId(),
        title: title.trim(),
        language,
        templateId,
        accentColor: meta.defaultAccent,
        data: withSample ? getSampleCVData(language) : createEmptyCVData(),
        createdAt: now,
        updatedAt: now,
      };
      const saved = await dbSaveCV(record);
      set((state) => ({
        cvs: [saved, ...state.cvs],
      }));
      return saved;
    },

    createSample: async (language, templateId = "modern-professional") => {
      const record = createSampleCVRecord(language, templateId);
      const saved = await dbSaveCV(record);
      set((state) => ({
        cvs: [saved, ...state.cvs],
      }));
      return saved;
    },

    duplicate: async (id, suffix) => {
      const cloned = await dbDuplicateCV(id, suffix);
      if (cloned) {
        set((state) => ({
          cvs: [cloned, ...state.cvs],
        }));
      }
      return cloned;
    },

    rename: async (id, title) => {
      const updated = await dbRenameCV(id, title);
      if (!updated) return;
      set((state) => ({
        cvs: state.cvs.map((c) => (c.id === id ? updated : c)),
        activeCV: state.activeCV?.id === id ? updated : state.activeCV,
      }));
    },

    remove: async (id) => {
      const snapshot = get().cvs.find((c) => c.id === id);
      if (get().activeCV?.id === id) {
        clearPendingTimer();
      }
      await dbDeleteCV(id);
      set((state) => ({
        cvs: state.cvs.filter((c) => c.id !== id),
        activeCV: state.activeCV?.id === id ? null : state.activeCV,
        ...(state.activeCV?.id === id
          ? { saveStatus: "idle" as const, saveError: null }
          : {}),
      }));
      return snapshot;
    },

    restore: async (record) => {
      const restored = await dbRestoreCV(record);
      set((state) => {
        const exists = state.cvs.some((c) => c.id === restored.id);
        const next = exists
          ? state.cvs.map((c) => (c.id === restored.id ? restored : c))
          : [restored, ...state.cvs];
        next.sort(
          (a, b) =>
            new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
        );
        return { cvs: next };
      });
    },

    loadActiveCV: async (id) => {
      clearPendingTimer();
      const token = ++activeLoadToken;
      set({ activeLoading: true, saveStatus: "idle", saveError: null });
      try {
        const found = await dbGetCV(id);
        if (token !== activeLoadToken) return null;
        set({
          activeCV: found ?? null,
          activeLoading: false,
          lastSavedAt: found?.updatedAt ?? null,
          saveStatus: found ? "saved" : "idle",
          saveError: null,
        });
        return found ?? null;
      } catch {
        if (token !== activeLoadToken) return null;
        set({
          activeCV: null,
          activeLoading: false,
          saveStatus: "error",
          saveError: "LOAD_ERROR",
        });
        return null;
      }
    },

    clearActiveCV: () => {
      activeLoadToken += 1;
      clearPendingTimer();
      set({ activeCV: null, saveStatus: "idle", saveError: null });
    },

    updateActiveMeta: (patch) => {
      const current = get().activeCV;
      if (!current) return;
      const next: CVRecord = {
        ...current,
        ...patch,
        updatedAt: new Date().toISOString(),
      };
      set({ activeCV: next });
      scheduleSave(next);
    },

    updateActiveData: (updater) => {
      const current = get().activeCV;
      if (!current) return;
      const next: CVRecord = {
        ...current,
        data: updater(current.data),
        updatedAt: new Date().toISOString(),
      };
      set({ activeCV: next });
      scheduleSave(next);
    },

    flushActiveSave: async () => {
      clearPendingTimer();
      const latest = get().activeCV;
      if (!latest) return;
      set({ saveStatus: "saving", saveError: null });
      try {
        await persistRecord(latest);
      } catch (error) {
        const code = classifyStorageError(error);
        const current = get().activeCV;
        if (
          current?.id === latest.id &&
          current.updatedAt === latest.updatedAt
        ) {
          set({ saveStatus: "error", saveError: code });
        }
      }
    },
  };
});
