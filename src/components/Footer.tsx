import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, BadgeCheck, Clock, Lock, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { ASSETS } from "../config/assets";

export function Footer() {
  const year = new Date().getFullYear();
  const { pathname } = useLocation();

  const handleHomeClick = () => {
    if (pathname === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className="relative overflow-hidden bg-[#040D1E] text-slate-300">
      <div
        className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-[#FF9202]/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 left-0 h-80 w-80 rounded-full bg-[#002F6D]/30 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-12 pt-20 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 border-b border-white/10 pb-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link to="/" onClick={handleHomeClick} className="inline-block">
              <img
                src={ASSETS.logoLight}
                alt="Kırşehir Emlak"
                loading="lazy"
                width={180}
                height={90}
                className="h-12 w-auto object-contain"
              />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-400">
              Kırşehir'in veriye dayalı, şeffaf ve yeni nesil gayrimenkul danışmanlık ofisi. Seçkin konut,
              müstakil villa, ticari mülk ve imarlı arsa yatırımlarında güvenli çözüm ortağınız.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200">
                <ShieldCheck className="h-3.5 w-3.5 text-[#FF9202]" />
                TTBS Yetki No: 4000184
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200">
                <BadgeCheck className="h-3.5 w-3.5 text-emerald-400" />
                EİDS Doğrulanmış Portföy
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
            <div>
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">Portföy</h3>
              <ul className="mt-4 space-y-3 text-sm">
                <li>
                  <Link to="/portfoy?tip=Satılık" className="transition-colors hover:text-[#FF9202]">
                    Satılık Gayrimenkuller
                  </Link>
                </li>
                <li>
                  <Link to="/portfoy?tip=Kiralık" className="transition-colors hover:text-[#FF9202]">
                    Kiralık Daire &amp; Ofis
                  </Link>
                </li>
                <li>
                  <Link to="/portfoy?kategori=Villa" className="transition-colors hover:text-[#FF9202]">
                    Müstakil Villalar
                  </Link>
                </li>
                <li>
                  <Link to="/portfoy?kategori=Ticari" className="transition-colors hover:text-[#FF9202]">
                    Ticari Dükkan &amp; Ofisler
                  </Link>
                </li>
                <li>
                  <Link to="/portfoy?kategori=Arsa" className="transition-colors hover:text-[#FF9202]">
                    İmarlı Yatırım Arsaları
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">Kurumsal</h3>
              <ul className="mt-4 space-y-3 text-sm">
                <li>
                  <Link to="/degerleme" className="inline-flex items-center gap-1 transition-colors hover:text-[#FF9202]">
                    <span>Akıllı Ekspertiz</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </li>
                <li>
                  <Link to="/hakkimizda" className="transition-colors hover:text-[#FF9202]">
                    Hakkımızda &amp; Ekibimiz
                  </Link>
                </li>
                <li>
                  <Link to="/iletisim" className="transition-colors hover:text-[#FF9202]">
                    Merkez Ofis &amp; Ulaşım
                  </Link>
                </li>
                <li>
                  <Link to="/portfoy?favoriler=1" className="transition-colors hover:text-[#FF9202]">
                    Favori Listem
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">Merkez Ofis</h3>
              <ul className="mt-4 space-y-3.5 text-sm">
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FF9202]" />
                  <span>Ankara Caddesi No: 48/A, Yenice Mah. Merkez / Kırşehir</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-[#FF9202]" />
                  <a href="tel:+905424044040" className="tabular-nums hover:text-white">
                    +90 542 404 40 40
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-[#FF9202]" />
                  <a href="mailto:bilgi@kirsehiremlak.com.tr" className="hover:text-white">
                    bilgi@kirsehiremlak.com.tr
                  </a>
                </li>
                <li className="flex items-center gap-2.5 text-slate-400">
                  <Clock className="h-4 w-4 shrink-0 text-[#FF9202]" />
                  <span>Pzt – Cmt: 09:00 – 19:00</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 text-xs text-slate-500 sm:flex-row">
          <p>© {year} Kırşehir Emlak Gayrimenkul &amp; Yatırım Danışmanlığı. Tüm hakları saklıdır.</p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/admin"
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3.5 text-xs font-semibold text-slate-300 transition-colors hover:border-[#FF9202]/50 hover:bg-[#FF9202]/15 hover:text-white"
            >
              <Lock className="h-3.5 w-3.5 text-[#FFA933]" aria-hidden="true" />
              <span>Yönetici Paneli</span>
            </Link>

            <a
              href="https://eycodex.com"
              target="_blank"
              rel="noopener noreferrer"
              title="EyCodex — Web Tasarım, Yazılım & Dijital Çözümler"
              className="group inline-flex shrink-0 items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 text-slate-300 backdrop-blur-md transition-all hover:border-sky-400/45 hover:bg-white/[0.08] hover:text-white"
            >
              <span className="text-[11px] font-medium tracking-wide text-slate-400 group-hover:text-slate-200">
                Tasarım &amp; Yazılım:
              </span>
              <img
                src={ASSETS.eycodexLogo}
                alt="EyCodex"
                width={96}
                height={22}
                loading="lazy"
                decoding="async"
                className="h-4.5 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
              <ArrowUpRight className="h-3.5 w-3.5 text-sky-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
