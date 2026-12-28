import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Building2, Calendar, Heart, Menu, Phone, Sparkles, X } from "lucide-react";
import { ASSETS } from "../config/assets";
import { useAppContext } from "../context/FavoritesContext";

const NAV_LINKS = [
  { to: "/", label: "Ana Sayfa" },
  { to: "/portfoy", label: "Portföy" },
  { to: "/degerleme", label: "Akıllı Değerleme" },
  { to: "/hakkimizda", label: "Kurumsal" },
  { to: "/iletisim", label: "İletişim" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();
  const { favorites, openAppointmentModal } = useAppContext();

  const isHeroRoute = pathname === "/";
  const useLightHeader = isHeroRoute && !scrolled && !mobileOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const handleNavClick = (targetPath: string) => {
    setMobileOpen(false);
    const cleanTarget = targetPath.split("?")[0];
    if (pathname === cleanTarget) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        useLightHeader
          ? "bg-transparent py-5"
          : "border-b border-slate-200/80 bg-white/90 py-3 shadow-[0_8px_30px_rgba(0,47,109,0.06)] backdrop-blur-xl"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          onClick={() => handleNavClick("/")}
          className="group flex shrink-0 items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF9202] focus-visible:ring-offset-2 rounded-lg"
          aria-label="Kırşehir Emlak Ana Sayfa"
        >
          <img
            src={useLightHeader ? ASSETS.logoLight : ASSETS.logo}
            alt="Kırşehir Emlak"
            width={168}
            height={84}
            className="h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03] sm:h-11"
          />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Ana Navigasyon">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              onClick={() => handleNavClick(item.to)}
              className={({ isActive }) =>
                `relative rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
                  useLightHeader
                    ? isActive
                      ? "bg-white/15 text-white"
                      : "text-white/85 hover:bg-white/10 hover:text-white"
                    : isActive
                    ? "bg-[#002F6D]/8 text-[#002F6D]"
                    : "text-slate-600 hover:bg-slate-100 hover:text-[#002F6D]"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            to="/portfoy?favoriler=1"
            className={`relative flex h-11 w-11 items-center justify-center rounded-xl border transition-all ${
              useLightHeader
                ? "border-white/20 bg-white/10 text-white hover:bg-white/20"
                : "border-slate-200 bg-slate-50 text-[#002F6D] hover:border-[#002F6D]/30 hover:bg-white"
            }`}
            aria-label={`Favori ilanlar (${favorites.length})`}
            title="Favori İlanlarım"
          >
            <Heart className={`h-4.5 w-4.5 ${favorites.length > 0 ? "fill-[#FF9202] text-[#FF9202]" : ""}`} />
            {favorites.length > 0 && (
              <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#FF9202] px-1 text-[11px] font-bold text-white shadow-sm tabular-nums">
                {favorites.length}
              </span>
            )}
          </Link>

          <a
            href="tel:+905424044040"
            className={`flex h-11 items-center gap-2 rounded-xl border px-3.5 text-sm font-semibold transition-all tabular-nums ${
              useLightHeader
                ? "border-white/20 bg-white/10 text-white hover:bg-white/20"
                : "border-slate-200 bg-white text-[#002F6D] hover:border-[#002F6D]/30 hover:bg-slate-50"
            }`}
          >
            <Phone className="h-4 w-4 text-[#FF9202]" />
            <span>0542 404 40 40</span>
          </a>

          <motion.button
            type="button"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            onClick={() => openAppointmentModal(null)}
            className="flex h-11 cursor-pointer items-center gap-2 rounded-xl bg-[#FF9202] px-5 text-sm font-bold text-white shadow-[0_8px_24px_rgba(255,146,2,0.32)] transition-colors hover:bg-[#E57F00]"
          >
            <Calendar className="h-4 w-4" />
            <span>Randevu Al</span>
          </motion.button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <Link
            to="/portfoy?favoriler=1"
            onClick={() => handleNavClick("/portfoy?favoriler=1")}
            className={`relative flex h-11 w-11 items-center justify-center rounded-xl border ${
              useLightHeader
                ? "border-white/20 bg-white/10 text-white"
                : "border-slate-200 bg-slate-50 text-[#002F6D]"
            }`}
            aria-label="Favorilerim"
          >
            <Heart className={`h-4.5 w-4.5 ${favorites.length > 0 ? "fill-[#FF9202] text-[#FF9202]" : ""}`} />
            {favorites.length > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#FF9202] px-1 text-[10px] font-bold text-white">
                {favorites.length}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border transition-colors ${
              useLightHeader
                ? "border-white/25 bg-white/10 text-white"
                : "border-slate-200 bg-white text-[#002F6D]"
            }`}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Menüyü kapat" : "Menüyü aç"}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-slate-200 bg-white lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 sm:px-6">
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === "/"}
                  onClick={() => handleNavClick(item.to)}
                  className={({ isActive }) =>
                    `flex items-center justify-between rounded-xl px-4 py-3 text-base font-semibold ${
                      isActive ? "bg-[#002F6D] text-white" : "text-slate-700 hover:bg-slate-100"
                    }`
                  }
                >
                  <span>{item.label}</span>
                  <Building2 className="h-4 w-4 opacity-40" />
                </NavLink>
              ))}

              <div className="mt-3 grid grid-cols-1 gap-2 border-t border-slate-100 pt-4 sm:grid-cols-2">
                <Link
                  to="/degerleme"
                  onClick={() => handleNavClick("/degerleme")}
                  className="flex h-12 items-center justify-center gap-2 rounded-xl border border-[#002F6D]/20 bg-[#002F6D]/5 text-sm font-bold text-[#002F6D]"
                >
                  <Sparkles className="h-4 w-4 text-[#FF9202]" />
                  <span>Ücretsiz Değerleme</span>
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openAppointmentModal(null);
                  }}
                  className="flex h-12 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#FF9202] text-sm font-bold text-white shadow-md"
                >
                  <Calendar className="h-4 w-4" />
                  <span>Danışman Randevusu</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
