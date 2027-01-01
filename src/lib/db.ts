import Dexie, { type Table } from "dexie";
import {
  appSettingsSchema,
  cvRecordSchema,
  exportPayloadSchema,
  type AppSettings,
  type CVRecord,
  type ExportPayload,
} from "./schema";
import { generateId } from "./utils";

export const EXPORT_SCHEMA_VERSION = 2;
export const MAX_BACKUP_BYTES = 5 * 1024 * 1024;
export const MAX_BACKUP_CVS = 100;
const MAX_BACKUP_ARRAY_ITEMS = 250;
const MAX_BACKUP_STRING_LENGTH = 50_000;

class CVoraDatabase extends Dexie {
  cvs!: Table<CVRecord, string>;
  settings!: Table<AppSettings, string>;

  constructor() {
    super("cvora-db");
    this.version(1).stores({
      cvs: "id, title, language, templateId, updatedAt, createdAt",
      settings: "id",
    });
  }
}

let dbInstance: CVoraDatabase | null = null;

export function getDB(): CVoraDatabase {
  if (!dbInstance) {
    dbInstance = new CVoraDatabase();
  }
  return dbInstance;
}

export function resetDBInstanceForTests(): void {
  dbInstance = null;
}

export function getDefaultSettings(): AppSettings {
  return {
    id: "default",
    uiLanguage: "tr",
    defaultCVLanguage: "tr",
    theme: "system",
    updatedAt: new Date().toISOString(),
  };
}

