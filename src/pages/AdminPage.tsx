import { useCallback, useEffect, useMemo, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Cloud,
  Edit3,
  Eye,
  ImagePlus,
  Inbox,
  Loader2,
  Lock,
  LogOut,
  MapPin,
  Phone,
  Plus,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Trash2,
  UploadCloud,
  X,
} from "lucide-react";
import { ASSETS } from "../config/assets";
import {
  ADVISORS,
  formatTRY,
  KIRSEHIR_DISTRICTS,
  type ListingType,
  type Property,
  type PropertyCategory,
} from "../data/properties";
import { useAppContext } from "../context/FavoritesContext";

type InquiryStatus = "yeni" | "arandi" | "tamamlandi";
interface InquiryRecord {
  id: string;
  type: "randevu" | "degerleme" | "iletisim";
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
}

interface PropertyFormState {
  title: string;
  subtitle: string;
  type: ListingType;
  category: PropertyCategory;
  price: string;
  neighborhood: string;
  district: string;
  grossArea: string;
  netArea: string;
  rooms: string;
  bathrooms: string;
  floor: string;
  buildingAge: string;
  heating: string;
  deedStatus: string;
  eligibleForLoan: boolean;
  featured: boolean;
  badge: string;
  roiEstimate: string;
  advisorName: string;
  description: string;
  highlightsText: string;
  coverImage: string;
  gallery: string[];
}

const PRESET_GALLERY = [
  { label: "Rezidans Salon", url: ASSETS.penthouse },
  { label: "Müstakil Villa", url: ASSETS.villa },
  { label: "Modern Site", url: ASSETS.residence },
  { label: "Teras Dubleks", url: ASSETS.interiorTerrace },
  { label: "Ticari Plaza", url: ASSETS.commercial },
  { label: "İmarlı Arsa", url: ASSETS.land },
  { label: "Lüks Yatak Odası", url: ASSETS.interiorBedroom },
  { label: "Havuzlu Bahçe", url: ASSETS.luxuryGarden },
];

const EMPTY_FORM: PropertyFormState = {
  title: "",
  subtitle: "",
  type: "Satılık",
  category: "Konut",
  price: "4850000",
  neighborhood: "Kervansaray Mahallesi",
  district: "Merkez",
  grossArea: "175",
  netArea: "152",
  rooms: "3+1",
  bathrooms: "2",
  floor: "4. Kat (Ara Kat)",
  buildingAge: "0 (Sıfır)",
  heating: "Yerden Isıtma (Pay Ölçerli)",
  deedStatus: "Kat Mülkiyetli (İskanlı)",
  eligibleForLoan: true,
  featured: true,
  badge: "Yeni Portföy",
  roiEstimate: "%32 Yıllık Değer Artışı",
  advisorName: ADVISORS[0].name,
  description: "",
  highlightsText:
    "Güney-Doğu Çift Cephe & Geniş Balkon\nKapalı Otopark & 7/24 Güvenlik\nAnkastre Mutfak & Yerden Isıtma\nKrediye ve Takasa Uygun",
  coverImage: ASSETS.penthouse,
  gallery: [ASSETS.penthouse, ASSETS.interiorTerrace],
};

function propertyToForm(p: Property): PropertyFormState {
  return {
    title: p.title,
    subtitle: p.subtitle,
    type: p.type,
    category: p.category,
    price: String(p.price),
    neighborhood: p.neighborhood,
    district: p.district || "Merkez",
    grossArea: String(p.grossArea),
    netArea: String(p.netArea),
    rooms: p.rooms,
    bathrooms: String(p.bathrooms),
    floor: p.floor,
    buildingAge: p.buildingAge,
    heating: p.heating,
    deedStatus: p.deedStatus,
    eligibleForLoan: p.eligibleForLoan,
    featured: p.featured,
    badge: p.badge || "",
    roiEstimate: p.roiEstimate || "",
    advisorName: p.advisor?.name || ADVISORS[0].name,
    description: p.description,
    highlightsText: (p.highlights || []).join("\n"),
    coverImage: p.coverImage,
    gallery: p.gallery?.length ? p.gallery : [p.coverImage],
  };
}

