import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  BadgeCheck,
  BedDouble,
  Building2,
  Calendar,
  CheckCircle2,
  Flame,
  Heart,
  Layers,
  MapPin,
  Maximize2,
  Phone,
  Share2,
  ShieldCheck,
  TrendingUp,
  Video,
} from "lucide-react";
import { formatTRY, PROPERTIES } from "../data/properties";
import { useAppContext } from "../context/FavoritesContext";
import { MortgageCalculator } from "../components/MortgageCalculator";
import { PropertyCard } from "../components/PropertyCard";

export function PropertyDetailPage() {
  const { slug } = useParams();
  const property = PROPERTIES.find((p) => p.slug === slug);
  const { isFavorite, toggleFavorite, openAppointmentModal } = useAppContext();

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [copied, setCopied] = useState(false);

  if (!property) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center bg-[#F8FAFC] px-4 pt-28 text-center">
        <h1 className="font-display text-3xl font-extrabold text-[#0B162C]">İlan Bulunamadı</h1>
        <p className="mt-2 text-slate-600">Aradığınız gayrimenkul satılmış veya yayından kaldırılmış olabilir.</p>
        <Link
          to="/portfoy"
          className="mt-6 inline-flex h-12 items-center gap-2 rounded-xl bg-[#002F6D] px-6 text-sm font-bold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Tüm Portföye Dön</span>
        </Link>
      </div>
    );
  }

  const fav = isFavorite(property.id);
  const related = PROPERTIES.filter((p) => p.id !== property.id).slice(0, 3);

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // ignore
    }
  };

  const specs = [
    { label: "Brüt / Net Alan", value: `${property.grossArea} m² / ${property.netArea} m²`, icon: Maximize2 },
    { label: "Oda / Plan", value: property.rooms, icon: BedDouble },
    { label: "Bulunduğu Kat", value: property.floor, icon: Layers },
    { label: "Bina Yaşı", value: property.buildingAge, icon: Building2 },
    { label: "Isıtma Sistemi", value: property.heating, icon: Flame },
    { label: "Tapu Durumu", value: property.deedStatus, icon: ShieldCheck },
  ];

  const scores = [
    { label: "Ulaşım & Ana Aks", score: property.neighborhoodScores.transport },
    { label: "Eğitim & Sağlık Erişimi", score: property.neighborhoodScores.education },
    { label: "Yatırım & Prim Potansiyeli", score: property.neighborhoodScores.investment },
    { label: "Çevre & Yaşam Kalitesi", score: property.neighborhoodScores.lifestyle },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-24 pt-24 sm:pt-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* BREADCRUMB */}
        <div className="flex flex-wrap items-center justify-between gap-3 py-4">
          <Link
            to="/portfoy"
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition-colors hover:text-[#002F6D]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Portföye Dön</span>
          </Link>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 text-xs font-bold text-slate-700 hover:border-[#002F6D]/30"
            >
              <Share2 className="h-3.5 w-3.5" />
              <span>{copied ? "Link Kopyalandı" : "Paylaş"}</span>
            </button>
            <button
              type="button"
              onClick={() => toggleFavorite(property.id)}
              className={`inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl border px-3.5 text-xs font-bold transition-colors ${
                fav
                  ? "border-[#FF9202] bg-[#FF9202]/10 text-[#E57F00]"
                  : "border-slate-200 bg-white text-slate-700 hover:border-[#FF9202]"
              }`}
            >
              <Heart className={`h-3.5 w-3.5 ${fav ? "fill-[#FF9202] text-[#FF9202]" : ""}`} />
              <span>{fav ? "Favorilerde" : "Favoriye Ekle"}</span>
            </button>
          </div>
        </div>

        {/* HEADER */}
        <div className="flex flex-col justify-between gap-4 pb-6 lg:flex-row lg:items-end">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-lg bg-[#002F6D] px-3 py-1 text-xs font-bold text-white">{property.type}</span>
              <span className="rounded-lg bg-[#FF9202]/15 px-3 py-1 text-xs font-bold text-[#E57F00]">
                {property.category}
              </span>
              <span className="rounded-lg border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-600">
                İlan No: {property.code}
              </span>
              {property.roiEstimate && (
                <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                  <TrendingUp className="h-3.5 w-3.5" />
                  {property.roiEstimate}
                </span>
              )}
            </div>
            <h1 className="font-display mt-3 text-2xl font-extrabold tracking-tight text-[#0B162C] sm:text-4xl">
              {property.title}
            </h1>
            <p className="mt-2 flex items-center gap-1.5 text-sm font-medium text-slate-600">
              <MapPin className="h-4 w-4 text-[#FF9202]" />
              <span>
                {property.neighborhood}, {property.district} / {property.city}
              </span>
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white px-6 py-4 shadow-sm lg:text-right">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              {property.type === "Satılık" ? "Satış Fiyatı" : "Aylık Kira"}
            </p>
            <p className="font-display text-3xl font-extrabold text-[#002F6D] tabular-nums">
              {formatTRY(property.price)}
            </p>
            <p className="text-xs font-medium text-slate-500 tabular-nums">
              Birim Değer: {formatTRY(property.pricePerSqm)} / m²
            </p>
          </div>
        </div>

        {/* GALLERY & MAIN LAYOUT */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-8">
            {/* Gallery */}
            <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-3 shadow-sm">
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-slate-100">
                <img
                  src={property.gallery[activeImageIdx] || property.coverImage}
                  alt={property.title}
                  fetchPriority="high"
                  width={1200}
                  height={750}
                  className="h-full w-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => openAppointmentModal(property)}
                  className="absolute bottom-4 right-4 inline-flex h-11 cursor-pointer items-center gap-2 rounded-xl border border-white/25 bg-[#040D1E]/75 px-4 text-xs font-bold text-white backdrop-blur-md transition-colors hover:bg-[#FF9202]"
                >
                  <Video className="h-4 w-4" />
                  <span>Canlı 360° Görüntülü Tur İste</span>
                </button>
              </div>

              {property.gallery.length > 1 && (
                <div className="mt-3 grid grid-cols-4 gap-3">
                  {property.gallery.map((img, i) => (
                    <button
                      key={`${img}-${i}`}
                      type="button"
                      onClick={() => setActiveImageIdx(i)}
                      className={`relative aspect-[4/3] cursor-pointer overflow-hidden rounded-xl border-2 transition-all ${
                        activeImageIdx === i
                          ? "border-[#FF9202] ring-2 ring-[#FF9202]/30"
                          : "border-transparent opacity-70 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={img}
                        alt={`${property.title} görsel ${i + 1}`}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Specs Grid */}
            <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="font-display text-xl font-extrabold text-[#0B162C]">Teknik Özellikler</h2>
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {specs.map((spec) => {
                  const Icon = spec.icon;
                  return (
                    <div key={spec.label} className="rounded-2xl border border-slate-100 bg-slate-50/80 p-4">
                      <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                        <Icon className="h-4 w-4 text-[#FF9202]" />
                        <span>{spec.label}</span>
                      </div>
                      <p className="mt-1.5 font-display text-sm font-bold text-[#0B162C]">{spec.value}</p>
                    </div>
                  );
                })}
              </div>

              <div className="mt-8 border-t border-slate-100 pt-7">
                <h2 className="font-display text-xl font-extrabold text-[#0B162C]">Portföy Açıklaması</h2>
                <p className="mt-3 text-base leading-relaxed text-slate-600">{property.description}</p>
              </div>

              <div className="mt-8 border-t border-slate-100 pt-7">
                <h3 className="font-display text-lg font-extrabold text-[#0B162C]">Öne Çıkan Ayrıcalıklar</h3>
                <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {property.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 rounded-xl border border-slate-100 bg-slate-50/60 p-3 text-sm font-medium text-slate-700"
                    >
                      <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-emerald-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Neighborhood Scores */}
            <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h2 className="font-display text-xl font-extrabold text-[#0B162C]">
                    Lokasyon &amp; Yaşam Skoru
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    {property.neighborhood} mahalle verilerine göre Kırşehir Emlak analiz skoru
                  </p>
                </div>
                <span className="rounded-2xl bg-[#002F6D] px-4 py-2 font-display text-xl font-extrabold text-white tabular-nums">
                  {Math.round(
                    (property.neighborhoodScores.transport +
                      property.neighborhoodScores.education +
                      property.neighborhoodScores.investment +
                      property.neighborhoodScores.lifestyle) /
                      4
                  )}
                  <span className="text-xs font-medium text-white/70"> / 100</span>
                </span>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                {scores.map((s) => (
                  <div key={s.label}>
                    <div className="mb-1.5 flex items-center justify-between text-sm">
                      <span className="font-semibold text-slate-700">{s.label}</span>
                      <span className="font-bold text-[#002F6D] tabular-nums">{s.score}/100</span>
                    </div>
                    <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#002F6D] to-[#FF9202]"
                        style={{ width: `${s.score}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {property.eligibleForLoan && <MortgageCalculator initialPrice={property.price} compact />}
          </div>

          {/* STICKY ADVISOR SIDEBAR */}
          <aside className="lg:col-span-4">
            <div className="sticky top-28 space-y-5">
              <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-[0_14px_40px_rgba(0,47,109,0.08)]">
                <div className="bg-[#040D1E] p-6 text-white">
                  <div className="flex items-center gap-4">
                    <img
                      src={property.advisor.avatar}
                      alt={property.advisor.name}
                      width={60}
                      height={60}
                      className="h-15 w-15 shrink-0 rounded-2xl object-cover object-top ring-2 ring-[#FF9202]/60 shadow-lg"
                    />
                    <div>
                      <p className="font-display text-lg font-bold">{property.advisor.name}</p>
                      <p className="text-xs text-slate-300">{property.advisor.role}</p>
                      <div className="mt-1.5 flex items-center gap-2 text-[11px] font-semibold text-emerald-300">
                        <BadgeCheck className="h-3.5 w-3.5" />
                        <span>{property.advisor.licenseNo}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-3 p-6">
                  <button
                    type="button"
                    onClick={() => openAppointmentModal(property)}
                    className="flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#FF9202] px-5 text-sm font-bold text-white shadow-[0_8px_24px_rgba(255,146,2,0.3)] transition-colors hover:bg-[#E57F00]"
                  >
                    <Calendar className="h-4.5 w-4.5" />
                    <span>Yerinde İnceleme Randevusu</span>
                  </button>

                  <a
                    href={`tel:${property.advisor.phone.replace(/\s+/g, "")}`}
                    className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#002F6D] px-5 text-sm font-bold text-white transition-colors hover:bg-[#00204C]"
                  >
                    <Phone className="h-4.5 w-4.5 text-[#FFA933]" />
                    <span className="tabular-nums">{property.advisor.phone}</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => openAppointmentModal(property)}
                    className="flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm font-bold text-[#002F6D] transition-colors hover:border-[#002F6D]/30 hover:bg-white"
                  >
                    <Video className="h-4 w-4 text-[#FF9202]" />
                    <span>Canlı Görüntülü Tur Planla</span>
                  </button>

                  <div className="mt-4 rounded-2xl border border-emerald-200/70 bg-emerald-50/70 p-4 text-xs leading-relaxed text-emerald-900">
                    <strong className="flex items-center gap-1.5 font-bold">
                      <ShieldCheck className="h-4 w-4 text-emerald-600" />
                      Güvenli Tapu Garantisi
                    </strong>
                    <p className="mt-1 text-emerald-800">
                      Bu portföyün tapu, iskan, ipotek ve yetkilendirme kontrolleri Kırşehir Emlak hukuk ekibi
                      tarafından tamamlanmıştır.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>

        {/* RELATED */}
        <section className="mt-20 border-t border-slate-200 pt-14">
          <h2 className="font-display text-2xl font-extrabold text-[#0B162C]">Benzer Seçkin Portföyler</h2>
          <div className="mt-8 grid grid-cols-1 gap-7 md:grid-cols-3">
            {related.map((p, i) => (
              <PropertyCard key={p.id} property={p} index={i} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
