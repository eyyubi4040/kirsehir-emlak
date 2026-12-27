import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, BedDouble, Calendar, Heart, Layers, MapPin, Maximize2, TrendingUp } from "lucide-react";
import { formatTRY, type Property } from "../data/properties";
import { useAppContext } from "../context/FavoritesContext";

interface PropertyCardProps {
  property: Property;
  index?: number;
}

export function PropertyCard({ property, index = 0 }: PropertyCardProps) {
  const { isFavorite, toggleFavorite, openAppointmentModal } = useAppContext();
  const fav = isFavorite(property.id);

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.24), ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -4 }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_6px_24px_rgba(0,47,109,0.05)] transition-shadow duration-300 hover:border-[#002F6D]/25 hover:shadow-[0_20px_50px_rgba(0,47,109,0.12)]"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
        <Link to={`/ilan/${property.slug}`} className="block h-full w-full">
          <img
            src={property.coverImage}
            alt={property.title}
            loading="lazy"
            width={640}
            height={480}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040D1E]/75 via-[#040D1E]/10 to-transparent" />
        </Link>

        <div className="absolute left-3.5 top-3.5 flex flex-wrap items-center gap-2">
          <span
            className={`rounded-lg px-2.5 py-1 text-xs font-bold tracking-wide shadow-sm ${
              property.type === "Satılık" ? "bg-[#002F6D] text-white" : "bg-[#FF9202] text-white"
            }`}
          >
            {property.type}
          </span>
          <span className="rounded-lg border border-white/20 bg-[#040D1E]/65 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-md">
            {property.category}
          </span>
          {property.badge && (
            <span className="rounded-lg bg-white/95 px-2.5 py-1 text-xs font-bold text-[#002F6D] shadow-sm">
              {property.badge}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => toggleFavorite(property.id)}
          aria-label={fav ? "Favorilerden çıkar" : "Favorilere ekle"}
          aria-pressed={fav}
          className="absolute right-3.5 top-3.5 flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-white/25 bg-[#040D1E]/55 text-white backdrop-blur-md transition-all hover:scale-105 hover:bg-white hover:text-[#002F6D]"
        >
          <Heart className={`h-4.5 w-4.5 transition-colors ${fav ? "fill-[#FF9202] text-[#FF9202]" : ""}`} />
        </button>

        <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-end justify-between gap-2">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-white/75">
              İlan No: {property.code}
            </p>
            <p className="font-display text-2xl font-extrabold tracking-tight text-white tabular-nums">
              {formatTRY(property.price)}
              {property.type === "Kiralık" && <span className="text-sm font-medium text-white/80"> / ay</span>}
            </p>
          </div>
          {property.roiEstimate && (
            <span className="inline-flex items-center gap-1 rounded-lg border border-emerald-400/30 bg-emerald-500/20 px-2.5 py-1 text-[11px] font-semibold text-emerald-200 backdrop-blur-md">
              <TrendingUp className="h-3 w-3" />
              {property.roiEstimate}
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-[#FF9202]">
          <MapPin className="h-3.5 w-3.5 shrink-0" />
          <span>
            {property.neighborhood}, {property.city}
          </span>
        </div>

        <Link to={`/ilan/${property.slug}`} className="mt-2 block">
          <h3 className="font-display line-clamp-2 text-lg font-bold leading-snug text-[#0B162C] transition-colors group-hover:text-[#002F6D]">
            {property.title}
          </h3>
        </Link>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600">{property.subtitle}</p>

        <div className="mt-5 grid grid-cols-3 gap-2 rounded-xl border border-slate-100 bg-slate-50/90 p-3 text-xs">
          <div className="flex flex-col gap-0.5">
            <span className="flex items-center gap-1 text-slate-500">
              <Maximize2 className="h-3.5 w-3.5 text-[#002F6D]" />
              Alan
            </span>
            <strong className="font-semibold text-[#0B162C] tabular-nums">{property.grossArea} m²</strong>
          </div>
          <div className="flex flex-col gap-0.5 border-x border-slate-200/70 px-2">
            <span className="flex items-center gap-1 text-slate-500">
              <BedDouble className="h-3.5 w-3.5 text-[#002F6D]" />
              Plan
            </span>
            <strong className="truncate font-semibold text-[#0B162C]">{property.rooms}</strong>
          </div>
          <div className="flex flex-col gap-0.5 pl-1">
            <span className="flex items-center gap-1 text-slate-500">
              <Layers className="h-3.5 w-3.5 text-[#002F6D]" />
              Konum
            </span>
            <strong className="truncate font-semibold text-[#0B162C]">{property.floor.split(" ")[0]}</strong>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3.5">
          <div className="flex items-center gap-2.5">
            <img
              src={property.advisor.avatar}
              alt={property.advisor.name}
              loading="lazy"
              width={32}
              height={32}
              className="h-8 w-8 rounded-full object-cover object-top ring-2 ring-slate-100"
            />
            <div className="min-w-0">
              <p className="truncate text-xs font-bold text-[#0B162C]">{property.advisor.name}</p>
              <p className="truncate text-[11px] text-slate-500">Lisanslı Danışman</p>
            </div>
          </div>
          <span className="text-[11px] font-semibold text-slate-400 tabular-nums">
            {formatTRY(property.pricePerSqm)}/m²
          </span>
        </div>

        <div className="mt-4 flex items-center gap-2.5">
          <Link
            to={`/ilan/${property.slug}`}
            className="flex h-11 flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#002F6D] px-4 text-sm font-bold text-white transition-colors hover:bg-[#00204C]"
          >
            <span>İlanı İncele</span>
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
          <button
            type="button"
            onClick={() => openAppointmentModal(property)}
            className="flex h-11 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 text-sm font-semibold text-[#002F6D] transition-colors hover:border-[#FF9202] hover:bg-[#FF9202]/8 hover:text-[#E57F00]"
            title="Yerinde İnceleme Randevusu Al"
          >
            <Calendar className="h-4 w-4" />
            <span className="hidden sm:inline">Randevu</span>
          </button>
        </div>
      </div>
    </motion.article>
  );
}
