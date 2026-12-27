import { Storage } from "@google-cloud/storage";
import fs from "fs";
import path from "path";
import crypto from "crypto";
import { PROPERTIES, type Property } from "./src/data/properties";

export type InquiryType = "randevu" | "degerleme" | "iletisim";
export type InquiryStatus = "yeni" | "arandi" | "tamamlandi";

export interface InquiryRecord {
  id: string;
  type: InquiryType;
  status: InquiryStatus;
  name: string;
  phone: string;
  email?: string;
  subject?: string;
  propertyCode?: string;
  propertyTitle?: string;
  visitType?: string;
  preferredDate?: string;
  details: string;
  createdAt: string;
  updatedAt: string;
}

const BUCKET_NAME = process.env.GCS_BUCKET || "eycodex";
const PROPERTIES_PATH = process.env.GCS_PROPERTIES_PATH || "kirsehir-emlak/data/properties.json";
const PROPERTIES_BACKUP_PATH = PROPERTIES_PATH.replace(/\.json$/i, ".backup.json");
const INQUIRIES_PATH = process.env.GCS_INQUIRIES_PATH || "kirsehir-emlak/data/inquiries.json";
const INQUIRIES_BACKUP_PATH = INQUIRIES_PATH.replace(/\.json$/i, ".backup.json");
const LOCAL_KEY_FILE = process.env.GCP_KEY_FILE || "C:/Users/EyCodex/.gemini/config/gcp-key.json";

let storageClient: Storage | null = null;
let propertiesQueue: Promise<unknown> = Promise.resolve();
let inquiriesQueue: Promise<unknown> = Promise.resolve();

let propertiesCache: Property[] | null = null;
let inquiriesCache: InquiryRecord[] | null = null;

function getStorage(): Storage {
  if (storageClient) return storageClient;

  if (process.env.GCP_SERVICE_ACCOUNT_JSON) {
    const creds = JSON.parse(process.env.GCP_SERVICE_ACCOUNT_JSON);
    storageClient = new Storage({
      projectId: creds.project_id,
      credentials: {
        client_email: creds.client_email,
        private_key: creds.private_key,
      },
    });
    return storageClient;
  }

  if (process.env.GCP_CLIENT_EMAIL && process.env.GCP_PRIVATE_KEY) {
    storageClient = new Storage({
      projectId: process.env.GCP_PROJECT_ID || "white-cider-507013-e3",
      credentials: {
        client_email: process.env.GCP_CLIENT_EMAIL,
        private_key: process.env.GCP_PRIVATE_KEY.replace(/\\n/g, "\n"),
      },
    });
    return storageClient;
  }

  if (fs.existsSync(LOCAL_KEY_FILE)) {
    const creds = JSON.parse(fs.readFileSync(LOCAL_KEY_FILE, "utf-8"));
    storageClient = new Storage({
      projectId: creds.project_id,
      credentials: {
        client_email: creds.client_email,
        private_key: creds.private_key,
      },
    });
    return storageClient;
  }

  throw new Error(
    "GCS kimlik bilgileri bulunamadı. Dokploy ortam değişkenlerinde GCP_SERVICE_ACCOUNT_JSON tanımlayınız."
  );
}

async function withRetry<T>(fn: () => Promise<T>, retries = 3, delayMs = 300): Promise<T> {
  let lastErr: unknown;
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      return await fn();
    } catch (err) {
      lastErr = err;
      if (attempt < retries) {
        await new Promise((r) => setTimeout(r, delayMs * attempt));
      }
    }
  }
  throw lastErr;
}

function enqueueProperties<T>(fn: () => Promise<T>): Promise<T> {
  const next = propertiesQueue.then(fn, fn);
  propertiesQueue = next.catch(() => {});
  return next;
}

function enqueueInquiries<T>(fn: () => Promise<T>): Promise<T> {
  const next = inquiriesQueue.then(fn, fn);
  inquiriesQueue = next.catch(() => {});
  return next;
}

