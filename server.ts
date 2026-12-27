import { existsSync, statSync } from "fs";
import path from "path";
import crypto from "crypto";
import { z } from "zod";
import {
  appendInquiryInGCS,
  createPropertyInGCS,
  deleteInquiryInGCS,
  deletePropertyInGCS,
  getGcsInfo,
  readInquiriesFromGCS,
  readPropertiesFromGCS,
  updateInquiryInGCS,
  updatePropertyInGCS,
  uploadImageToGCS,
  type InquiryRecord,
  type InquiryStatus,
} from "./gcsStore";
import { ADVISORS, type Property } from "./src/data/properties";
import { ASSETS } from "./src/config/assets";

const PORT = Number(process.env.PORT || 3000);
const DIST_DIR = path.resolve(import.meta.dir, "dist");
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "KirsehirEmlak2026!";
const SESSION_SECRET =
  process.env.SESSION_SECRET ||
  crypto.createHash("sha256").update(`ke-admin-${ADMIN_PASSWORD}`).digest("hex");
const SESSION_COOKIE = "ke_admin_session";
const SESSION_TTL_MS = 1000 * 60 * 60 * 12; // 12 saat

const MIME_TYPES: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
};

const SECURITY_HEADERS: Record<string, string> = {
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "SAMEORIGIN",
  "Referrer-Policy": "strict-origin-when-cross-origin",
};

function jsonResponse(data: unknown, status = 200, extraHeaders: Record<string, string> = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...SECURITY_HEADERS,
      ...extraHeaders,
    },
  });
}

function slugifyTR(text: string): string {
  const map: Record<string, string> = {
    ç: "c", Ç: "c", ğ: "g", Ğ: "g", ı: "i", İ: "i",
    ö: "o", Ö: "o", ş: "s", Ş: "s", ü: "u", Ü: "u",
  };
  return (
    text
      .split("")
      .map((ch) => map[ch] ?? ch)
      .join("")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 72) || `ilan-${Date.now()}`
  );
}

function signSession(exp: number): string {
  const payload = String(exp);
  const sig = crypto.createHmac("sha256", SESSION_SECRET).update(payload).digest("hex");
  return `${payload}.${sig}`;
}

function verifySessionCookie(req: Request): boolean {
  const cookieHeader = req.headers.get("cookie") || "";
  const match = cookieHeader
    .split(";")
    .map((c) => c.trim())
    .find((p) => p.startsWith(`${SESSION_COOKIE}=`));
  if (!match) return false;

  const token = decodeURIComponent(match.slice(SESSION_COOKIE.length + 1));
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return false;

  const exp = Number(payload);
  if (!Number.isFinite(exp) || Date.now() > exp) return false;

  const expected = crypto.createHmac("sha256", SESSION_SECRET).update(payload).digest("hex");
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expected);
  if (sigBuf.length !== expBuf.length) return false;
  return crypto.timingSafeEqual(sigBuf, expBuf);
}

function safePasswordEqual(input: string, secret: string): boolean {
  const a = crypto.createHash("sha256").update(input).digest();
  const b = crypto.createHash("sha256").update(secret).digest();
  return crypto.timingSafeEqual(a, b);
}

function buildCookieHeader(value: string, maxAgeSeconds: number, req: Request): string {
  const isHttps =
    req.headers.get("x-forwarded-proto") === "https" || new URL(req.url).protocol === "https:";
  return [
    `${SESSION_COOKIE}=${encodeURIComponent(value)}`,
    "Path=/",
    "HttpOnly",
    "SameSite=Lax",
    `Max-Age=${maxAgeSeconds}`,
    isHttps ? "Secure" : "",
  ]
    .filter(Boolean)
    .join("; ");
}

