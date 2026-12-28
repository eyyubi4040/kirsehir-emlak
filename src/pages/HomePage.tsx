import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BadgeCheck,
  BarChart3,
  Calendar,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Compass,
  FileCheck2,
  MapPin,
  Phone,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Star,
  TrendingUp,
  Users,
  Video,
  X,
} from "lucide-react";
import { ASSETS } from "../config/assets";
import {
  ADVISORS,
  FAQ_ITEMS,
  formatTRY,
  KIRSEHIR_DISTRICTS,
  LIFESTYLE_COLLECTIONS,
  TESTIMONIALS,
  type ListingType,
  type PropertyCategory,
} from "../data/properties";
import { PropertyCard } from "../components/PropertyCard";
import { MortgageCalculator } from "../components/MortgageCalculator";
import { useAppContext } from "../context/FavoritesContext";

const CATEGORIES: ("Tümü" | PropertyCategory)[] = ["Tümü", "Konut", "Dubleks", "Villa", "Ticari", "Arsa"];

const FILTER_CATEGORY_OPTIONS = [
  { value: "", label: "Tümü" },
  { value: "Konut", label: "Konut / Daire" },
  { value: "Dubleks", label: "Dubleks" },
  { value: "Villa", label: "Müstakil Villa" },
  { value: "Ticari", label: "Ticari / Dükkan" },
  { value: "Arsa", label: "İmarlı Arsa" },
];

const HERO_SLIDES = [
  {
    src: ASSETS.hero,
    title: "Kervansaray 4+1 Yeni Dubleks",
    tag: "Geniş Teraslı Aile Yaşamı",
  },
  {
    src: ASSETS.villa,
    title: "Mehtap Tepesi Müstakil Villa",
    tag: "Şehir Manzaralı Bahçeli Yaşam",
  },
  {
    src: ASSETS.interiorTerrace,
    title: "Medrese Merkezi 4+1 Daire",
    tag: "Ferah İç Mimari",
  },
  {
    src: ASSETS.luxuryGarden,
    title: "Kuşdilli Bahçeli Müstakil Ev",
    tag: "Geniş Parsel & Sakin Çevre",
  },
  {
    src: ASSETS.residence,
    title: "Aşıkpaşa 3+1 Sıfır Site Dairesi",
    tag: "Park Çevresi Aile Sitesi",
  },
];

const SLIDE_DURATION_MS = 5500;