async function readJsonArrayWithBackup<T>(
  primaryPath: string,
  backupPath: string,
  cacheFallback: T[] | null
): Promise<{ found: boolean; data: T[] }> {
  try {
    return await withRetry(async () => {
      const storage = getStorage();
      const bucket = storage.bucket(BUCKET_NAME);
      const primary = bucket.file(primaryPath);
      const [exists] = await primary.exists();

      if (exists) {
        try {
          const [buf] = await primary.download();
          const raw = buf.toString("utf-8").trim();
          if (raw) {
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed)) return { found: true, data: parsed as T[] };
          }
        } catch (parseErr) {
          console.error(`[GCS] Primary ${primaryPath} parse failed, trying backup...`, parseErr);
        }
      }

      const backup = bucket.file(backupPath);
      const [bExists] = await backup.exists();
      if (bExists) {
        const [bBuf] = await backup.download();
        const bParsed = JSON.parse(bBuf.toString("utf-8"));
        if (Array.isArray(bParsed)) return { found: true, data: bParsed as T[] };
      }

      return { found: false, data: [] };
    });
  } catch (err) {
    if (cacheFallback !== null) {
      console.error(`[GCS] Read error for ${primaryPath}, using cached snapshot.`, err);
      return { found: true, data: cacheFallback };
    }
    throw err;
  }
}

async function writeJsonArrayWithBackup<T>(
  primaryPath: string,
  backupPath: string,
  data: T[]
): Promise<void> {
  const serialized = JSON.stringify(data, null, 2);
  await withRetry(async () => {
    const storage = getStorage();
    const bucket = storage.bucket(BUCKET_NAME);
    const primary = bucket.file(primaryPath);
    const backup = bucket.file(backupPath);

    await primary.save(serialized, {
      resumable: false,
      contentType: "application/json; charset=utf-8",
      metadata: { cacheControl: "no-store, private" },
    });

    await backup.save(serialized, {
      resumable: false,
      contentType: "application/json; charset=utf-8",
      metadata: { cacheControl: "no-store, private" },
    });
  });
}

// ─── PROPERTIES CRUD ─────────────────────────────────────────────────────────
export async function readPropertiesFromGCS(): Promise<Property[]> {
  try {
    const result = await readJsonArrayWithBackup<Property>(
      PROPERTIES_PATH,
      PROPERTIES_BACKUP_PATH,
      propertiesCache
    );

    if (!result.found) {
      // First boot: seed initial portfolio into GCS so admin can manage everything immediately
      await writeJsonArrayWithBackup(PROPERTIES_PATH, PROPERTIES_BACKUP_PATH, PROPERTIES);
      propertiesCache = [...PROPERTIES];
      return propertiesCache;
    }

    propertiesCache = result.data;
    return result.data;
  } catch (err) {
    console.error("[GCS] Falling back to built-in seed properties:", err);
    return propertiesCache ?? [...PROPERTIES];
  }
}

export async function createPropertyInGCS(property: Property): Promise<Property> {
  return enqueueProperties(async () => {
    const list = await readPropertiesFromGCS();
    const updated = [property, ...list];
    await writeJsonArrayWithBackup(PROPERTIES_PATH, PROPERTIES_BACKUP_PATH, updated);
    propertiesCache = updated;
    return property;
  });
}

export async function updatePropertyInGCS(
  id: string,
  patch: Partial<Property>
): Promise<Property | null> {
  return enqueueProperties(async () => {
    const list = await readPropertiesFromGCS();
    const idx = list.findIndex((p) => p.id === id);
    if (idx === -1) return null;

    const updatedList = [...list];
    updatedList[idx] = { ...updatedList[idx], ...patch, id };
    await writeJsonArrayWithBackup(PROPERTIES_PATH, PROPERTIES_BACKUP_PATH, updatedList);
    propertiesCache = updatedList;
    return updatedList[idx];
  });
}