export function AdminPage() {
  const { properties, refreshProperties } = useAppContext();

  const [authChecked, setAuthChecked] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loginBusy, setLoginBusy] = useState(false);

  const [tab, setTab] = useState<"properties" | "inquiries">("properties");
  const [inquiries, setInquiries] = useState<InquiryRecord[]>([]);
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState<"" | ListingType>("");
  const [filterCategory, setFilterCategory] = useState<"" | PropertyCategory>("");

  const [editorOpen, setEditorOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<PropertyFormState>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [toast, setToast] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const showToast = (type: "success" | "error", text: string) => {
    setToast({ type, text });
    window.setTimeout(() => setToast(null), 4000);
  };

  const fetchInquiries = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/inquiries", { cache: "no-store" });
      if (!res.ok) return;
      const data = await res.json();
      if (data?.ok && Array.isArray(data.inquiries)) {
        setInquiries(data.inquiries);
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    let mounted = true;
    fetch("/api/admin/me", { cache: "no-store" })
      .then((r) => r.json())
      .then((data) => {
        if (!mounted) return;
        const ok = Boolean(data?.authenticated);
        setAuthenticated(ok);
        setAuthChecked(true);
        if (ok) {
          void refreshProperties();
          void fetchInquiries();
        }
      })
      .catch(() => {
        if (mounted) setAuthChecked(true);
      });
    return () => {
      mounted = false;
    };
  }, [refreshProperties, fetchInquiries]);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setLoginBusy(true);
    setLoginError("");
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!res.ok || !data?.ok) {
        setLoginError(data?.message || "Giriş başarısız.");
        return;
      }
      setAuthenticated(true);
      setPassword("");
      await Promise.all([refreshProperties(), fetchInquiries()]);
    } catch {
      setLoginError("Sunucuya bağlanılamadı.");
    } finally {
      setLoginBusy(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" }).catch(() => {});
    setAuthenticated(false);
    setEditorOpen(false);
  };

  const openCreateEditor = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setEditorOpen(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openEditEditor = (p: Property) => {
    setEditingId(p.id);
    setForm(propertyToForm(p));
    setEditorOpen(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleFileUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    try {
      const fd = new FormData();
      Array.from(files).forEach((f) => fd.append("files", f));
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok || !data?.ok) {
        showToast("error", data?.message || "Fotoğraf yüklenemedi.");
        return;
      }
      const urls = data.urls as string[];
      setForm((prev) => {
        const merged = [...urls, ...prev.gallery.filter((u) => !urls.includes(u))];
        return {
          ...prev,
          coverImage: urls[0] || prev.coverImage,
          gallery: merged,
        };
      });
      showToast("success", `${urls.length} fotoğraf Google Cloud Storage'a yüklendi.`);
    } catch {
      showToast("error", "Fotoğraf yükleme sırasında bağlantı hatası oluştu.");
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleSaveProperty = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        title: form.title,
        subtitle: form.subtitle,
        type: form.type,
        category: form.category,
        price: Number(form.price),
        neighborhood: form.neighborhood,
        district: form.district,
        city: "Kırşehir",
        grossArea: Number(form.grossArea),
        netArea: Number(form.netArea),
        rooms: form.rooms,
        bathrooms: Number(form.bathrooms) || 0,
        floor: form.floor,
        buildingAge: form.buildingAge,
        heating: form.heating,
        deedStatus: form.deedStatus,
        eligibleForLoan: form.eligibleForLoan,
        featured: form.featured,
        badge: form.badge,
        roiEstimate: form.roiEstimate,
        advisorName: form.advisorName,
        description: form.description,
        highlights: form.highlightsText
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean),
        coverImage: form.coverImage || form.gallery[0] || ASSETS.residence,
        gallery: form.gallery.length ? form.gallery : [form.coverImage || ASSETS.residence],
      };

      const endpoint = editingId ? `/api/admin/properties/${editingId}` : "/api/admin/properties";
      const method = editingId ? "PATCH" : "POST";

      const res = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok || !data?.ok) {
        showToast("error", data?.message || "İlan kaydedilemedi.");
        return;
      }

      await refreshProperties();
      setEditorOpen(false);
      setEditingId(null);
      showToast(
        "success",
        editingId ? "İlan başarıyla güncellendi ve canlıya alındı." : "Yeni ilan GCS buluta kaydedildi ve yayına alındı!"
      );
    } catch {
      showToast("error", "Kaydetme sırasında hata oluştu.");
    } finally {
      setSaving(false);
    }
  };

  const handleToggleFeatured = async (p: Property) => {
    try {
      const res = await fetch(`/api/admin/properties/${p.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ featured: !p.featured }),
      });
      if (res.ok) {
        await refreshProperties();
        showToast("success", !p.featured ? "İlan ana sayfa vitrinine eklendi." : "İlan vitrinden çıkarıldı.");
      }
    } catch {
      showToast("error", "Vitrin durumu güncellenemedi.");
    }
  };

  const handleDeleteProperty = async (p: Property) => {
    if (!window.confirm(`"${p.title}" (${p.code}) ilanını kalıcı olarak silmek istediğinize emin misiniz?`)) {
      return;
    }
    try {
      const res = await fetch(`/api/admin/properties/${p.id}`, { method: "DELETE" });
      if (res.ok) {
        await refreshProperties();
        showToast("success", "İlan portföyden silindi.");
      }
    } catch {
      showToast("error", "İlan silinemedi.");
    }
  };

  const handleInquiryStatus = async (id: string, status: InquiryStatus) => {
    try {
      const res = await fetch(`/api/admin/inquiries/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (res.ok) {
        await fetchInquiries();
        showToast("success", "Talep durumu güncellendi.");
      }
    } catch {
      showToast("error", "Durum güncellenemedi.");
    }
  };

  const handleDeleteInquiry = async (id: string) => {
    if (!window.confirm("Bu müşteri talebini silmek istiyor musunuz?")) return;
    try {
      const res = await fetch(`/api/admin/inquiries/${id}`, { method: "DELETE" });
      if (res.ok) {
        await fetchInquiries();
        showToast("success", "Talep silindi.");
      }
    } catch {
      showToast("error", "Talep silinemedi.");
    }
  };

  const filteredProperties = useMemo(() => {
    const q = search.trim().toLocaleLowerCase("tr-TR");
    return properties.filter((p) => {
      if (filterType && p.type !== filterType) return false;
      if (filterCategory && p.category !== filterCategory) return false;
      if (q) {
        const hay = `${p.title} ${p.code} ${p.neighborhood} ${p.rooms}`.toLocaleLowerCase("tr-TR");
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [properties, search, filterType, filterCategory]);

  const kpis = useMemo(() => {
    const totalSaleValue = properties
      .filter((p) => p.type === "Satılık")
      .reduce((acc, p) => acc + p.price, 0);
    const featuredCount = properties.filter((p) => p.featured).length;
    const newInquiriesCount = inquiries.filter((i) => i.status === "yeni").length;
    return {
      totalCount: properties.length,
      totalSaleValue,
      featuredCount,
      newInquiriesCount,
    };
  }, [properties, inquiries]);

  if (!authChecked) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#040D1E] text-white">
        <Loader2 className="h-8 w-8 animate-spin text-[#FF9202]" />
      </div>
    );
  }

  // ─── LOGIN VIEW ─────────────────────────────────────────────────────────────
  if (!authenticated) {
    return (
      <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#040D1E] px-4 py-12 text-white">
        <img
          src={ASSETS.hero}
          alt="Kırşehir Emlak Yönetim"
          className="absolute inset-0 h-full w-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#040D1E] via-[#002F6D]/60 to-[#040D1E]" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative w-full max-w-md overflow-hidden rounded-3xl border border-white/15 bg-white/[0.06] p-8 shadow-2xl backdrop-blur-2xl sm:p-10"
        >
          <div className="flex justify-center">
            <img src={ASSETS.logoLight} alt="Kırşehir Emlak" className="h-12 w-auto object-contain" />
          </div>

          <div className="mt-6 text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FF9202]/35 bg-[#FF9202]/15 px-3 py-1 text-xs font-bold text-[#FFA933]">
              <Lock className="h-3.5 w-3.5" />
              Portföy &amp; İlan Yönetim Paneli
            </span>
            <h1 className="font-display mt-3 text-2xl font-extrabold text-white">Yönetici Girişi</h1>
            <p className="mt-1.5 text-sm text-slate-300">
              İlan eklemek, düzenlemek ve müşteri taleplerini yönetmek için giriş yapın.
            </p>
          </div>

          <form onSubmit={handleLogin} className="mt-7 space-y-4">
            <div>
              <label htmlFor="admin-pass" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-300">
                Yönetici Şifresi
              </label>
              <input
                id="admin-pass"
                type="password"
                required
                autoFocus
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Şifrenizi girin..."
                className="h-12 w-full rounded-xl border border-white/15 bg-white/10 px-4 text-sm text-white placeholder:text-slate-400 outline-none focus:border-[#FF9202] focus:bg-white/15"
              />
            </div>

            {loginError && (
              <p className="rounded-xl border border-red-400/30 bg-red-500/15 px-3.5 py-2.5 text-xs font-semibold text-red-200">
                {loginError}
              </p>
            )}

            <button
              type="submit"
              disabled={loginBusy}
              className="flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#FF9202] text-sm font-bold text-white shadow-[0_10px_28px_rgba(255,146,2,0.35)] transition-colors hover:bg-[#E57F00] disabled:opacity-60"
            >
              {loginBusy ? <Loader2 className="h-4 w-4 animate-spin" /> : <ShieldCheck className="h-4.5 w-4.5" />}
              <span>{loginBusy ? "Giriş Yapılıyor..." : "Panele Giriş Yap"}</span>
            </button>
          </form>

          <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.04] p-3.5 text-center text-xs text-slate-300">
            <p>
              Demo Giriş Şifresi:{" "}
              <button
                type="button"
                onClick={() => setPassword("KirsehirEmlak2026!")}
                className="cursor-pointer font-mono font-bold text-[#FFA933] underline decoration-dotted hover:text-white"
              >
                KirsehirEmlak2026!
              </button>
            </p>
          </div>

          <div className="mt-6 text-center">
            <Link to="/" className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-white">
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Web Sitesine Dön</span>
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  // ─── AUTHENTICATED ADMIN COCKPIT ────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-[#F1F5F9] text-[#0B162C]">
      {/* TOP BAR */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#040D1E] text-white shadow-lg">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <Link to="/" className="flex items-center">
              <img src={ASSETS.logoLight} alt="Kırşehir Emlak" className="h-9 w-auto object-contain" />
            </Link>
            <span className="hidden h-6 w-px bg-white/15 sm:block" />
            <div className="hidden items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300 md:inline-flex">
              <Cloud className="h-3.5 w-3.5" />
              <span>GCS Bulut Veritabanı Aktif</span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              to="/"
              target="_blank"
              className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 text-xs font-bold text-slate-200 transition-colors hover:bg-white/15 hover:text-white"
            >
              <Eye className="h-4 w-4 text-[#FFA933]" />
              <span className="hidden sm:inline">Siteyi Gör</span>
            </Link>

            <button
              type="button"
              onClick={openCreateEditor}
              className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl bg-[#FF9202] px-4 text-xs font-bold text-white shadow-md transition-colors hover:bg-[#E57F00]"
            >
              <Plus className="h-4 w-4" />
              <span>Yeni İlan Ekle</span>
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 text-xs font-semibold text-slate-300 transition-colors hover:border-red-400/40 hover:bg-red-500/15 hover:text-red-200"
              title="Çıkış Yap"
            >
              <LogOut className="h-4 w-4" />
              <span className="hidden md:inline">Çıkış</span>
            </button>
          </div>
        </div>
      </header>

      {/* TOAST */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50">
          <div
            className={`flex items-center gap-2.5 rounded-2xl px-5 py-3.5 text-sm font-bold text-white shadow-2xl ${
              toast.type === "success" ? "bg-emerald-600" : "bg-red-600"
            }`}
          >
            <CheckCircle2 className="h-4.5 w-4.5" />
            <span>{toast.text}</span>
          </div>
        </div>
      )}

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* KPI STRIP */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Aktif İlanlar</p>
            <p className="font-display mt-1.5 text-3xl font-extrabold text-[#002F6D] tabular-nums">
              {kpis.totalCount}
            </p>
            <p className="mt-1 text-xs text-slate-500">GCS üzerinde anlık yayında</p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Satılık Portföy Hacmi</p>
            <p className="font-display mt-1.5 text-2xl font-extrabold text-[#0B162C] tabular-nums sm:text-3xl">
              {formatTRY(kpis.totalSaleValue)}
            </p>
            <p className="mt-1 text-xs text-emerald-600 font-semibold">Canlı toplam değer</p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Ana Sayfa Vitrini</p>
            <p className="font-display mt-1.5 text-3xl font-extrabold text-[#FF9202] tabular-nums">
              {kpis.featuredCount}
            </p>
            <p className="mt-1 text-xs text-slate-500">Öne çıkan portföy sayısı</p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Yeni Talepler</p>
            <p className="font-display mt-1.5 text-3xl font-extrabold text-emerald-600 tabular-nums">
              {kpis.newInquiriesCount}
            </p>
            <p className="mt-1 text-xs text-slate-500">Toplam {inquiries.length} müşteri kaydı</p>
          </div>
        </div>

        {/* PROPERTY EDITOR PANEL */}
        {editorOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl"
          >
            <div className="flex items-center justify-between border-b border-slate-100 bg-[#002F6D] px-6 py-5 text-white sm:px-8">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#FFA933]">
                  <Sparkles className="h-3.5 w-3.5" />
                  {editingId ? "İlan Düzenleme" : "Yeni Gayrimenkul İlanı"}
                </span>
                <h2 className="font-display mt-1 text-xl font-extrabold">
                  {editingId ? form.title : "Portföye Yeni İlan Ekle"}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setEditorOpen(false)}
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl bg-white/10 text-white hover:bg-white/20"
                aria-label="Editörü kapat"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProperty} className="space-y-8 p-6 sm:p-8">
              {/* IMAGE UPLOADER */}
              <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="font-display text-base font-extrabold text-[#0B162C]">
                      İlan Fotoğrafları (Google Cloud Storage CDN)
                    </h3>
                    <p className="text-xs text-slate-500">
                      Bilgisayarınızdan birden fazla fotoğraf yükleyebilir veya aşağıdaki hazır mimari görsellerden
                      ekleyebilirsiniz.
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      multiple
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                    <button
                      type="button"
                      disabled={uploading}
                      onClick={() => fileInputRef.current?.click()}
                      className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-xl bg-[#002F6D] px-4 text-xs font-bold text-white transition-colors hover:bg-[#00204C] disabled:opacity-60"
                    >
                      {uploading ? (
                        <Loader2 className="h-4 w-4 animate-spin text-[#FFA933]" />
                      ) : (
                        <UploadCloud className="h-4 w-4 text-[#FFA933]" />
                      )}
                      <span>{uploading ? "GCS'e Yükleniyor..." : "Fotoğraf Yükle (Çoklu)"}</span>
                    </button>
                  </div>
                </div>

                {/* Current Gallery */}
                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4 md:grid-cols-5">
                  {form.gallery.map((imgUrl) => {
                    const isCover = form.coverImage === imgUrl;
                    return (
                      <div
                        key={imgUrl}
                        className={`group relative overflow-hidden rounded-xl border-2 bg-white ${
                          isCover ? "border-[#FF9202] ring-2 ring-[#FF9202]/25" : "border-slate-200"
                        }`}
                      >
                        <img src={imgUrl} alt="İlan önizleme" className="aspect-[4/3] w-full object-cover" />
                        {isCover && (
                          <span className="absolute left-2 top-2 rounded-md bg-[#FF9202] px-2 py-0.5 text-[10px] font-bold text-white shadow">
                            Kapak
                          </span>
                        )}
                        <div className="flex items-center justify-between gap-1 bg-slate-900/90 px-2 py-1.5 text-[10px] font-bold text-white">
                          {!isCover ? (
                            <button
                              type="button"
                              onClick={() => setForm((prev) => ({ ...prev, coverImage: imgUrl }))}
                              className="cursor-pointer text-[#FFA933] hover:underline"
                            >
                              Kapak Yap
                            </button>
                          ) : (
                            <span className="text-emerald-300">Aktif Kapak</span>
                          )}
                          <button
                            type="button"
                            onClick={() =>
                              setForm((prev) => {
                                const nextGallery = prev.gallery.filter((u) => u !== imgUrl);
                                return {
                                  ...prev,
                                  gallery: nextGallery,
                                  coverImage:
                                    prev.coverImage === imgUrl ? nextGallery[0] || ASSETS.residence : prev.coverImage,
                                };
                              })
                            }
                            className="cursor-pointer text-red-300 hover:text-red-200"
                            title="Görseli kaldır"
                          >
                            Sil
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Quick Presets */}
                <div className="mt-4 border-t border-slate-200 pt-3">
                  <p className="mb-2 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    <ImagePlus className="h-3.5 w-3.5" />
                    Hızlı Demo Görsel Ekle
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {PRESET_GALLERY.map((preset) => (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() =>
                          setForm((prev) => {
                            const exists = prev.gallery.includes(preset.url);
                            const nextGallery = exists ? prev.gallery : [...prev.gallery, preset.url];
                            return {
                              ...prev,
                              coverImage: prev.coverImage || preset.url,
                              gallery: nextGallery,
                            };
                          })
                        }
                        className="cursor-pointer rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-600 transition-colors hover:border-[#002F6D] hover:text-[#002F6D]"
                      >
                        + {preset.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* CORE FIELDS */}
              <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
                <div className="md:col-span-8">
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500">
                    İlan Başlığı *
                  </label>
                  <input
                    type="text"
                    required
                    minLength={4}
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    placeholder="Örn: Kervansaray Yeni Proje 4+1 Akıllı Residence Daire"
                    className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm font-semibold outline-none focus:border-[#002F6D] focus:bg-white"
                  />
                </div>

                <div className="md:col-span-4">
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500">
                    Fiyat (TL) *
                  </label>
                  <input
                    type="number"
                    required
                    min={1000}
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })}
                    className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm font-bold tabular-nums outline-none focus:border-[#002F6D] focus:bg-white"
                  />
                </div>

                <div className="md:col-span-12">
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500">
                    Kısa Vitrin Alt Başlığı *
                  </label>
                  <input
                    type="text"
                    required
                    minLength={4}
                    value={form.subtitle}
                    onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
                    placeholder="Örn: Yerden ısıtmalı, kapalı otoparklı, kesintisiz şehir manzaralı hemen teslim"
                    className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm outline-none focus:border-[#002F6D] focus:bg-white"
                  />
                </div>

                <div className="md:col-span-3">
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500">
                    İşlem Türü
                  </label>
                  <select
                    value={form.type}
                    onChange={(e) => setForm({ ...form, type: e.target.value as ListingType })}
                    className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm font-semibold outline-none focus:border-[#002F6D] focus:bg-white"
                  >
                    <option value="Satılık">Satılık</option>
                    <option value="Kiralık">Kiralık</option>
                  </select>
                </div>

                <div className="md:col-span-3">
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500">
                    Kategori
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value as PropertyCategory })}
                    className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm font-semibold outline-none focus:border-[#002F6D] focus:bg-white"
                  >
                    <option value="Konut">Konut</option>
                    <option value="Rezidans">Rezidans</option>
                    <option value="Villa">Villa</option>
                    <option value="Ticari">Ticari</option>
                    <option value="Arsa">Arsa</option>
                  </select>
                </div>

                <div className="md:col-span-3">
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500">
                    Mahalle *
                  </label>
                  <input
                    type="text"
                    required
                    list="kirsehir-neighborhoods"
                    value={form.neighborhood}
                    onChange={(e) => setForm({ ...form, neighborhood: e.target.value })}
                    className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm font-semibold outline-none focus:border-[#002F6D] focus:bg-white"
                  />
                  <datalist id="kirsehir-neighborhoods">
                    {KIRSEHIR_DISTRICTS.map((d) => (
                      <option key={d.name} value={`${d.name} Mahallesi`} />
                    ))}
                  </datalist>
                </div>

                <div className="md:col-span-3">
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500">
                    Sorumlu Danışman
                  </label>
                  <select
                    value={form.advisorName}
                    onChange={(e) => setForm({ ...form, advisorName: e.target.value })}
                    className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm font-semibold outline-none focus:border-[#002F6D] focus:bg-white"
                  >
                    {ADVISORS.map((a) => (
                      <option key={a.name} value={a.name}>
                        {a.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="md:col-span-2">
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500">
                    Brüt m²
                  </label>
                  <input
                    type="number"
                    required
                    min={10}
                    value={form.grossArea}
                    onChange={(e) => setForm({ ...form, grossArea: e.target.value })}
                    className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm font-semibold tabular-nums outline-none focus:border-[#002F6D] focus:bg-white"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500">
                    Net m²
                  </label>
                  <input
                    type="number"
                    required
                    min={10}
                    value={form.netArea}
                    onChange={(e) => setForm({ ...form, netArea: e.target.value })}
                    className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm font-semibold tabular-nums outline-none focus:border-[#002F6D] focus:bg-white"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500">
                    Oda / Plan
                  </label>
                  <input
                    type="text"
                    required
                    value={form.rooms}
                    onChange={(e) => setForm({ ...form, rooms: e.target.value })}
                    placeholder="3+1"
                    className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm font-semibold outline-none focus:border-[#002F6D] focus:bg-white"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500">
                    Banyo
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={form.bathrooms}
                    onChange={(e) => setForm({ ...form, bathrooms: e.target.value })}
                    className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm font-semibold outline-none focus:border-[#002F6D] focus:bg-white"
                  />
                </div>

                <div className="md:col-span-4">
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500">
                    Kat / İmar Bilgisi
                  </label>
                  <input
                    type="text"
                    value={form.floor}
                    onChange={(e) => setForm({ ...form, floor: e.target.value })}
                    className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm outline-none focus:border-[#002F6D] focus:bg-white"
                  />
                </div>

                <div className="md:col-span-3">
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500">
                    Bina Yaşı
                  </label>
                  <input
                    type="text"
                    value={form.buildingAge}
                    onChange={(e) => setForm({ ...form, buildingAge: e.target.value })}
                    className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm outline-none focus:border-[#002F6D] focus:bg-white"
                  />
                </div>

                <div className="md:col-span-3">
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500">
                    Isıtma
                  </label>
                  <input
                    type="text"
                    value={form.heating}
                    onChange={(e) => setForm({ ...form, heating: e.target.value })}
                    className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm outline-none focus:border-[#002F6D] focus:bg-white"
                  />
                </div>

                <div className="md:col-span-3">
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500">
                    Tapu Durumu
                  </label>
                  <input
                    type="text"
                    value={form.deedStatus}
                    onChange={(e) => setForm({ ...form, deedStatus: e.target.value })}
                    className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm outline-none focus:border-[#002F6D] focus:bg-white"
                  />
                </div>

                <div className="md:col-span-3">
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500">
                    Vitrin Rozeti
                  </label>
                  <input
                    type="text"
                    value={form.badge}
                    onChange={(e) => setForm({ ...form, badge: e.target.value })}
                    placeholder="Özel Portföy / Fırsat"
                    className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm outline-none focus:border-[#002F6D] focus:bg-white"
                  />
                </div>

                <div className="md:col-span-7">
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500">
                    Detaylı İlan Açıklaması *
                  </label>
                  <textarea
                    rows={5}
                    required
                    minLength={10}
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    placeholder="Mülkün mimari detaylarını, lokasyon avantajlarını ve öne çıkan özelliklerini yazın..."
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm outline-none focus:border-[#002F6D] focus:bg-white"
                  />
                </div>

                <div className="md:col-span-5">
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500">
                    Öne Çıkan Ayrıcalıklar (Her satır 1 madde)
                  </label>
                  <textarea
                    rows={5}
                    value={form.highlightsText}
                    onChange={(e) => setForm({ ...form, highlightsText: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm outline-none focus:border-[#002F6D] focus:bg-white"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-6 md:col-span-12">
                  <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm font-bold text-[#0B162C]">
                    <input
                      type="checkbox"
                      checked={form.featured}
                      onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                      className="h-4.5 w-4.5 accent-[#FF9202]"
                    />
                    <span>Ana Sayfada Öne Çıkar (Vitrin)</span>
                  </label>

                  <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm font-bold text-[#0B162C]">
                    <input
                      type="checkbox"
                      checked={form.eligibleForLoan}
                      onChange={(e) => setForm({ ...form, eligibleForLoan: e.target.checked })}
                      className="h-4.5 w-4.5 accent-[#002F6D]"
                    />
                    <span>Konut Kredisine Uygun</span>
                  </label>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-3 border-t border-slate-100 pt-6">
                <button
                  type="button"
                  onClick={() => setEditorOpen(false)}
                  className="h-12 cursor-pointer rounded-xl border border-slate-200 px-6 text-sm font-bold text-slate-600 hover:bg-slate-50"
                >
                  Vazgeç
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex h-12 cursor-pointer items-center gap-2 rounded-xl bg-[#FF9202] px-8 text-sm font-bold text-white shadow-lg transition-colors hover:bg-[#E57F00] disabled:opacity-60"
                >
                  {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <CheckCircle2 className="h-4.5 w-4.5" />}
                  <span>{saving ? "Kaydediliyor..." : editingId ? "Değişiklikleri Kaydet" : "İlanı Yayınla"}</span>
                </button>
              </div>
            </form>
          </motion.div>
        )}

        {/* TABS */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex rounded-2xl border border-slate-200 bg-white p-1.5 shadow-sm">
            <button
              type="button"
              onClick={() => setTab("properties")}
              className={`inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl px-5 text-sm font-bold transition-all ${
                tab === "properties" ? "bg-[#002F6D] text-white shadow-sm" : "text-slate-600 hover:text-[#002F6D]"
              }`}
            >
              <Building2 className="h-4 w-4" />
              <span>İlan Yönetimi ({properties.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setTab("inquiries")}
              className={`inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl px-5 text-sm font-bold transition-all ${
                tab === "inquiries" ? "bg-[#002F6D] text-white shadow-sm" : "text-slate-600 hover:text-[#002F6D]"
              }`}
            >
              <Inbox className="h-4 w-4" />
              <span>Gelen Talepler ({inquiries.length})</span>
              {kpis.newInquiriesCount > 0 && (
                <span className="rounded-full bg-[#FF9202] px-2 py-0.5 text-[11px] font-bold text-white">
                  {kpis.newInquiriesCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* TAB 1: PROPERTIES LIST */}
        {tab === "properties" && (
          <div className="mt-6 rounded-3xl border border-slate-200 bg-white shadow-sm">
            <div className="flex flex-wrap items-center gap-3 border-b border-slate-100 p-5">
              <div className="relative min-w-[220px] flex-1">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="İlan başlığı, kodu veya mahalle ara..."
                  className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 text-sm outline-none focus:border-[#002F6D] focus:bg-white"
                />
              </div>
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value as "" | ListingType)}
                className="h-11 rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm font-semibold"
              >
                <option value="">Satılık &amp; Kiralık</option>
                <option value="Satılık">Satılık</option>
                <option value="Kiralık">Kiralık</option>
              </select>
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value as "" | PropertyCategory)}
                className="h-11 rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm font-semibold"
              >
                <option value="">Tüm Kategoriler</option>
                <option value="Rezidans">Rezidans</option>
                <option value="Villa">Villa</option>
                <option value="Konut">Konut</option>
                <option value="Ticari">Ticari</option>
                <option value="Arsa">Arsa</option>
              </select>
            </div>

            <div className="divide-y divide-slate-100">
              {filteredProperties.map((p) => (
                <div
                  key={p.id}
                  className="flex flex-col items-start justify-between gap-4 p-5 transition-colors hover:bg-slate-50/80 md:flex-row md:items-center"
                >
                  <div className="flex min-w-0 items-center gap-4">
                    <img
                      src={p.coverImage}
                      alt={p.title}
                      className="h-20 w-28 shrink-0 rounded-xl object-cover shadow-sm"
                    />
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span
                          className={`rounded-md px-2 py-0.5 text-[11px] font-bold text-white ${
                            p.type === "Satılık" ? "bg-[#002F6D]" : "bg-[#FF9202]"
                          }`}
                        >
                          {p.type}
                        </span>
                        <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-600">
                          {p.category}
                        </span>
                        <span className="font-mono text-[11px] font-semibold text-slate-400">{p.code}</span>
                      </div>
                      <h3 className="font-display mt-1 truncate text-base font-extrabold text-[#0B162C]">
                        {p.title}
                      </h3>
                      <p className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5 text-[#FF9202]" />
                          {p.neighborhood}
                        </span>
                        <span>•</span>
                        <span>{p.grossArea} m²</span>
                        <span>•</span>
                        <span>{p.rooms}</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex w-full flex-wrap items-center justify-between gap-3 md:w-auto md:justify-end">
                    <div className="text-left md:mr-3 md:text-right">
                      <p className="font-display text-lg font-extrabold text-[#002F6D] tabular-nums">
                        {formatTRY(p.price)}
                      </p>
                      <p className="text-[11px] text-slate-400">{p.advisor?.name}</p>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleToggleFeatured(p)}
                        title={p.featured ? "Vitrinden çıkar" : "Ana sayfada öne çıkar"}
                        className={`flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border transition-colors ${
                          p.featured
                            ? "border-[#FF9202] bg-[#FF9202]/10 text-[#FF9202]"
                            : "border-slate-200 bg-white text-slate-400 hover:text-[#FF9202]"
                        }`}
                      >
                        <Star className={`h-4 w-4 ${p.featured ? "fill-[#FF9202]" : ""}`} />
                      </button>

                      <Link
                        to={`/ilan/${p.slug}`}
                        target="_blank"
                        title="Canlı ilanı görüntüle"
                        className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 hover:border-[#002F6D] hover:text-[#002F6D]"
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </Link>

                      <button
                        type="button"
                        onClick={() => openEditEditor(p)}
                        title="İlanı düzenle"
                        className="flex h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 text-xs font-bold text-[#002F6D] hover:border-[#002F6D] hover:bg-[#002F6D] hover:text-white"
                      >
                        <Edit3 className="h-3.5 w-3.5" />
                        <span>Düzenle</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDeleteProperty(p)}
                        title="İlanı sil"
                        className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white text-red-500 hover:border-red-500 hover:bg-red-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: INQUIRIES CRM */}
        {tab === "inquiries" && (
          <div className="mt-6 rounded-3xl border border-slate-200 bg-white shadow-sm">
            {inquiries.length === 0 ? (
              <div className="px-6 py-16 text-center">
                <Inbox className="mx-auto h-10 w-10 text-slate-300" />
                <p className="font-display mt-3 text-lg font-bold text-[#0B162C]">Henüz müşteri talebi yok</p>
                <p className="mt-1 text-sm text-slate-500">
                  Sitedeki randevu, ekspertiz ve iletişim formlarından gelen kayıtlar anlık olarak burada listelenir.
                </p>
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {inquiries.map((inq) => (
                  <div
                    key={inq.id}
                    className="flex flex-col justify-between gap-4 p-5 md:flex-row md:items-center"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-md bg-[#002F6D] px-2 py-0.5 text-[11px] font-bold uppercase text-white">
                          {inq.type}
                        </span>
                        <span className="font-mono text-xs text-slate-400">{inq.id}</span>
                        <span className="text-xs text-slate-400">
                          {new Date(inq.createdAt).toLocaleString("tr-TR")}
                        </span>
                      </div>
                      <p className="font-display text-base font-extrabold text-[#0B162C]">
                        {inq.name} •{" "}
                        <a href={`tel:${inq.phone}`} className="text-[#002F6D] hover:underline tabular-nums">
                          {inq.phone}
                        </a>
                      </p>
                      {(inq.propertyTitle || inq.subject) && (
                        <p className="text-xs font-semibold text-[#FF9202]">
                          {inq.propertyTitle || inq.subject} {inq.propertyCode ? `(${inq.propertyCode})` : ""}
                        </p>
                      )}
                      {inq.details && <p className="text-sm text-slate-600">{inq.details}</p>}
                    </div>

                    <div className="flex items-center gap-2">
                      <a
                        href={`tel:${inq.phone}`}
                        className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-emerald-50 px-3 text-xs font-bold text-emerald-700 hover:bg-emerald-100"
                      >
                        <Phone className="h-3.5 w-3.5" />
                        <span>Ara</span>
                      </a>
                      <select
                        value={inq.status}
                        onChange={(e) => handleInquiryStatus(inq.id, e.target.value as InquiryStatus)}
                        className="h-10 rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs font-bold"
                      >
                        <option value="yeni">Yeni</option>
                        <option value="arandi">Arandı</option>
                        <option value="tamamlandi">Tamamlandı</option>
                      </select>
                      <button
                        type="button"
                        onClick={() => handleDeleteInquiry(inq.id)}
                        className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-slate-200 text-red-500 hover:bg-red-50"
                        title="Sil"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
