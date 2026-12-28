import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { Heart, RotateCcw, Search, SlidersHorizontal } from "lucide-react";
import type { ListingType, PropertyCategory } from "../data/properties";
import { PropertyCard } from "../components/PropertyCard";
import { useAppContext } from "../context/FavoritesContext";

const CATEGORIES: ("Tümü" | PropertyCategory)[] = ["Tümü", "Konut", "Dubleks", "Villa", "Ticari", "Arsa"];

export function PortfolioPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { properties, favorites } = useAppContext();

  const type = (searchParams.get("tip") as ListingType | "") || "";
  const category = (searchParams.get("kategori") as PropertyCategory | "") || "";
  const district = searchParams.get("mahalle") || "";
  const query = searchParams.get("q") || "";
  const sort = searchParams.get("sirala") || "featured";
  const onlyFavs = searchParams.get("favoriler") === "1";

  const updateParam = (key: string, value: string) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === "Tümü") next.delete(key);
    else next.set(key, value);
    setSearchParams(next, { replace: true });
  };

  const resetAll = () => {
    setSearchParams({}, { replace: true });
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLocaleLowerCase("tr-TR");
    const dist = district.trim().toLocaleLowerCase("tr-TR");

    const list = properties.filter((p) => {
      if (onlyFavs && !favorites.includes(p.id)) return false;
      if (type && p.type !== type) return false;
      if (category && p.category !== category) return false;
      if (dist && !p.neighborhood.toLocaleLowerCase("tr-TR").includes(dist)) return false;
      if (q) {
        const hay = `${p.title} ${p.subtitle} ${p.neighborhood} ${p.rooms} ${p.code} ${p.category}`.toLocaleLowerCase("tr-TR");
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list];
    if (sort === "price-asc") sorted.sort((a, b) => a.price - b.price);
    else if (sort === "price-desc") sorted.sort((a, b) => b.price - a.price);
    else if (sort === "area-desc") sorted.sort((a, b) => b.grossArea - a.grossArea);
    return sorted;
  }, [properties, type, category, district, query, sort, onlyFavs, favorites]);

  const hasFilters = Boolean(type || category || district || query || onlyFavs);

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-24 pt-28 sm:pt-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-8 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#002F6D]/8 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#002F6D]">
              <SlidersHorizontal className="h-3.5 w-3.5 text-[#FF9202]" />
              Güncel Gayrimenkul Kataloğu
            </span>
            <h1 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-[#0B162C] sm:text-4xl">
              {onlyFavs ? "Favori İlanlarım" : "Kırşehir Seçkin Portföy"}
            </h1>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              Toplam <strong className="text-[#002F6D] tabular-nums">{filtered.length}</strong> doğrulanmış ilan
              listeleniyor.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => updateParam("favoriler", onlyFavs ? "" : "1")}
              className={`inline-flex h-11 cursor-pointer items-center gap-2 rounded-xl border px-4 text-sm font-bold transition-all ${
                onlyFavs
                  ? "border-[#FF9202] bg-[#FF9202] text-white"
                  : "border-slate-200 bg-white text-[#002F6D] hover:border-[#FF9202]"
              }`}
            >
              <Heart className={`h-4 w-4 ${onlyFavs ? "fill-white" : "text-[#FF9202]"}`} />
              <span>Favoriler ({favorites.length})</span>
            </button>

            {hasFilters && (
              <button
                type="button"
                onClick={resetAll}
                className="inline-flex h-11 cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-600 transition-colors hover:border-slate-300 hover:text-[#0B162C]"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Filtreleri Temizle</span>
              </button>
            )}
          </div>
        </div>

        {/* FILTER PANEL */}
        <div className="mt-8 rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
            <div className="md:col-span-4">
              <label htmlFor="pf-search" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-400">
                Arama
              </label>
              <div className="relative">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="pf-search"
                  type="search"
                  value={query}
                  onChange={(e) => updateParam("q", e.target.value)}
                  placeholder="Mahalle, oda sayısı, ilan kodu..."
                  className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 text-sm text-[#0B162C] outline-none focus:border-[#002F6D] focus:bg-white"
                />
              </div>
            </div>

            <div className="md:col-span-2">
              <label htmlFor="pf-type" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-400">
                İşlem Türü
              </label>
              <select
                id="pf-type"
                value={type}
                onChange={(e) => updateParam("tip", e.target.value)}
                className="h-11 w-full cursor-pointer rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm font-semibold text-[#0B162C] outline-none focus:border-[#002F6D] focus:bg-white"
              >
                <option value="">Tümü</option>
                <option value="Satılık">Satılık</option>
                <option value="Kiralık">Kiralık</option>
              </select>
            </div>

            <div className="md:col-span-3">
              <label htmlFor="pf-dist" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-400">
                Mahalle
              </label>
              <select
                id="pf-dist"
                value={district}
                onChange={(e) => updateParam("mahalle", e.target.value)}
                className="h-11 w-full cursor-pointer rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm font-semibold text-[#0B162C] outline-none focus:border-[#002F6D] focus:bg-white"
              >
                <option value="">Tüm Mahalleler</option>
                <option value="Kervansaray">Kervansaray</option>
                <option value="Mehtap">Mehtap Tepesi</option>
                <option value="Kuşdilli">Kuşdilli / Terme Cad.</option>
                <option value="Aşıkpaşa">Aşıkpaşa</option>
                <option value="Nasuhdede">Nasuhdede</option>
                <option value="Bağbaşı">Bağbaşı (Üniversite)</option>
                <option value="Medrese">Medrese</option>
                <option value="Yenice">Yenice / Ankara Cad.</option>
              </select>
            </div>

            <div className="md:col-span-3">
              <label htmlFor="pf-sort" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-400">
                Sıralama
              </label>
              <select
                id="pf-sort"
                value={sort}
                onChange={(e) => updateParam("sirala", e.target.value)}
                className="h-11 w-full cursor-pointer rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm font-semibold text-[#0B162C] outline-none focus:border-[#002F6D] focus:bg-white"
              >
                <option value="featured">Önerilen Sıralama</option>
                <option value="price-asc">Fiyat: Düşükten Yükseğe</option>
                <option value="price-desc">Fiyat: Yüksekten Düşüğe</option>
                <option value="area-desc">Alan: En Geniş (m²)</option>
              </select>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4">
            {CATEGORIES.map((cat) => {
              const active = (cat === "Tümü" && !category) || category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => updateParam("kategori", cat)}
                  className={`h-9 cursor-pointer rounded-lg px-3.5 text-xs font-bold transition-all ${
                    active
                      ? "bg-[#002F6D] text-white"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-[#0B162C]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* RESULTS */}
        {filtered.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((property, i) => (
              <PropertyCard key={property.id} property={property} index={i} />
            ))}
          </div>
        ) : (
          <div className="mt-12 rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
            <p className="font-display text-xl font-extrabold text-[#0B162C]">
              Seçtiğiniz kriterlere uygun ilan bulunamadı
            </p>
            <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
              Filtreleri genişletebilir veya aradığınız özel kriterleri danışmanımıza ileterek portföy dışı (off-market)
              seçeneklerimizi öğrenebilirsiniz.
            </p>
            <button
              type="button"
              onClick={resetAll}
              className="mt-6 inline-flex h-11 cursor-pointer items-center gap-2 rounded-xl bg-[#002F6D] px-6 text-sm font-bold text-white hover:bg-[#00204C]"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Tüm İlanları Göster</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