export async function deletePropertyInGCS(id: string): Promise<boolean> {
  return enqueueProperties(async () => {
    const list = await readPropertiesFromGCS();
    const filtered = list.filter((p) => p.id !== id);
    if (filtered.length === list.length) return false;
    await writeJsonArrayWithBackup(PROPERTIES_PATH, PROPERTIES_BACKUP_PATH, filtered);
    propertiesCache = filtered;
    return true;
  });
}

// ─── IMAGE UPLOAD TO GCS ─────────────────────────────────────────────────────
const ALLOWED_MIME: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/jpg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
};

export async function uploadImageToGCS(file: File): Promise<string> {
  const mime = file.type.toLowerCase();
  const ext = ALLOWED_MIME[mime] || path.extname(file.name).toLowerCase();
  if (![".jpg", ".jpeg", ".png", ".webp"].includes(ext)) {
    throw new Error("Sadece JPG, PNG veya WebP görseller yüklenebilir.");
  }
  if (file.size > 10 * 1024 * 1024) {
    throw new Error("Görsel boyutu en fazla 10 MB olabilir.");
  }

  const bytes = Buffer.from(await file.arrayBuffer());
  const safeBase = path
    .basename(file.name, path.extname(file.name))
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 40) || "ilan";

  const unique = `${Date.now()}-${crypto.randomBytes(3).toString("hex")}`;
  const destination = `kirsehir-emlak/uploads/${unique}-${safeBase}${ext === ".jpeg" ? ".jpg" : ext}`;

  await withRetry(async () => {
    const storage = getStorage();
    const bucket = storage.bucket(BUCKET_NAME);
    const gcsFile = bucket.file(destination);
    await gcsFile.save(bytes, {
      resumable: false,
      contentType: mime || "image/jpeg",
      metadata: {
        cacheControl: "public, max-age=31536000, immutable",
      },
    });
  });

  return `https://storage.googleapis.com/${BUCKET_NAME}/${destination}`;
}

// ─── INQUIRIES CRUD ──────────────────────────────────────────────────────────
export async function readInquiriesFromGCS(): Promise<InquiryRecord[]> {
  const result = await readJsonArrayWithBackup<InquiryRecord>(
    INQUIRIES_PATH,
    INQUIRIES_BACKUP_PATH,
    inquiriesCache
  );
  inquiriesCache = result.data;
  return result.data;
}

export async function appendInquiryInGCS(record: InquiryRecord): Promise<InquiryRecord> {
  return enqueueInquiries(async () => {
    const list = await readInquiriesFromGCS();
    const updated = [record, ...list];
    await writeJsonArrayWithBackup(INQUIRIES_PATH, INQUIRIES_BACKUP_PATH, updated);
    inquiriesCache = updated;
    return record;
  });
}

export async function updateInquiryInGCS(
  id: string,
  status: InquiryStatus
): Promise<InquiryRecord | null> {
  return enqueueInquiries(async () => {
    const list = await readInquiriesFromGCS();
    const idx = list.findIndex((r) => r.id === id);
    if (idx === -1) return null;
    const updated = [...list];
    updated[idx] = { ...updated[idx], status, updatedAt: new Date().toISOString() };
    await writeJsonArrayWithBackup(INQUIRIES_PATH, INQUIRIES_BACKUP_PATH, updated);
    inquiriesCache = updated;
    return updated[idx];
  });
}

export async function deleteInquiryInGCS(id: string): Promise<boolean> {
  return enqueueInquiries(async () => {
    const list = await readInquiriesFromGCS();
    const filtered = list.filter((r) => r.id !== id);
    if (filtered.length === list.length) return false;
    await writeJsonArrayWithBackup(INQUIRIES_PATH, INQUIRIES_BACKUP_PATH, filtered);
    inquiriesCache = filtered;
    return true;
  });
}

export function getGcsInfo() {
  return {
    bucket: BUCKET_NAME,
    propertiesPath: PROPERTIES_PATH,
    inquiriesPath: INQUIRIES_PATH,
  };
}