const propertyInputSchema = z.object({
  title: z.string().trim().min(4, "İlan başlığı en az 4 karakter olmalıdır.").max(140),
  subtitle: z.string().trim().min(4, "Kısa açıklama en az 4 karakter olmalıdır.").max(220),
  type: z.enum(["Satılık", "Kiralık"]),
  category: z.enum(["Konut", "Villa", "Rezidans", "Ticari", "Arsa"]),
  price: z.coerce.number().positive("Fiyat 0'dan büyük olmalıdır."),
  district: z.string().trim().min(2).max(60).default("Merkez"),
  neighborhood: z.string().trim().min(2, "Mahalle bilgisi zorunludur.").max(100),
  city: z.string().trim().min(2).max(60).default("Kırşehir"),
  grossArea: z.coerce.number().positive("Brüt alan 0'dan büyük olmalıdır."),
  netArea: z.coerce.number().positive("Net alan 0'dan büyük olmalıdır."),
  rooms: z.string().trim().min(1, "Oda / plan bilgisi zorunludur.").max(40),
  bathrooms: z.coerce.number().min(0).max(20).default(2),
  floor: z.string().trim().min(1).max(60).default("Ara Kat"),
  buildingAge: z.string().trim().min(1).max(40).default("0 (Sıfır)"),
  heating: z.string().trim().min(1).max(80).default("Yerden Isıtma"),
  deedStatus: z.string().trim().min(1).max(80).default("Kat Mülkiyetli"),
  eligibleForLoan: z.boolean().default(true),
  featured: z.boolean().default(true),
  badge: z.string().trim().max(40).optional().default(""),
  roiEstimate: z.string().trim().max(50).optional().default(""),
  coverImage: z.string().trim().url().optional(),
  gallery: z.array(z.string().trim().url()).optional().default([]),
  description: z.string().trim().min(10, "Detaylı açıklama en az 10 karakter olmalıdır.").max(3000),
  highlights: z.array(z.string().trim().min(1)).optional().default([]),
  advisorName: z.string().trim().optional().default(ADVISORS[0].name),
});

const inquiryInputSchema = z.object({
  type: z.enum(["randevu", "degerleme", "iletisim"]),
  name: z.string().trim().min(2, "Ad Soyad zorunludur.").max(100),
  phone: z.string().trim().min(10, "Geçerli bir telefon numarası giriniz.").max(25),
  email: z.string().trim().max(120).optional().default(""),
  subject: z.string().trim().max(120).optional().default(""),
  propertyCode: z.string().trim().max(30).optional().default(""),
  propertyTitle: z.string().trim().max(160).optional().default(""),
  visitType: z.string().trim().max(40).optional().default(""),
  preferredDate: z.string().trim().max(30).optional().default(""),
  details: z.string().trim().max(1500).optional().default(""),
});

function resolveAdvisor(name?: string) {
  const found = ADVISORS.find((a) => a.name === name) || ADVISORS[0];
  return {
    name: found.name,
    role: found.role,
    phone: found.phone,
    experience: `${found.experience} Tecrübe`,
    licenseNo: found.licenseNo,
    avatar: found.avatar,
  };
}