export function HomePage() {
  const navigate = useNavigate();
  const { properties, openAppointmentModal } = useAppContext();

  const [heroIdx, setHeroIdx] = useState(0);
  const [prevHeroIdx, setPrevHeroIdx] = useState<number | null>(null);
  const loadedSlidesRef = useRef<Set<number>>(new Set([0]));
  const [searchType, setSearchType] = useState<ListingType>("Satılık");
  const [searchCategory, setSearchCategory] = useState<string>("");
  const [searchDistrict, setSearchDistrict] = useState<string>("");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const [activeCategory, setActiveCategory] = useState<"Tümü" | PropertyCategory>("Tümü");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const filterDialogRef = useRef<HTMLDialogElement>(null);
  const filterTitleId = useId();

  useEffect(() => {
    const dialog = filterDialogRef.current;
    if (!dialog) return;

    // Fallback light-dismiss for browsers without native closedby="any"
    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    const onPointerDown = (e: PointerEvent) => {
      if (!("closedBy" in HTMLDialogElement.prototype)) {
        pressedOutside = isOutside(e);
      }
    };
    const onPointerUp = (e: PointerEvent) => {
      if (!("closedBy" in HTMLDialogElement.prototype) && pressedOutside && isOutside(e)) {
        dialog.close();
      }
    };
    const onClose = () => {
      dialog.returnValue = "";
    };

    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);
    dialog.addEventListener("close", onClose);
    return () => {
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
      dialog.removeEventListener("close", onClose);
    };
  }, []);

  const activeFilterCount = (searchCategory ? 1 : 0) + (searchDistrict ? 1 : 0);

  const openMobileFilters = () => {
    const dialog = filterDialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  };

  const closeMobileFilters = () => {
    filterDialogRef.current?.close();
  };

  const resetHeroFilters = () => {
    setSearchCategory("");
    setSearchDistrict("");
    setSearchQuery("");
  };

  const goToSlide = (targetIdx: number) => {
    if (targetIdx === heroIdx) return;
    setPrevHeroIdx(heroIdx);
    setHeroIdx(targetIdx);
  };

  useEffect(() => {
    // Gently pre-decode secondary hero slides after first paint so transitions never stall or flash
    const warmTimer = window.setTimeout(() => {
      HERO_SLIDES.forEach((slide, idx) => {
        if (idx === 0) return;
        const img = new Image();
        img.decoding = "async";
        img.src = slide.src;
        if (img.complete) {
          loadedSlidesRef.current.add(idx);
        } else {
          img.onload = () => {
            if (typeof img.decode === "function") {
              img.decode().catch(() => {}).finally(() => {
                loadedSlidesRef.current.add(idx);
              });
            } else {
              loadedSlidesRef.current.add(idx);
            }
          };
        }
      });
    }, 500);

    const timer = window.setInterval(() => {
      if (document.visibilityState === "visible") {
        setHeroIdx((current) => {
          const next = (current + 1) % HERO_SLIDES.length;
          if (!loadedSlidesRef.current.has(next)) {
            return current;
          }
          setPrevHeroIdx(current);
          return next;
        });
      }
    }, SLIDE_DURATION_MS);

    return () => {
      window.clearTimeout(warmTimer);
      window.clearInterval(timer);
    };
  }, []);

  const currentSlide = HERO_SLIDES[heroIdx];
  const prevSlide = () => goToSlide((heroIdx - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const nextSlide = () => goToSlide((heroIdx + 1) % HERO_SLIDES.length);

  const featuredList = properties.filter((p) =>
    activeCategory === "Tümü" ? p.featured : p.category === activeCategory
  ).slice(0, 6);

  const handleHeroSearch = (e: FormEvent) => {
    e.preventDefault();
    filterDialogRef.current?.close();
    const params = new URLSearchParams();
    params.set("tip", searchType);
    if (searchCategory) params.set("kategori", searchCategory);
    if (searchDistrict) params.set("mahalle", searchDistrict);
    if (searchQuery.trim()) params.set("q", searchQuery.trim());
    navigate(`/portfoy?${params.toString()}`);
  };

  return (
    <div className="overflow-x-clip">
      {/* CINEMATIC HERO SECTION WITH FLOWING ARCHITECTURE SLIDESHOW */}
      <section className="relative flex min-h-[100svh] flex-col justify-between bg-[#040D1E] pt-24 text-white sm:pt-28 lg:min-h-[790px] lg:pt-32">
        <div className="absolute inset-0 overflow-hidden bg-[#040D1E]">
          {/* Keep all slides mounted & pre-decoded; previous slide stays solid (opacity-100) underneath while incoming slide fades in on top -> zero black flash & zero mobile GPU jank */}
          {HERO_SLIDES.map((slide, idx) => {
            const isActive = idx === heroIdx;
            const isPrev = idx === prevHeroIdx && idx !== heroIdx;
            return (
              <img
                key={slide.src}
                src={slide.src}
                alt={slide.title}
                width={1344}
                height={756}
                decoding="async"
                fetchPriority={idx === 0 ? "high" : "low"}
                onLoad={() => {
                  loadedSlidesRef.current.add(idx);
                }}
                aria-hidden={!isActive}
                className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 ease-out ${
                  isActive
                    ? "z-20 opacity-100"
                    : isPrev
                    ? "z-10 opacity-100"
                    : "pointer-events-none z-0 opacity-0"
                }`}
              />
            );
          })}

          {/* Balanced scrims: keep architecture vivid in the center on mobile while guaranteeing text contrast */}
          <div className="pointer-events-none absolute inset-0 z-[25] bg-gradient-to-b from-[#040D1E]/75 via-[#040D1E]/22 to-[#040D1E]/92" />
          <div className="pointer-events-none absolute inset-0 z-[25] hidden bg-gradient-to-r from-[#040D1E]/85 via-[#040D1E]/40 to-transparent md:block" />
          <div
            className="pointer-events-none absolute -right-24 top-1/4 z-[25] hidden h-[440px] w-[440px] rounded-full bg-[#FF9202]/15 blur-[130px] md:block"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-30 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between px-4 pb-8 pt-2 sm:px-6 sm:pb-10 lg:justify-center lg:px-8 lg:py-12">
          {/* TOP HERO COPY & SLIDE META */}
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end lg:gap-8">
            <div className="max-w-3xl">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="inline-flex flex-wrap items-center gap-2 rounded-full border border-white/15 bg-[#040D1E]/45 px-3.5 py-1.5 text-[11px] font-semibold text-white/95 backdrop-blur-md sm:px-4 sm:text-xs"
              >
                <span className="flex h-2 w-2 animate-pulse rounded-full bg-[#FF9202]" />
                <span>Kırşehir’in Yeni Nesil Dijital Gayrimenkul Ofisi</span>
                <span className="hidden text-white/40 sm:inline">•</span>
                <span className="hidden items-center gap-1 text-emerald-300 sm:inline-flex">
                  <BadgeCheck className="h-3.5 w-3.5" />
                  EİDS Doğrulanmış Portföy
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="font-display mt-4 text-[34px] font-extrabold leading-[1.06] tracking-[-0.025em] text-white drop-shadow-[0_2px_18px_rgba(4,13,30,0.55)] sm:mt-6 sm:text-5xl lg:text-[64px]"
              >
                Doğru Mülkü{" "}
                <span className="bg-gradient-to-r from-[#FFA933] via-[#FF9202] to-[#FFC062] bg-clip-text text-transparent">
                  Gerçek Değeriyle
                </span>{" "}
                Keşfedin.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                className="mt-3.5 max-w-2xl text-sm leading-relaxed text-slate-100/90 drop-shadow-[0_1px_10px_rgba(4,13,30,0.65)] sm:mt-5 sm:text-base lg:text-lg"
              >
                Kırşehir&apos;in seçkin sıfır daire, Mehtap Tepesi &amp; Kuşdilli müstakil villa, cadde dükkanı ve
                imarlı arsa portföylerine tek ekrandan ulaşın.
                <span className="hidden sm:inline">
                  {" "}
                  Veriye dayalı ekspertiz ve şeffaf tapu yönetimiyle risksiz yatırım yapın.
                </span>
              </motion.p>

              {/* SOCIAL PROOF AVATAR STACK */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="mt-5 flex flex-wrap items-center gap-3 sm:mt-7 sm:gap-4"
              >
                <div className="flex -space-x-2.5 sm:-space-x-3">
                  {ADVISORS.map((adv) => (
                    <img
                      key={adv.name}
                      src={adv.avatar}
                      alt={adv.name}
                      width={44}
                      height={44}
                      className="h-9 w-9 rounded-full border-2 border-[#040D1E] object-cover object-top shadow-md sm:h-11 sm:w-11"
                    />
                  ))}
                </div>
                <div className="text-xs sm:text-sm">
                  <div className="flex items-center gap-1.5 font-bold text-white drop-shadow-[0_1px_8px_rgba(4,13,30,0.6)]">
                    <div className="flex text-[#FF9202]">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-current" />
                      ))}
                    </div>
                    <span>4.9/5 Müşteri Puanı</span>
                  </div>
                  <p className="text-slate-200/90">Lisanslı uzman kadro • 920+ güvenli tapu devri</p>
                </div>
              </motion.div>
            </div>

            {/* DESKTOP SLIDE INDICATOR & CONTROLS */}
            <div className="hidden flex-col items-end gap-2.5 lg:flex">
              <div className="flex items-center gap-2 text-xs font-semibold text-white/95 drop-shadow">
                <span className="font-display font-extrabold text-[#FFA933] tabular-nums">
                  0{heroIdx + 1} / 0{HERO_SLIDES.length}
                </span>
                <span className="text-white/40">•</span>
                <span>{currentSlide.title}</span>
              </div>

              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1.5">
                  {HERO_SLIDES.map((s, i) => (
                    <button
                      key={s.title}
                      type="button"
                      onClick={() => goToSlide(i)}
                      aria-label={`Görsel ${i + 1}: ${s.title}`}
                      className="group relative h-1.5 w-9 cursor-pointer overflow-hidden rounded-full bg-white/25 transition-all hover:bg-white/40"
                    >
                      {heroIdx === i && (
                        <motion.span
                          key={`bar-d-${heroIdx}`}
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{ duration: SLIDE_DURATION_MS / 1000, ease: "linear" }}
                          className="absolute inset-0 origin-left rounded-full bg-[#FF9202]"
                        />
                      )}
                    </button>
                  ))}
                </div>

                <div className="ml-2 flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={prevSlide}
                    aria-label="Önceki mimari görsel"
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md transition-colors hover:border-[#FF9202] hover:bg-[#FF9202]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={nextSlide}
                    aria-label="Sonraki mimari görsel"
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md transition-colors hover:border-[#FF9202] hover:bg-[#FF9202]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* BOTTOM DOCK ON MOBILE: BREATHING SPACE + MINIMAL SLIDE BAR + SLEEK GLASS SEARCH */}
          <div className="mt-14 sm:mt-16 lg:mt-10">
            {/* MOBILE / TABLET COMPACT SLIDE BAR */}
            <div className="mb-3 flex items-center justify-between gap-2 lg:hidden">
              <div className="flex min-w-0 items-center gap-2 rounded-full border border-white/12 bg-[#040D1E]/45 px-3 py-1 text-[11px] font-semibold text-white/95 backdrop-blur-md">
                <span className="font-display shrink-0 font-extrabold text-[#FFA933] tabular-nums">
                  0{heroIdx + 1}/0{HERO_SLIDES.length}
                </span>
                <span className="text-white/35">•</span>
                <span className="truncate">{currentSlide.title}</span>
              </div>

              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  onClick={prevSlide}
                  aria-label="Önceki mimari görsel"
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#040D1E]/45 text-white backdrop-blur-md transition-colors active:scale-95 hover:border-[#FF9202] hover:bg-[#FF9202]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label="Sonraki mimari görsel"
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#040D1E]/45 text-white backdrop-blur-md transition-colors active:scale-95 hover:border-[#FF9202] hover:bg-[#FF9202]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* MOBILE COMPACT FROSTED GLASS SEARCH CAPSULE (< md) */}
            <motion.form
              onSubmit={handleHeroSearch}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-2xl border border-white/15 bg-[#06142E]/72 p-2.5 shadow-[0_20px_50px_rgba(0,0,0,0.45)] backdrop-blur-md md:hidden"
            >
              <div className="mb-2 flex items-center justify-between gap-2">
                <div className="inline-flex rounded-xl bg-white/10 p-0.5">
                  {(["Satılık", "Kiralık"] as ListingType[]).map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setSearchType(type)}
                      className={`h-8 cursor-pointer rounded-lg px-3.5 text-xs font-bold transition-all ${
                        searchType === type
                          ? "bg-white text-[#040D1E] shadow-sm"
                          : "text-white/80 hover:text-white"
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={openMobileFilters}
                  className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-xl border border-white/15 bg-white/10 px-3 text-xs font-semibold text-white/95 transition-colors hover:bg-white/15 active:scale-[0.98]"
                >
                  <SlidersHorizontal className="h-3.5 w-3.5 text-[#FFA933]" />
                  <span>Filtrele</span>
                  {activeFilterCount > 0 && (
                    <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-[#FF9202] px-1 text-[10px] font-extrabold text-white tabular-nums">
                      {activeFilterCount}
                    </span>
                  )}
                </button>
              </div>

              <div className="flex items-center gap-2">
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-300" />
                  <input
                    id="hero-q-mobile"
                    type="search"
                    aria-label="Mahalle, proje veya ilan no ara"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Mahalle, proje veya ilan no..."
                    className="h-11 w-full rounded-xl border border-white/12 bg-white/[0.08] pl-9 pr-3 text-sm font-medium text-white placeholder:text-slate-300/80 outline-none transition-colors focus:border-[#FF9202]/70 focus:bg-white/[0.14]"
                  />
                </div>
                <button
                  type="submit"
                  className="flex h-11 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#FF9202] px-4 text-sm font-bold text-white shadow-[0_8px_22px_rgba(255,146,2,0.35)] transition-all hover:bg-[#E57F00] active:scale-[0.98]"
                >
                  <Search className="h-4 w-4" />
                  <span>Ara</span>
                </button>
              </div>

              {activeFilterCount > 0 && (
                <div className="mt-2 flex flex-wrap items-center gap-1.5 px-0.5">
                  {searchCategory && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#FF9202]/35 bg-[#FF9202]/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#FFD08A]">
                      {searchCategory}
                      <button
                        type="button"
                        onClick={() => setSearchCategory("")}
                        aria-label="Kategori filtresini kaldır"
                        className="ml-0.5 cursor-pointer hover:text-white"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  )}
                  {searchDistrict && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold text-white/90">
                      {searchDistrict}
                      <button
                        type="button"
                        onClick={() => setSearchDistrict("")}
                        aria-label="Mahalle filtresini kaldır"
                        className="ml-0.5 cursor-pointer hover:text-white"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  )}
                </div>
              )}
            </motion.form>

            {/* DESKTOP SLEEK FROSTED GLASS SEARCH BAR (md+) */}
            <motion.form
              onSubmit={handleHeroSearch}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.26, ease: [0.16, 1, 0.3, 1] }}
              className="hidden overflow-hidden rounded-3xl border border-white/15 bg-[#06142E]/72 p-4 text-white shadow-[0_28px_80px_rgba(0,0,0,0.48)] backdrop-blur-2xl md:block"
            >
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                <div className="inline-flex rounded-xl bg-white/10 p-1">
                  {(["Satılık", "Kiralık"] as ListingType[]).map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setSearchType(type)}
                      className={`h-9 cursor-pointer rounded-lg px-5 text-sm font-bold transition-all ${
                        searchType === type
                          ? "bg-white text-[#040D1E] shadow-sm"
                          : "text-white/80 hover:text-white"
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
                <div className="flex items-center gap-4 text-xs font-semibold text-slate-200">
                  <span className="flex items-center gap-1.5">
                    <ShieldCheck className="h-4 w-4 text-emerald-400" />
                    Tapu &amp; İskan Onaylı
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Video className="h-4 w-4 text-[#FFA933]" />
                    4K Canlı Görüntülü Tur
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-12 gap-3">
                <div className="col-span-3">
                  <label htmlFor="hero-cat" className="mb-1 block px-1 text-[11px] font-bold uppercase tracking-wider text-slate-300">
                    Mülk Tipi
                  </label>
                  <select
                    id="hero-cat"
                    value={searchCategory}
                    onChange={(e) => setSearchCategory(e.target.value)}
                    className="h-12 w-full cursor-pointer rounded-xl border border-white/15 bg-white/[0.08] px-3.5 text-sm font-semibold text-white outline-none transition-colors focus:border-[#FF9202] focus:bg-white/[0.14]"
                  >
                    <option value="" className="bg-[#06142E] text-white">Tüm Kategoriler</option>
                    <option value="Konut" className="bg-[#06142E] text-white">Konut / Daire</option>
                    <option value="Dubleks" className="bg-[#06142E] text-white">Dubleks</option>
                    <option value="Villa" className="bg-[#06142E] text-white">Müstakil Villa</option>
                    <option value="Ticari" className="bg-[#06142E] text-white">Ticari / Dükkan</option>
                    <option value="Arsa" className="bg-[#06142E] text-white">İmarlı Arsa</option>
                  </select>
                </div>

                <div className="col-span-3">
                  <label htmlFor="hero-dist" className="mb-1 block px-1 text-[11px] font-bold uppercase tracking-wider text-slate-300">
                    Mahalle / Bölge
                  </label>
                  <select
                    id="hero-dist"
                    value={searchDistrict}
                    onChange={(e) => setSearchDistrict(e.target.value)}
                    className="h-12 w-full cursor-pointer rounded-xl border border-white/15 bg-white/[0.08] px-3.5 text-sm font-semibold text-white outline-none transition-colors focus:border-[#FF9202] focus:bg-white/[0.14]"
                  >
                    <option value="" className="bg-[#06142E] text-white">Tüm Kırşehir</option>
                    {KIRSEHIR_DISTRICTS.map((d) => (
                      <option key={d.name} value={d.name.split(" ")[0]} className="bg-[#06142E] text-white">
                        {d.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="col-span-4">
                  <label htmlFor="hero-q" className="mb-1 block px-1 text-[11px] font-bold uppercase tracking-wider text-slate-300">
                    Anahtar Kelime veya İlan No
                  </label>
                  <div className="relative">
                    <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-300" />
                    <input
                      id="hero-q"
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Örn: 4+1, bahçeli, dubleks, KE-40261..."
                      className="h-12 w-full rounded-xl border border-white/15 bg-white/[0.08] pl-10 pr-3.5 text-sm font-medium text-white placeholder:text-slate-300/80 outline-none transition-colors focus:border-[#FF9202] focus:bg-white/[0.14]"
                    />
                  </div>
                </div>

                <div className="col-span-2 flex items-end">
                  <button
                    type="submit"
                    className="flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#FF9202] px-5 text-sm font-bold text-white shadow-[0_8px_24px_rgba(255,146,2,0.35)] transition-all hover:bg-[#E57F00] active:scale-[0.98]"
                  >
                    <Search className="h-4 w-4" />
                    <span>İlan Ara</span>
                  </button>
                </div>
              </div>
            </motion.form>
          </div>
        </div>

        {/* MINIMALIST EDITORIAL TRUST RIBBON */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.32 }}
          className="relative z-30 border-t border-white/10 bg-[#040D1E]/75 backdrop-blur-sm"
        >
          <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-white/10 px-4 sm:grid-cols-4 sm:px-6 lg:px-8">
            {[
              { value: "920+", label: "Tamamlanan Tapu Devri" },
              { value: "₺1.8 Mr+", label: "Yönetilen Portföy Hacmi" },
              { value: "%99.4", label: "Müşteri Tavsiye Oranı" },
              { value: "14 Gün", label: "Ortalama Satış Süresi" },
            ].map((stat, idx) => (
              <div
                key={stat.label}
                className={`px-3 py-3.5 sm:px-5 sm:py-4 ${
                  idx >= 2 ? "border-t border-white/10 sm:border-t-0" : ""
                }`}
              >
                <p className="font-display text-lg font-extrabold text-white tabular-nums sm:text-2xl">
                  {stat.value}
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-slate-300 sm:text-xs">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* NATIVE MOBILE FILTER BOTTOM-SHEET DIALOG */}
        <dialog
          ref={filterDialogRef}
          aria-labelledby={filterTitleId}
          {...({ closedby: "any" } as Record<string, string>)}
          className="sheet-dialog"
        >
          <form
            onSubmit={handleHeroSearch}
            className="flex max-h-[88dvh] flex-col overflow-hidden rounded-t-3xl border-t border-white/15 bg-[#06142E] text-white shadow-[0_-20px_60px_rgba(0,0,0,0.65)]"
          >
            <div className="flex justify-center pt-3">
              <span className="h-1 w-10 rounded-full bg-white/20" aria-hidden="true" />
            </div>

            <div className="flex items-center justify-between border-b border-white/10 px-5 pb-4 pt-3">
              <h1 id={filterTitleId} className="font-display text-lg font-extrabold tracking-tight text-white">
                Detaylı İlan Filtrele
              </h1>
              <button
                type="button"
                onClick={closeMobileFilters}
                aria-label="Filtre panelini kapat"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-colors hover:bg-white/20"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-5 overflow-y-auto px-5 py-5">
              {/* Listing Type */}
              <div>
                <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-300">
                  İlan Türü
                </p>
                <div className="grid grid-cols-2 gap-2 rounded-xl bg-white/[0.07] p-1">
                  {(["Satılık", "Kiralık"] as ListingType[]).map((type) => (
                    <button
                      key={type}
                      type="button"
                      autoFocus={type === "Satılık"}
                      onClick={() => setSearchType(type)}
                      className={`h-10 cursor-pointer rounded-lg text-sm font-bold transition-all ${
                        searchType === type
                          ? "bg-white text-[#040D1E] shadow-sm"
                          : "text-white/80 hover:text-white"
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Property Category Pills */}
              <div>
                <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-300">
                  Mülk Tipi
                </p>
                <div className="flex flex-wrap gap-2">
                  {FILTER_CATEGORY_OPTIONS.map((opt) => {
                    const selected = searchCategory === opt.value;
                    return (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() => setSearchCategory(opt.value)}
                        className={`h-10 cursor-pointer rounded-xl border px-3.5 text-xs font-bold transition-all ${
                          selected
                            ? "border-[#FF9202] bg-[#FF9202]/20 text-[#FFD08A]"
                            : "border-white/12 bg-white/[0.06] text-slate-200 hover:bg-white/10"
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* District Select */}
              <div>
                <label
                  htmlFor="sheet-dist"
                  className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-slate-300"
                >
                  Mahalle / Bölge
                </label>
                <select
                  id="sheet-dist"
                  value={searchDistrict}
                  onChange={(e) => setSearchDistrict(e.target.value)}
                  className="h-12 w-full cursor-pointer rounded-xl border border-white/15 bg-white/[0.08] px-3.5 text-sm font-semibold text-white outline-none transition-colors focus:border-[#FF9202]"
                >
                  <option value="" className="bg-[#06142E] text-white">Tüm Kırşehir</option>
                  {KIRSEHIR_DISTRICTS.map((d) => (
                    <option key={d.name} value={d.name.split(" ")[0]} className="bg-[#06142E] text-white">
                      {d.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Keyword */}
              <div>
                <label
                  htmlFor="sheet-q"
                  className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-slate-300"
                >
                  Anahtar Kelime veya İlan No
                </label>
                <div className="relative">
                  <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-300" />
                  <input
                    id="sheet-q"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Örn: 4+1, bahçeli, dubleks, KE-40261..."
                    className="h-12 w-full rounded-xl border border-white/15 bg-white/[0.08] pl-10 pr-3.5 text-sm font-medium text-white placeholder:text-slate-400 outline-none transition-colors focus:border-[#FF9202]"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 border-t border-white/10 bg-[#040D1E]/90 px-5 py-4">
              <button
                type="button"
                onClick={resetHeroFilters}
                className="h-12 cursor-pointer rounded-xl border border-white/15 bg-white/[0.07] px-4 text-sm font-semibold text-slate-200 transition-colors hover:bg-white/12"
              >
                Temizle
              </button>
              <button
                type="submit"
                className="flex h-12 flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#FF9202] px-5 text-sm font-bold text-white shadow-[0_8px_24px_rgba(255,146,2,0.35)] transition-all hover:bg-[#E57F00] active:scale-[0.98]"
              >
                <Search className="h-4 w-4" />
                <span>İlanları Göster</span>
              </button>
            </div>
          </form>
        </dialog>
      </section>

      {/* EDITORIAL VISUAL COLLECTIONS (LIFESTYLE SHOWCASE) */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FF9202]/12 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#E57F00]">
                <Compass className="h-3.5 w-3.5" />
                Mimari Koleksiyonlar
              </span>
              <h2 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-[#0B162C] sm:text-4xl">
                Yaşam Tarzınıza Göre Portföy Keşfedin
              </h2>
            </div>
            <Link
              to="/portfoy"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#002F6D] transition-colors hover:text-[#FF9202]"
            >
              <span>Tüm Kategorileri Gör</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
            {LIFESTYLE_COLLECTIONS.map((col, idx) => (
              <motion.div
                key={col.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className={`${col.span}`}
              >
                <Link
                  to={col.link}
                  className={`group relative block overflow-hidden rounded-3xl bg-[#040D1E] shadow-md ${
                    idx < 2 ? "h-[320px] sm:h-[360px]" : "h-[280px]"
                  }`}
                >
                  <img
                    src={col.image}
                    alt={col.title}
                    loading="lazy"
                    width={800}
                    height={540}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#040D1E]/90 via-[#040D1E]/25 to-transparent transition-opacity group-hover:from-[#002F6D]/90" />

                  <div className="absolute left-5 top-5">
                    <span className="inline-flex items-center rounded-xl border border-white/25 bg-[#040D1E]/55 px-3 py-1.5 text-xs font-bold text-white backdrop-blur-md">
                      {col.count}
                    </span>
                  </div>

                  <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                    <div>
                      <h3 className="font-display text-xl font-extrabold text-white sm:text-2xl">{col.title}</h3>
                      <p className="mt-1 text-xs text-slate-200 sm:text-sm">{col.subtitle}</p>
                    </div>
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/15 text-white backdrop-blur-md transition-all group-hover:bg-[#FF9202]">
                      <ArrowUpRight className="h-5 w-5" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PORTFOLIO */}
      <section className="relative bg-[#F8FAFC] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#002F6D]/8 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#002F6D]">
                <Sparkles className="h-3.5 w-3.5 text-[#FF9202]" />
                Özel Seçki Portföy
              </span>
              <h2 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-[#0B162C] sm:text-4xl">
                Kırşehir'in Öne Çıkan Gayrimenkulleri
              </h2>
              <p className="mt-2 max-w-2xl text-base text-slate-600">
                Her biri yerinde ekspertizden geçmiş, tapu ve imar durumu doğrulanmış seçkin portföyler.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`h-10 cursor-pointer rounded-xl px-4 text-sm font-bold transition-all ${
                    activeCategory === cat
                      ? "bg-[#002F6D] text-white shadow-md"
                      : "border border-slate-200 bg-white text-slate-600 hover:border-[#002F6D]/30 hover:text-[#002F6D]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {featuredList.map((property, i) => (
              <PropertyCard key={property.id} property={property} index={i} />
            ))}
          </div>

          <div className="mt-12 flex justify-center">
            <Link
              to="/portfoy"
              className="group inline-flex h-13 items-center gap-2.5 rounded-2xl border border-[#002F6D]/20 bg-white px-7 text-sm font-bold text-[#002F6D] shadow-sm transition-all hover:border-[#002F6D] hover:bg-[#002F6D] hover:text-white"
            >
              <span>Tüm Portföyü Görüntüle ({properties.length} Aktif İlan)</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* KIRSEHIR VISUAL DISTRICT INVESTMENT INDEX */}
      <section className="relative overflow-hidden bg-[#040D1E] py-20 text-white lg:py-24">
        <div className="bg-architectural-grid-dark pointer-events-none absolute inset-0" aria-hidden="true" />
        <div
          className="pointer-events-none absolute left-1/2 top-0 h-96 w-[600px] -translate-x-1/2 rounded-full bg-[#002F6D]/40 blur-[130px]"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FF9202]/30 bg-[#FF9202]/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#FFA933]">
                <BarChart3 className="h-3.5 w-3.5" />
                Canlı Piyasa Endeksi
              </span>
              <h2 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Kırşehir Bölge &amp; Değer Artış Haritası
              </h2>
              <p className="mt-2 max-w-2xl text-base text-slate-300">
                Gerçekleşen güncel tapu işlemlerine dayalı mahalle bazlı ortalama metrekare fiyatları ve yıllık
                yatırım trendleri.
              </p>
            </div>
            <Link
              to="/degerleme"
              className="inline-flex h-12 shrink-0 items-center gap-2 rounded-xl bg-[#FF9202] px-5 text-sm font-bold text-white shadow-[0_8px_24px_rgba(255,146,2,0.3)] transition-colors hover:bg-[#E57F00]"
            >
              <span>Mülkümün Değerini Hesapla</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {KIRSEHIR_DISTRICTS.map((dist, idx) => (
              <motion.div
                key={dist.name}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                whileHover={{ y: -4 }}
                className="group relative flex min-h-[250px] flex-col justify-between overflow-hidden rounded-3xl border border-white/15 bg-[#081733] p-6 shadow-xl"
              >
                <img
                  src={dist.image}
                  alt={dist.name}
                  loading="lazy"
                  width={600}
                  height={400}
                  className="absolute inset-0 h-full w-full object-cover opacity-40 transition-transform duration-700 ease-out group-hover:scale-108 group-hover:opacity-55"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#040D1E] via-[#040D1E]/70 to-[#040D1E]/35" />

                <div className="relative flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-[#FF9202]" />
                      <h3 className="font-display text-xl font-extrabold text-white">{dist.name}</h3>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-200">{dist.highlight}</p>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-emerald-400/30 bg-emerald-500/20 px-2.5 py-1 text-xs font-bold text-emerald-300 backdrop-blur-md tabular-nums">
                    <TrendingUp className="h-3.5 w-3.5" />
                    {dist.yearlyChange}
                  </span>
                </div>

                <div className="relative mt-10 flex items-end justify-between border-t border-white/15 pt-4">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-300">
                      Ort. m² Fiyatı
                    </p>
                    <p className="font-display mt-0.5 text-2xl font-extrabold text-white tabular-nums">
                      {formatTRY(dist.avgSqmPrice)}
                    </p>
                  </div>
                  <Link
                    to={`/portfoy?mahalle=${encodeURIComponent(dist.name.split(" ")[0])}`}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-white/15 px-3.5 py-2 text-xs font-bold text-white backdrop-blur-md transition-colors group-hover:bg-[#FF9202]"
                  >
                    <span>{dist.activeListings} İlan</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PHOTO-RICH BENTO TECH & SERVICE ARCHITECTURE */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FF9202]/12 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#E57F00]">
              <Award className="h-3.5 w-3.5" />
              Neden Kırşehir Emlak?
            </span>
            <h2 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-[#0B162C] sm:text-4xl">
              Geleneksel Emlakçılığın Ötesinde Teknoloji ve Güven
            </h2>
            <p className="mt-3 text-base text-slate-600">
              İlan yayınlamanın ötesinde, mülkünüzü en doğru fiyatla en hızlı şekilde sonuca ulaştıran uçtan uca
              kurumsal sistem.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Bento 1: Data Valuation with Photography */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group relative min-h-[340px] overflow-hidden rounded-3xl bg-[#002F6D] p-8 text-white shadow-xl lg:col-span-7"
            >
              <img
                src={ASSETS.modernFacade}
                alt="Modern mimari ekspertiz analizi"
                loading="lazy"
                width={900}
                height={600}
                className="absolute inset-0 h-full w-full object-cover opacity-35 transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#040D1E]/95 via-[#002F6D]/85 to-[#002F6D]/45" />
              <div className="relative flex h-full flex-col justify-between gap-6">
                <div>
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FF9202]/20 text-[#FFA933] backdrop-blur-md">
                    <Sparkles className="h-6 w-6" />
                  </div>
                  <h3 className="font-display mt-5 max-w-lg text-2xl font-extrabold tracking-tight sm:text-3xl">
                    Veriye Dayalı Akıllı Ekspertiz &amp; Fiyatlandırma
                  </h3>
                  <p className="mt-3 max-w-lg text-sm leading-relaxed text-slate-200 sm:text-base">
                    Tahmine değil; Kırşehir'de son 90 günde gerçekleşen emsal satış verilerine, imar durumuna ve
                    bölgesel talep yoğunluğuna göre mülkünüzün gerçek değerini raporluyoruz.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-4">
                  <Link
                    to="/degerleme"
                    className="inline-flex h-12 items-center gap-2 rounded-xl bg-[#FF9202] px-6 text-sm font-bold text-white shadow-lg transition-colors hover:bg-[#E57F00]"
                  >
                    <span>Ücretsiz Ekspertiz Başlat</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <span className="rounded-lg border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
                    %98.2 Emsal Doğruluk Oranı
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Bento 2: 4K Drone & Live Tour */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.08 }}
              className="group relative min-h-[340px] overflow-hidden rounded-3xl bg-[#040D1E] p-8 text-white shadow-xl lg:col-span-5"
            >
              <img
                src={ASSETS.droneCity}
                alt="4K Drone çekimi ve canlı görüntülü mülk turu"
                loading="lazy"
                width={700}
                height={520}
                className="absolute inset-0 h-full w-full object-cover opacity-55 transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#040D1E] via-[#040D1E]/65 to-[#040D1E]/25" />
              <div className="relative flex h-full flex-col justify-between">
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 text-[#FFA933] backdrop-blur-md">
                    <Video className="h-6 w-6" />
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-red-500/90 px-3 py-1 text-[11px] font-bold tracking-wide text-white shadow-md">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-white" />
                    CANLI 4K TUR
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-2xl font-extrabold text-white">
                    4K Drone &amp; Canlı Görüntülü Mülk Turu
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-200">
                    Şehir dışından veya yurt dışından yatırım yapan müşterilerimiz için yüksek çözünürlüklü canlı
                    yayınla mülkü ve çevresini anlık gezdiriyoruz.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Bento 3: Safe Keys & Deed Handover */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.12 }}
              className="group relative min-h-[320px] overflow-hidden rounded-3xl bg-[#040D1E] p-8 text-white shadow-xl lg:col-span-5"
            >
              <img
                src={ASSETS.keysHandover}
                alt="Güvenli tapu ve anahtar teslimi"
                loading="lazy"
                width={700}
                height={520}
                className="absolute inset-0 h-full w-full object-cover opacity-50 transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#040D1E] via-[#040D1E]/70 to-[#040D1E]/25" />
              <div className="relative flex h-full flex-col justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/20 text-emerald-300 backdrop-blur-md">
                  <FileCheck2 className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-display text-2xl font-extrabold text-white">
                    Sıfır Riskli Tapu &amp; Anahtar Teslim
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-200">
                    WebTapu başvurusu, belediye rayiç bedel kontrolü, ipotek fekki ve 6 anlaşmalı banka kredi
                    sürecini imza anına kadar sizin adınıza yönetiyoruz.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Bento 4: Advisory Office */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.16 }}
              className="grid grid-cols-1 overflow-hidden rounded-3xl border border-slate-200/80 bg-slate-50 shadow-sm sm:grid-cols-12 lg:col-span-7"
            >
              <div className="flex flex-col justify-between p-8 sm:col-span-7">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#002F6D]/10 px-3 py-1 text-xs font-bold text-[#002F6D]">
                    <MapPin className="h-3.5 w-3.5 text-[#FF9202]" />
                    Ankara Caddesi No: 48/A
                  </span>
                  <h3 className="font-display mt-4 text-2xl font-extrabold text-[#0B162C]">
                    Merkez Danışmanlık Ofisimizde Tanışalım
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    Birebir portföy sunumları, kahveniz eşliğinde yatırım analizi ve şeffaf sözleşme yönetimi için
                    modern ofisimize davetlisiniz.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => openAppointmentModal(null)}
                  className="mt-6 inline-flex h-12 w-fit cursor-pointer items-center gap-2 rounded-xl bg-[#002F6D] px-6 text-sm font-bold text-white transition-colors hover:bg-[#00204C]"
                >
                  <Calendar className="h-4 w-4 text-[#FFA933]" />
                  <span>Ofis Randevusu Oluştur</span>
                </button>
              </div>
              <div className="relative min-h-[240px] sm:col-span-5">
                <img
                  src={ASSETS.office}
                  alt="Kırşehir Emlak danışmanlık ofisi"
                  loading="lazy"
                  width={560}
                  height={420}
                  className="h-full w-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* MORTGAGE & ROI SIMULATOR */}
      <section className="bg-architectural-grid bg-[#F8FAFC] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MortgageCalculator initialPrice={5950000} />
        </div>
      </section>

      {/* EXPERT ADVISORS PORTRAIT SHOWCASE */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#002F6D]/8 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#002F6D]">
                <Users className="h-3.5 w-3.5 text-[#FF9202]" />
                Uzman Kadromuz
              </span>
              <h2 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-[#0B162C] sm:text-4xl">
                Yatırımınızı Lisanslı Profesyonellere Emanet Edin
              </h2>
            </div>
            <Link
              to="/hakkimizda"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#002F6D] hover:text-[#FF9202]"
            >
              <span>Tüm Ekibi &amp; Yetki Belgelerini Gör</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-3">
            {ADVISORS.map((advisor, idx) => (
              <motion.div
                key={advisor.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                whileHover={{ y: -4 }}
                className="group overflow-hidden rounded-3xl border border-slate-200/80 bg-[#F8FAFC] shadow-sm transition-shadow hover:shadow-xl"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-slate-200">
                  <img
                    src={advisor.avatar}
                    alt={advisor.name}
                    loading="lazy"
                    width={600}
                    height={450}
                    className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#040D1E]/85 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between">
                    <div>
                      <h3 className="font-display text-xl font-extrabold text-white">{advisor.name}</h3>
                      <p className="text-xs font-semibold text-[#FFA933]">{advisor.role}</p>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-500/20 px-2.5 py-1 text-[11px] font-bold text-emerald-200 backdrop-blur-md">
                      <BadgeCheck className="h-3.5 w-3.5" />
                      {advisor.experience}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <p className="text-sm leading-relaxed text-slate-600">{advisor.specialty}</p>
                  <div className="mt-5 flex items-center justify-between border-t border-slate-200/70 pt-4">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                        İşlem Başarısı
                      </p>
                      <p className="font-display text-sm font-extrabold text-[#002F6D]">{advisor.salesVolume}</p>
                    </div>
                    <a
                      href={`tel:${advisor.phone.replace(/\s+/g, "")}`}
                      className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-white px-3.5 text-xs font-bold text-[#002F6D] shadow-sm ring-1 ring-slate-200 transition-colors hover:bg-[#FF9202] hover:text-white hover:ring-[#FF9202]"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      <span>Ara</span>
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS WITH PROPERTY VISUALS */}
      <section className="bg-[#F8FAFC] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-emerald-700">
                <Star className="h-3.5 w-3.5 fill-emerald-500 text-emerald-500" />
                Müşteri Deneyimleri
              </span>
              <h2 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-[#0B162C] sm:text-4xl">
                Güvenle Tamamlanan Yüzlerce Hikaye
              </h2>
            </div>
            <div className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-2.5 shadow-sm">
              <div className="flex text-[#FF9202]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <span className="text-sm font-bold text-[#0B162C] tabular-nums">4.9 / 5</span>
              <span className="text-xs text-slate-500">(214 Doğrulanmış Yorum)</span>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-3">
            {TESTIMONIALS.map((item, idx) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className="flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm"
              >
                <div className="relative h-36 overflow-hidden">
                  <img
                    src={item.propertyImage}
                    alt={item.propertyLabel}
                    loading="lazy"
                    width={520}
                    height={220}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#040D1E]/80 to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-white">{item.propertyLabel}</span>
                    <span className="rounded-lg bg-[#FF9202] px-2.5 py-1 text-[11px] font-bold text-white shadow-sm">
                      {item.metric}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex text-[#FF9202]">
                      {[...Array(item.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <p className="mt-3.5 text-sm leading-relaxed text-slate-700">“{item.quote}”</p>
                  </div>
                  <div className="mt-6 border-t border-slate-100 pt-4">
                    <p className="font-display text-sm font-bold text-[#0B162C]">{item.name}</p>
                    <p className="text-xs text-slate-500">{item.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#002F6D]/8 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#002F6D]">
              Sıkça Sorulan Sorular
            </span>
            <h2 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-[#0B162C]">
              Aklınızdaki Tüm Sorulara Şeffaf Yanıtlar
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Alım, satım, kiralama veya ekspertiz süreçleriyle ilgili farklı bir sorunuz varsa danışmanlarımız bir
              telefon uzağınızda.
            </p>
            <div className="mt-8 overflow-hidden rounded-3xl border border-slate-200/80 bg-slate-50">
              <img
                src={ASSETS.interiorTerrace}
                alt="Modern iç mekan yaşam alanı"
                loading="lazy"
                width={640}
                height={360}
                className="h-44 w-full object-cover"
              />
              <div className="p-6">
                <p className="font-display text-lg font-extrabold text-[#0B162C]">
                  Birebir Yatırım Danışmanlığı Alın
                </p>
                <p className="mt-1.5 text-sm text-slate-600">
                  Bütçenize ve hedefinize en uygun portföy dışı fırsatları ücretsiz analiz edelim.
                </p>
                <button
                  type="button"
                  onClick={() => openAppointmentModal(null)}
                  className="mt-4 inline-flex h-11 cursor-pointer items-center gap-2 rounded-xl bg-[#002F6D] px-5 text-sm font-bold text-white transition-colors hover:bg-[#00204C]"
                >
                  <Calendar className="h-4 w-4 text-[#FFA933]" />
                  <span>Hemen Randevu Al</span>
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-3 lg:col-span-7">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="overflow-hidden rounded-2xl border border-slate-200/80 bg-[#F8FAFC] transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="font-display text-base font-bold text-[#0B162C]">{item.q}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#002F6D] transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[#FF9202]" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-slate-200/60 bg-white px-6 pb-5 pt-4 text-sm leading-relaxed text-slate-600">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FULL-BLEED CINEMATIC FINAL CTA BANNER */}
      <section className="relative overflow-hidden bg-[#040D1E] py-20 text-white lg:py-28">
        <img
          src={ASSETS.ctaSkyline}
          alt="Lüks modern mimari gayrimenkul"
          loading="lazy"
          width={1600}
          height={900}
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#040D1E]/95 via-[#002F6D]/80 to-[#040D1E]/85" />
        <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FF9202]/40 bg-[#FF9202]/20 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#FFA933] backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5" />
            Ücretsiz Ekspertiz &amp; Hızlı Satış
          </span>
          <h2 className="font-display mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Mülkünüzü Değerinde ve En Hızlı Şekilde Satın
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
            4K mimari fotoğrafçılık, drone çekimi, doğrulanmış alıcı havuzumuza özel sunum ve sıfır riskli tapu
            operasyonuyla ortalama 14 günde sonuca ulaşın.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/degerleme"
              className="inline-flex h-13 items-center gap-2 rounded-2xl bg-[#FF9202] px-8 text-sm font-bold text-white shadow-[0_12px_32px_rgba(255,146,2,0.4)] transition-all hover:bg-[#E57F00]"
            >
              <span>Ücretsiz Değerleme Başlat</span>
              <ArrowRight className="h-4.5 w-4.5" />
            </Link>
            <button
              type="button"
              onClick={() => openAppointmentModal(null)}
              className="inline-flex h-13 cursor-pointer items-center gap-2 rounded-2xl border border-white/25 bg-white/10 px-8 text-sm font-bold text-white backdrop-blur-md transition-colors hover:bg-white/20"
            >
              <Calendar className="h-4.5 w-4.5 text-[#FFA933]" />
              <span>Danışman Randevusu Al</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
