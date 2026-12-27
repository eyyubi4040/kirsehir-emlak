import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Award, BadgeCheck, Building2, Compass, ShieldCheck, Target, Users } from "lucide-react";
import { ASSETS } from "../config/assets";
import { ADVISORS } from "../data/properties";
import { useAppContext } from "../context/FavoritesContext";

export function AboutPage() {
  const { openAppointmentModal } = useAppContext();

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-24 pt-28 sm:pt-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* HERO INTRO */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#002F6D]/8 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#002F6D]">
              <Compass className="h-3.5 w-3.5 text-[#FF9202]" />
              Kurumsal Kimlik
            </span>
            <h1 className="font-display mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#0B162C] sm:text-5xl">
              Kırşehir'de Gayrimenkule <span className="text-[#002F6D]">Şeffaf ve Bilimsel</span> Yaklaşım
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-600">
              Kırşehir Emlak olarak, şehirdeki gayrimenkul danışmanlığını kulaktan dolma fiyatlardan çıkarıp veriye,
              hukuki güvenceye ve üst düzey müşteri deneyimine taşıyoruz. Her işlemde hem alıcının hem satıcının
              haklarını koruyan dengeli bir temsil modeli uyguluyoruz.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/portfoy"
                className="inline-flex h-12 items-center gap-2 rounded-xl bg-[#002F6D] px-6 text-sm font-bold text-white transition-colors hover:bg-[#00204C]"
              >
                <span>Portföyümüzü İncele</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <button
                type="button"
                onClick={() => openAppointmentModal(null)}
                className="inline-flex h-12 cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 text-sm font-bold text-[#002F6D] hover:border-[#FF9202] hover:text-[#E57F00]"
              >
                <span>Ofisimizde Tanışalım</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-3 shadow-xl">
              <img
                src={ASSETS.office}
                alt="Kırşehir Emlak danışmanlık ofisi"
                width={800}
                height={600}
                className="aspect-[4/3] w-full rounded-2xl object-cover"
              />
              <div className="mt-3 grid grid-cols-3 gap-3 rounded-2xl bg-[#040D1E] p-4 text-center text-white">
                <div>
                  <p className="font-display text-xl font-extrabold text-[#FFA933] tabular-nums">12+ Yıl</p>
                  <p className="text-[11px] text-slate-300">Sektör Deneyimi</p>
                </div>
                <div className="border-x border-white/10">
                  <p className="font-display text-xl font-extrabold text-white tabular-nums">920+</p>
                  <p className="text-[11px] text-slate-300">Başarılı Devir</p>
                </div>
                <div>
                  <p className="font-display text-xl font-extrabold text-emerald-400 tabular-nums">%99.4</p>
                  <p className="text-[11px] text-slate-300">Memnuniyet</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CORE PILLARS */}
        <div className="mt-20 grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            {
              icon: ShieldCheck,
              title: "Tam Yetkili & Hukuki Güvence",
              desc: "Ticaret Bakanlığı Taşınmaz Ticareti Yetki Belgesi ve EİDS onaylı portföylerle sıfır sürprizli tapu süreçleri.",
            },
            {
              icon: Target,
              title: "Gerçekçi Ekspertiz Modeli",
              desc: "Kırşehir mahalle emsalleri, imar verileri ve amortisman hesaplarıyla abartısız, hızla sonuç alan fiyatlama.",
            },
            {
              icon: Building2,
              title: "Yeni Nesil Dijital Pazarlama",
              desc: "4K mimari fotoğrafçılık, drone çekimi, hedefli dijital reklamlar ve hazır yatırımcı veritabanı.",
            },
          ].map((pillar, i) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="rounded-3xl border border-slate-200/80 bg-white p-7 shadow-sm"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#002F6D]/10 text-[#002F6D]">
                  <Icon className="h-6 w-6" />
                </div>
                <h2 className="font-display mt-5 text-xl font-extrabold text-[#0B162C]">{pillar.title}</h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{pillar.desc}</p>
              </motion.div>
            );
          })}
        </div>

        {/* TEAM */}
        <section className="mt-24">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FF9202]/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#E57F00]">
                <Users className="h-3.5 w-3.5" />
                Uzman Kadromuz
              </span>
              <h2 className="font-display mt-3 text-3xl font-extrabold text-[#0B162C]">
                Lisanslı Gayrimenkul Danışmanlarımız
              </h2>
            </div>
            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600">
              <Award className="h-4.5 w-4.5 text-[#FF9202]" />
              MYK Seviye 5 Sorumlu Emlak Danışmanları
            </span>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-3">
            {ADVISORS.map((advisor) => (
              <div
                key={advisor.name}
                className="group overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm transition-shadow hover:shadow-xl"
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
                  <div className="absolute bottom-4 left-5 right-5">
                    <h3 className="font-display text-xl font-extrabold text-white">{advisor.name}</h3>
                    <p className="text-xs font-semibold text-[#FFA933]">{advisor.role}</p>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-sm leading-relaxed text-slate-600">{advisor.specialty}</p>
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4 text-xs font-semibold">
                    <span className="text-[#002F6D]">{advisor.salesVolume}</span>
                    <span className="inline-flex items-center gap-1 text-emerald-700">
                      <BadgeCheck className="h-3.5 w-3.5" />
                      {advisor.licenseNo}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