Bun.serve({
  hostname: "0.0.0.0",
  port: PORT,
  async fetch(req) {
    const url = new URL(req.url);
    const pathname = decodeURIComponent(url.pathname);

    if (pathname === "/api/health") {
      return jsonResponse({
        status: "ok",
        service: "kirsehir-emlak",
        runtime: `bun-${Bun.version}`,
        gcs: getGcsInfo(),
        timestamp: new Date().toISOString(),
      });
    }

    // ─── PUBLIC API ──────────────────────────────────────────────────────────
    if (pathname === "/api/properties" && req.method === "GET") {
      try {
        const properties = await readPropertiesFromGCS();
        return jsonResponse({ ok: true, properties });
      } catch (err: any) {
        console.error("GET /api/properties error:", err?.message || err);
        return jsonResponse({ ok: false, message: "Portföy yüklenemedi." }, 500);
      }
    }

    if (pathname === "/api/inquiries" && req.method === "POST") {
      try {
        const body = await req.json();
        const parsed = inquiryInputSchema.safeParse(body);
        if (!parsed.success) {
          return jsonResponse(
            { ok: false, message: parsed.error.issues[0]?.message || "Form verisi geçersiz." },
            400
          );
        }

        const now = new Date().toISOString();
        const record: InquiryRecord = {
          id: `TLP-${Math.floor(100000 + Math.random() * 900000)}`,
          type: parsed.data.type,
          status: "yeni",
          name: parsed.data.name,
          phone: parsed.data.phone,
          email: parsed.data.email || undefined,
          subject: parsed.data.subject || undefined,
          propertyCode: parsed.data.propertyCode || undefined,
          propertyTitle: parsed.data.propertyTitle || undefined,
          visitType: parsed.data.visitType || undefined,
          preferredDate: parsed.data.preferredDate || undefined,
          details: parsed.data.details || "",
          createdAt: now,
          updatedAt: now,
        };

        await appendInquiryInGCS(record);
        return jsonResponse({ ok: true, inquiry: record }, 201);
      } catch (err: any) {
        console.error("POST /api/inquiries error:", err?.message || err);
        return jsonResponse({ ok: false, message: "Talep kaydedilemedi." }, 500);
      }
    }

    // ─── ADMIN AUTH ──────────────────────────────────────────────────────────
    if (pathname === "/api/admin/login" && req.method === "POST") {
      try {
        const body = await req.json();
        const password = typeof body?.password === "string" ? body.password : "";
        if (!password || !safePasswordEqual(password, ADMIN_PASSWORD)) {
          return jsonResponse({ ok: false, message: "Yönetici şifresi hatalı." }, 401);
        }
        const token = signSession(Date.now() + SESSION_TTL_MS);
        return jsonResponse(
          { ok: true },
          200,
          { "Set-Cookie": buildCookieHeader(token, Math.floor(SESSION_TTL_MS / 1000), req) }
        );
      } catch {
        return jsonResponse({ ok: false, message: "Geçersiz giriş isteği." }, 400);
      }
    }

    if (pathname === "/api/admin/logout" && req.method === "POST") {
      return jsonResponse({ ok: true }, 200, { "Set-Cookie": buildCookieHeader("", 0, req) });
    }

    if (pathname === "/api/admin/me" && req.method === "GET") {
      return jsonResponse({ authenticated: verifySessionCookie(req), gcs: getGcsInfo() });
    }

    // ─── ADMIN IMAGE UPLOAD (DIRECT TO GCS) ──────────────────────────────────
    if (pathname === "/api/admin/upload" && req.method === "POST") {
      if (!verifySessionCookie(req)) {
        return jsonResponse({ ok: false, message: "Yetkisiz erişim." }, 401);
      }
      try {
        const formData = await req.formData();
        const files = formData.getAll("files").filter((f): f is File => f instanceof File);
        const single = formData.get("file");
        if (single instanceof File) files.push(single);

        if (files.length === 0) {
          return jsonResponse({ ok: false, message: "Yüklenecek görsel seçilmedi." }, 400);
        }

        const urls: string[] = [];
        for (const file of files.slice(0, 10)) {
          const url = await uploadImageToGCS(file);
          urls.push(url);
        }
        return jsonResponse({ ok: true, urls }, 201);
      } catch (err: any) {
        console.error("POST /api/admin/upload error:", err?.message || err);
        return jsonResponse(
          { ok: false, message: err?.message || "Görsel yüklenirken hata oluştu." },
          400
        );
      }
    }

    // ─── ADMIN PROPERTIES CRUD ───────────────────────────────────────────────
    if (pathname === "/api/admin/properties" && req.method === "POST") {
      if (!verifySessionCookie(req)) {
        return jsonResponse({ ok: false, message: "Yetkisiz erişim." }, 401);
      }
      try {
        const body = await req.json();
        const parsed = propertyInputSchema.safeParse(body);
        if (!parsed.success) {
          return jsonResponse(
            { ok: false, message: parsed.error.issues[0]?.message || "İlan bilgilerini kontrol ediniz." },
            400
          );
        }

        const d = parsed.data;
        const id = `ke-${Date.now().toString(36)}`;
        const code = `KE-${Math.floor(40320 + Math.random() * 59000)}`;
        const baseSlug = slugifyTR(d.title);
        const slug = `${baseSlug}-${Math.floor(100 + Math.random() * 900)}`;

        const gallery = d.gallery.length > 0 ? d.gallery : d.coverImage ? [d.coverImage] : [ASSETS.residence];
        const coverImage = d.coverImage || gallery[0] || ASSETS.residence;

        const newProperty: Property = {
          id,
          slug,
          code,
          title: d.title,
          subtitle: d.subtitle,
          type: d.type,
          category: d.category,
          price: Math.round(d.price),
          pricePerSqm: Math.round(d.price / Math.max(1, d.grossArea)),
          district: d.district,
          neighborhood: d.neighborhood,
          city: d.city,
          grossArea: Math.round(d.grossArea),
          netArea: Math.round(d.netArea),
          rooms: d.rooms,
          bathrooms: d.bathrooms,
          floor: d.floor,
          buildingAge: d.buildingAge,
          heating: d.heating,
          deedStatus: d.deedStatus,
          eligibleForLoan: d.eligibleForLoan,
          featured: d.featured,
          badge: d.badge || undefined,
          roiEstimate: d.roiEstimate || undefined,
          coverImage,
          gallery: gallery.includes(coverImage) ? gallery : [coverImage, ...gallery],
          description: d.description,
          highlights:
            d.highlights.length > 0
              ? d.highlights
              : ["EİDS Onaylı Yetkili Portföy", "Tapu & Kredi Süreci Desteği"],
          neighborhoodScores: { transport: 92, education: 91, investment: 94, lifestyle: 93 },
          advisor: resolveAdvisor(d.advisorName),
        };

        await createPropertyInGCS(newProperty);
        return jsonResponse({ ok: true, property: newProperty }, 201);
      } catch (err: any) {
        console.error("POST /api/admin/properties error:", err?.message || err);
        return jsonResponse({ ok: false, message: "İlan kaydedilirken hata oluştu." }, 500);
      }
    }

    if (
      pathname.startsWith("/api/admin/properties/") &&
      (req.method === "PATCH" || req.method === "DELETE")
    ) {
      if (!verifySessionCookie(req)) {
        return jsonResponse({ ok: false, message: "Yetkisiz erişim." }, 401);
      }
      const id = decodeURIComponent(pathname.slice("/api/admin/properties/".length));
      if (!id) return jsonResponse({ ok: false, message: "Geçersiz ilan ID." }, 400);

      if (req.method === "PATCH") {
        try {
          const body = await req.json();
          // Allow lightweight toggles (like featured) or full edit payloads
          const patch: Partial<Property> = {};
          if (typeof body.featured === "boolean") patch.featured = body.featured;
          if (typeof body.eligibleForLoan === "boolean") patch.eligibleForLoan = body.eligibleForLoan;
          if (typeof body.title === "string" && body.title.trim()) patch.title = body.title.trim();
          if (typeof body.subtitle === "string" && body.subtitle.trim()) patch.subtitle = body.subtitle.trim();
          if (body.type === "Satılık" || body.type === "Kiralık") patch.type = body.type;
          if (["Konut", "Villa", "Rezidans", "Ticari", "Arsa"].includes(body.category)) {
            patch.category = body.category;
          }
          if (body.price !== undefined && Number(body.price) > 0) patch.price = Math.round(Number(body.price));
          if (body.grossArea !== undefined && Number(body.grossArea) > 0) {
            patch.grossArea = Math.round(Number(body.grossArea));
          }
          if (body.netArea !== undefined && Number(body.netArea) > 0) {
            patch.netArea = Math.round(Number(body.netArea));
          }
          if (patch.price && patch.grossArea) {
            patch.pricePerSqm = Math.round(patch.price / Math.max(1, patch.grossArea));
          }
          if (typeof body.neighborhood === "string" && body.neighborhood.trim()) {
            patch.neighborhood = body.neighborhood.trim();
          }
          if (typeof body.rooms === "string" && body.rooms.trim()) patch.rooms = body.rooms.trim();
          if (body.bathrooms !== undefined) patch.bathrooms = Number(body.bathrooms) || 0;
          if (typeof body.floor === "string") patch.floor = body.floor.trim();
          if (typeof body.buildingAge === "string") patch.buildingAge = body.buildingAge.trim();
          if (typeof body.heating === "string") patch.heating = body.heating.trim();
          if (typeof body.deedStatus === "string") patch.deedStatus = body.deedStatus.trim();
          if (typeof body.badge === "string") patch.badge = body.badge.trim() || undefined;
          if (typeof body.roiEstimate === "string") patch.roiEstimate = body.roiEstimate.trim() || undefined;
          if (typeof body.description === "string") patch.description = body.description.trim();
          if (Array.isArray(body.highlights)) {
            patch.highlights = body.highlights.map((h: unknown) => String(h).trim()).filter(Boolean);
          }
          if (Array.isArray(body.gallery) && body.gallery.length > 0) {
            patch.gallery = body.gallery.map((u: unknown) => String(u).trim()).filter(Boolean);
          }
          if (typeof body.coverImage === "string" && body.coverImage.trim()) {
            patch.coverImage = body.coverImage.trim();
          }
          if (typeof body.advisorName === "string" && body.advisorName.trim()) {
            patch.advisor = resolveAdvisor(body.advisorName.trim());
          }

          const updated = await updatePropertyInGCS(id, patch);
          if (!updated) return jsonResponse({ ok: false, message: "İlan bulunamadı." }, 404);
          return jsonResponse({ ok: true, property: updated });
        } catch (err: any) {
          console.error("PATCH /api/admin/properties error:", err?.message || err);
          return jsonResponse({ ok: false, message: "İlan güncellenemedi." }, 500);
        }
      }

      if (req.method === "DELETE") {
        try {
          const ok = await deletePropertyInGCS(id);
          if (!ok) return jsonResponse({ ok: false, message: "İlan bulunamadı." }, 404);
          return jsonResponse({ ok: true });
        } catch (err: any) {
          console.error("DELETE /api/admin/properties error:", err?.message || err);
          return jsonResponse({ ok: false, message: "İlan silinemedi." }, 500);
        }
      }
    }

    // ─── ADMIN INQUIRIES CRUD ────────────────────────────────────────────────
    if (pathname === "/api/admin/inquiries" && req.method === "GET") {
      if (!verifySessionCookie(req)) {
        return jsonResponse({ ok: false, message: "Yetkisiz erişim." }, 401);
      }
      try {
        const inquiries = await readInquiriesFromGCS();
        return jsonResponse({ ok: true, inquiries });
      } catch (err: any) {
        console.error("GET /api/admin/inquiries error:", err?.message || err);
        return jsonResponse({ ok: false, message: "Talepler yüklenemedi." }, 500);
      }
    }

    if (
      pathname.startsWith("/api/admin/inquiries/") &&
      (req.method === "PATCH" || req.method === "DELETE")
    ) {
      if (!verifySessionCookie(req)) {
        return jsonResponse({ ok: false, message: "Yetkisiz erişim." }, 401);
      }
      const id = decodeURIComponent(pathname.slice("/api/admin/inquiries/".length));
      if (!id) return jsonResponse({ ok: false, message: "Geçersiz talep ID." }, 400);

      if (req.method === "PATCH") {
        const body = await req.json().catch(() => ({}));
        if (!["yeni", "arandi", "tamamlandi"].includes(body?.status)) {
          return jsonResponse({ ok: false, message: "Geçersiz durum." }, 400);
        }
        const updated = await updateInquiryInGCS(id, body.status as InquiryStatus);
        if (!updated) return jsonResponse({ ok: false, message: "Talep bulunamadı." }, 404);
        return jsonResponse({ ok: true, inquiry: updated });
      }

      if (req.method === "DELETE") {
        const removed = await deleteInquiryInGCS(id);
        if (!removed) return jsonResponse({ ok: false, message: "Talep bulunamadı." }, 404);
        return jsonResponse({ ok: true });
      }
    }

    // ─── STATIC FRONTEND & SPA CLEAN URL FALLBACK ────────────────────────────
    const safeRel = path.normalize(pathname).replace(/^(\.\.[/\\])+/, "");
    const targetPath = path.join(DIST_DIR, safeRel === "/" ? "index.html" : safeRel);

    if (targetPath.startsWith(DIST_DIR) && existsSync(targetPath) && statSync(targetPath).isFile()) {
      const ext = path.extname(targetPath).toLowerCase();
      const isHashedAsset = pathname.startsWith("/assets/");
      return new Response(Bun.file(targetPath), {
        headers: {
          ...SECURITY_HEADERS,
          "Content-Type": MIME_TYPES[ext] || "application/octet-stream",
          "Cache-Control": isHashedAsset
            ? "public, max-age=31536000, immutable"
            : ext === ".html"
            ? "no-cache"
            : "public, max-age=86400",
        },
      });
    }

    const indexPath = path.join(DIST_DIR, "index.html");
    return new Response(Bun.file(indexPath), {
      headers: {
        ...SECURITY_HEADERS,
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "no-cache",
      },
    });
  },
});

console.log(`Kırşehir Emlak full-stack server running on http://0.0.0.0:${PORT}`);