export async function listCVs(): Promise<CVRecord[]> {
  const db = getDB();
  const records = await db.cvs.toArray();
  return records.sort(
    (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
  );
}

export async function getCV(id: string): Promise<CVRecord | undefined> {
  const db = getDB();
  return db.cvs.get(id);
}

export async function saveCV(cv: CVRecord): Promise<CVRecord> {
  const parsed = cvRecordSchema.parse({
    ...cv,
    updatedAt: new Date().toISOString(),
  });
  const db = getDB();
  await db.cvs.put(parsed);
  return parsed;
}

export async function restoreCV(cv: CVRecord): Promise<CVRecord> {
  const parsed = cvRecordSchema.parse(cv);
  const db = getDB();
  await db.cvs.put(parsed);
  return parsed;
}

export async function deleteCV(id: string): Promise<void> {
  const db = getDB();
  await db.cvs.delete(id);
}

export async function duplicateCV(
  id: string,
  copySuffix = "(Copy)"
): Promise<CVRecord | undefined> {
  const existing = await getCV(id);
  if (!existing) return undefined;
  const now = new Date().toISOString();
  const cloned: CVRecord = {
    ...structuredClone(existing),
    id: generateId(),
    title: `${existing.title} ${copySuffix}`.slice(0, 120),
    createdAt: now,
    updatedAt: now,
  };
  return saveCV(cloned);
}

export async function renameCV(
  id: string,
  title: string
): Promise<CVRecord | undefined> {
  const existing = await getCV(id);
  if (!existing) return undefined;
  const trimmed = title.trim();
  if (!trimmed) return existing;
  return saveCV({
    ...existing,
    title: trimmed.slice(0, 120),
  });
}

export async function getSettings(): Promise<AppSettings> {
  const db = getDB();
  const found = await db.settings.get("default");
  if (!found) {
    const defaults = getDefaultSettings();
    await db.settings.put(defaults);
    return defaults;
  }
  const parsed = appSettingsSchema.safeParse(found);
  return parsed.success ? parsed.data : getDefaultSettings();
}

export async function updateSettings(
  patch: Partial<Omit<AppSettings, "id" | "updatedAt">>
): Promise<AppSettings> {
  const db = getDB();
  return db.transaction("rw", db.settings, async () => {
    const found = await db.settings.get("default");
    const parsedCurrent = found ? appSettingsSchema.safeParse(found) : null;
    const current = parsedCurrent?.success ? parsedCurrent.data : getDefaultSettings();
    const next = appSettingsSchema.parse({
      ...current,
      ...patch,
      id: "default",
      updatedAt: new Date().toISOString(),
    });
    await db.settings.put(next);
    return next;
  });
}

export async function exportAllData(): Promise<ExportPayload> {
  const [cvs, settings] = await Promise.all([listCVs(), getSettings()]);
  return {
    app: "kariyol",
    version: EXPORT_SCHEMA_VERSION,
    exportedAt: new Date().toISOString(),
    cvs,
    settings,
  };
}

export function exportSingleCVPayload(cv: CVRecord): ExportPayload {
  return {
    app: "kariyol",
    version: EXPORT_SCHEMA_VERSION,
    exportedAt: new Date().toISOString(),
    cvs: [cv],
  };
}

export interface BackupImportPreview {
  cvCount: number;
  settingsIncluded: boolean;
  conflicts: number;
  version: number | null;
}

interface ParsedImport {
  cvs: CVRecord[];
  settings?: AppSettings;
  version: number | null;
}

function enforceImportLimits(value: unknown, path = "backup", depth = 0): void {
  if (depth > 16) {
    throw new Error("IMPORT_LIMIT_EXCEEDED");
  }
  if (typeof value === "string") {
    const maxLength = path.endsWith(".photoDataUrl") ? 1_500_000 : MAX_BACKUP_STRING_LENGTH;
    if (value.length > maxLength) {
      throw new Error("IMPORT_LIMIT_EXCEEDED");
    }
    return;
  }
  if (Array.isArray(value)) {
    if (value.length > MAX_BACKUP_ARRAY_ITEMS) {
      throw new Error("IMPORT_LIMIT_EXCEEDED");
    }
    value.forEach((item, index) => enforceImportLimits(item, `${path}[${index}]`, depth + 1));
    return;
  }
  if (value && typeof value === "object") {
    for (const [key, nested] of Object.entries(value)) {
      if (key === "__proto__" || key === "constructor" || key === "prototype") {
        throw new Error("INVALID_SCHEMA");
      }
      enforceImportLimits(nested, `${path}.${key}`, depth + 1);
    }
  }
}

function parseImport(rawJson: string): ParsedImport {
  if (new TextEncoder().encode(rawJson).byteLength > MAX_BACKUP_BYTES) {
    throw new Error("IMPORT_LIMIT_EXCEEDED");
  }

  let decoded: unknown;
  try {
    decoded = JSON.parse(rawJson);
  } catch {
    throw new Error("INVALID_JSON");
  }

  // Enforce depth, prototype-pollution, and size guards on raw decoded JSON before Zod strips keys
  enforceImportLimits(decoded);

  if (decoded && typeof decoded === "object" && "app" in decoded) {
    const envelope = decoded as { app?: unknown; version?: unknown };
    if (envelope.app !== "cvora" && envelope.app !== "kariyol") {
      throw new Error("INVALID_SCHEMA");
    }
    if (
      typeof envelope.version !== "number" ||
      !Number.isInteger(envelope.version) ||
      envelope.version < 1 ||
      envelope.version > EXPORT_SCHEMA_VERSION
    ) {
      throw new Error("UNSUPPORTED_VERSION");
    }
    const parsed = exportPayloadSchema.safeParse(decoded);
    if (!parsed.success) throw new Error("INVALID_SCHEMA");
    if (parsed.data.cvs.length > MAX_BACKUP_CVS) {
      throw new Error("IMPORT_LIMIT_EXCEEDED");
    }
    enforceImportLimits(parsed.data.cvs);
    return {
      cvs: parsed.data.cvs,
      ...(parsed.data.settings ? { settings: parsed.data.settings } : {}),
      version: parsed.data.version,
    };
  }

  const single = cvRecordSchema.safeParse(decoded);
  if (!single.success) throw new Error("INVALID_SCHEMA");
  enforceImportLimits(single.data);
  return { cvs: [single.data], version: null };
}

export async function inspectBackupJson(rawJson: string): Promise<BackupImportPreview> {
  const parsed = parseImport(rawJson);
  const db = getDB();
  const records = await Promise.all(parsed.cvs.map((cv) => db.cvs.get(cv.id)));
  const seenIds = new Set<string>();
  let conflicts = 0;
  parsed.cvs.forEach((cv, index) => {
    if (records[index] || seenIds.has(cv.id)) conflicts += 1;
    seenIds.add(cv.id);
  });
  return {
    cvCount: parsed.cvs.length,
    settingsIncluded: Boolean(parsed.settings),
    conflicts,
    version: parsed.version,
  };
}

export async function importBackupJson(rawJson: string): Promise<{
  importedCount: number;
  cvs: CVRecord[];
  settingsRestored: boolean;
}> {
  const parsed = parseImport(rawJson);

  const db = getDB();
  const now = new Date().toISOString();
  const inserted: CVRecord[] = [];

  await db.transaction("rw", [db.cvs, db.settings], async () => {
    const idsInThisImport = new Set<string>();
    for (const record of parsed.cvs) {
      const existing = await db.cvs.get(record.id);
      const hasCollision = Boolean(existing) || idsInThisImport.has(record.id);
      let safeId = record.id;
      if (hasCollision) {
        do {
          safeId = generateId();
        } while (idsInThisImport.has(safeId) || (await db.cvs.get(safeId)));
      }
      idsInThisImport.add(safeId);
      const safeRecord: CVRecord = hasCollision
        ? { ...record, id: safeId, title: `${record.title} (Imported)`.slice(0, 120), updatedAt: now }
        : { ...record, updatedAt: record.updatedAt || now };
      await db.cvs.put(safeRecord);
      inserted.push(safeRecord);
    }
    if (parsed.settings) await db.settings.put(parsed.settings);
  });

  return {
    importedCount: inserted.length,
    cvs: inserted,
    settingsRestored: Boolean(parsed.settings),
  };
}

export async function clearAllLocalData(): Promise<void> {
  const db = getDB();
  await db.transaction("rw", db.cvs, db.settings, async () => {
    await db.cvs.clear();
    await db.settings.clear();
  });
}

export async function estimateStorageSizeBytes(): Promise<number> {
  const payload = await exportAllData();
  const json = JSON.stringify(payload);
  return new TextEncoder().encode(json).length;
}
