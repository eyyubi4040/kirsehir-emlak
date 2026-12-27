import { useId, useMemo, useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Building2,
  CheckCircle2,
  MapPin,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { formatTRY, KIRSEHIR_DISTRICTS } from "../data/properties";

const TYPES = ["Daire / Rezidans", "Müstakil Villa", "Ticari / Dükkan", "İmarlı Arsa"];

export function ValuationPage() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [submitted, setSubmitted] = useState(false);

  const [propType, setPropType] = useState(TYPES[0]);
  const [district, setDistrict] = useState(KIRSEHIR_DISTRICTS[0].name);
  const [area, setArea] = useState(165);
  const [rooms, setRooms] = useState("3+1");
  const [age, setAge] = useState("0-3 Yıl");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const nameErrId = useId();
  const phoneErrId = useId();

  const estimate = useMemo(() => {
    const distObj = KIRSEHIR_DISTRICTS.find((d) => d.name === district) || KIRSEHIR_DISTRICTS[0];
    let basePerSqm = distObj.avgSqmPrice;

    if (propType === "Müstakil Villa") basePerSqm *= 1.18;
    else if (propType === "Ticari / Dükkan") basePerSqm *= 1.32;
    else if (propType === "İmarlı Arsa") basePerSqm *= 0.28;

    if (age === "0-3 Yıl") basePerSqm *= 1.08;
    else if (age === "11+ Yıl") basePerSqm *= 0.84;

    const mid = Math.round((basePerSqm * area) / 50000) * 50000;
    const min = Math.round((mid * 0.93) / 50000) * 50000;
    const max = Math.round((mid * 1.08) / 50000) * 50000;
    return { min, mid, max, perSqm: Math.round(basePerSqm), change: distObj.yearlyChange };
  }, [propType, district, area, age]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!e.currentTarget.checkValidity()) {
      e.currentTarget.reportValidity();
      return;
    }
    try {
      await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "degerleme",
          name,
          phone,
          subject: `${district} • ${propType}`,
          details: `${area} m² • ${rooms} • ${age} | Tahmini Band: ${formatTRY(estimate.min)} – ${formatTRY(estimate.max)}`,
        }),
      });
    } catch {
      // ignore offline
    }
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-24 pt-28 sm:pt-32">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FF9202]/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#E57F00]">
            <Sparkles className="h-3.5 w-3.5" />
            Ücretsiz Akıllı Ekspertiz
          </span>
          <h1 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-[#0B162C] sm:text-5xl">
            Mülkünüzün Gerçek Piyasa Değerini{" "}
            <span className="text-[#002F6D]">2 Dakikada</span> Öğrenin
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-base text-slate-600">
            Kırşehir mahalle bazlı emsal verileriyle anlık değer aralığınızı görün, dilerseniz lisanslı uzmanımızla
            ücretsiz yerinde ekspertiz planlayın.
          </p>
        </div>

        {/* PROGRESS BAR */}
        <div className="mx-auto mt-10 max-w-xl">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500">
            <span className={step >= 1 ? "text-[#002F6D]" : ""}>1. Konum &amp; Tür</span>
            <span className={step >= 2 ? "text-[#002F6D]" : ""}>2. Fiziksel Özellikler</span>
            <span className={step >= 3 ? "text-[#002F6D]" : ""}>3. Değerleme Raporu</span>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-200">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-[#002F6D] to-[#FF9202]"
              animate={{ width: `${(step / 3) * 100}%` }}
              transition={{ type: "spring", stiffness: 250, damping: 28 }}
            />
          </div>
        </div>

        <div className="mt-8 overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-[0_20px_60px_rgba(0,47,109,0.08)]">
          {submitted ? (
            <div className="p-8 text-center sm:p-12">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
                <CheckCircle2 className="h-9 w-9" />
              </div>
              <h2 className="font-display mt-4 text-2xl font-extrabold text-[#0B162C] sm:text-3xl">
                Ön Değerleme Raporunuz Hazır!
              </h2>
              <p className="mx-auto mt-2 max-w-lg text-sm text-slate-600">
                Sayın <strong className="text-[#002F6D]">{name}</strong>, seçtiğiniz{" "}
                <strong>{district}</strong> bölgesindeki <strong>{area} m² {propType}</strong> için güncel piyasa
                analizimiz:
              </p>

              <div className="mx-auto mt-8 max-w-xl rounded-3xl bg-[#040D1E] p-7 text-white shadow-xl">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Tahmini Piyasa Değer Aralığı
                </p>
                <p className="font-display mt-2 text-3xl font-extrabold text-[#FFA933] tabular-nums sm:text-4xl">
                  {formatTRY(estimate.min)} – {formatTRY(estimate.max)}
                </p>
                <div className="mt-5 grid grid-cols-2 gap-3 border-t border-white/10 pt-4 text-left text-xs">
                  <div className="rounded-xl bg-white/5 p-3">
                    <span className="text-slate-400">Bölge Birim Ort.</span>
                    <p className="mt-1 font-display text-base font-bold text-white tabular-nums">
                      {formatTRY(estimate.perSqm)} / m²
                    </p>
                  </div>
                  <div className="rounded-xl bg-white/5 p-3">
                    <span className="text-slate-400">Yıllık Bölge Primi</span>
                    <p className="mt-1 inline-flex items-center gap-1 font-display text-base font-bold text-emerald-400">
                      <TrendingUp className="h-4 w-4" />
                      {estimate.change}
                    </p>
                  </div>
                </div>
              </div>

              <p className="mx-auto mt-6 max-w-md text-xs leading-relaxed text-slate-500">
                Lisanslı değerleme uzmanımız kesin ekspertiz ve hızlı satış planı için <strong>{phone}</strong>{" "}
                numarasından sizinle iletişime geçecektir.
              </p>

              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setStep(1);
                }}
                className="mt-6 inline-flex h-11 cursor-pointer items-center gap-2 rounded-xl border border-slate-200 px-6 text-sm font-bold text-[#002F6D] hover:bg-slate-50"
              >
                Yeni Hesaplama Yap
              </button>
            </div>
          ) : (
            <div className="p-6 sm:p-10">
              {step === 1 && (
                <div className="space-y-8">
                  <div>
                    <h2 className="font-display text-xl font-extrabold text-[#0B162C]">
                      Gayrimenkul türünü seçin
                    </h2>
                    <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {TYPES.map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setPropType(t)}
                          className={`flex h-16 cursor-pointer items-center justify-between rounded-2xl border px-5 text-left font-bold transition-all ${
                            propType === t
                              ? "border-[#002F6D] bg-[#002F6D] text-white shadow-md"
                              : "border-slate-200 bg-slate-50/70 text-[#0B162C] hover:border-[#002F6D]/40"
                          }`}
                        >
                          <span className="flex items-center gap-3">
                            <Building2 className={`h-5 w-5 ${propType === t ? "text-[#FFA933]" : "text-[#002F6D]"}`} />
                            <span>{t}</span>
                          </span>
                          {propType === t && <BadgeCheck className="h-5 w-5 text-[#FFA933]" />}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h2 className="font-display text-xl font-extrabold text-[#0B162C]">
                      Kırşehir mahalle / bölge seçin
                    </h2>
                    <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                      {KIRSEHIR_DISTRICTS.map((d) => (
                        <button
                          key={d.name}
                          type="button"
                          onClick={() => setDistrict(d.name)}
                          className={`flex cursor-pointer flex-col items-start rounded-2xl border p-4 text-left transition-all ${
                            district === d.name
                              ? "border-[#FF9202] bg-[#FF9202]/8 ring-2 ring-[#FF9202]/25"
                              : "border-slate-200 bg-white hover:border-slate-300"
                          }`}
                        >
                          <span className="flex items-center gap-1.5 text-sm font-bold text-[#0B162C]">
                            <MapPin className="h-4 w-4 text-[#FF9202]" />
                            {d.name}
                          </span>
                          <span className="mt-1 text-xs font-semibold text-emerald-700">
                            Yıllık {d.yearlyChange}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex justify-end border-t border-slate-100 pt-6">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="inline-flex h-12 cursor-pointer items-center gap-2 rounded-xl bg-[#002F6D] px-7 text-sm font-bold text-white transition-colors hover:bg-[#00204C]"
                    >
                      <span>Devam Et</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-8">
                  <div>
                    <div className="mb-2 flex items-center justify-between">
                      <label htmlFor="val-area" className="font-display text-lg font-extrabold text-[#0B162C]">
                        Brüt Alan (m²)
                      </label>
                      <span className="rounded-xl bg-[#002F6D]/10 px-4 py-1.5 font-display text-lg font-extrabold text-[#002F6D] tabular-nums">
                        {area} m²
                      </span>
                    </div>
                    <input
                      id="val-area"
                      type="range"
                      min={50}
                      max={1000}
                      step={5}
                      value={area}
                      onChange={(e) => setArea(Number(e.target.value))}
                      className="h-2.5 w-full cursor-pointer appearance-none rounded-full bg-slate-200 accent-[#FF9202]"
                    />
                    <div className="mt-1 flex justify-between text-xs text-slate-400 tabular-nums">
                      <span>50 m²</span>
                      <span>500 m²</span>
                      <span>1000 m²</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <span className="mb-2.5 block text-sm font-bold text-[#0B162C]">Oda / Plan Tipi</span>
                      <div className="grid grid-cols-3 gap-2">
                        {["1+1", "2+1", "3+1", "4+1", "5+1+", "Ticari/Arsa"].map((r) => (
                          <button
                            key={r}
                            type="button"
                            onClick={() => setRooms(r)}
                            className={`h-11 cursor-pointer rounded-xl border text-xs font-bold transition-all ${
                              rooms === r
                                ? "border-[#002F6D] bg-[#002F6D] text-white"
                                : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300"
                            }`}
                          >
                            {r}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className="mb-2.5 block text-sm font-bold text-[#0B162C]">Bina Yaşı</span>
                      <div className="grid grid-cols-3 gap-2">
                        {["0-3 Yıl", "4-10 Yıl", "11+ Yıl"].map((a) => (
                          <button
                            key={a}
                            type="button"
                            onClick={() => setAge(a)}
                            className={`h-11 cursor-pointer rounded-xl border text-xs font-bold transition-all ${
                              age === a
                                ? "border-[#FF9202] bg-[#FF9202] text-white"
                                : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300"
                            }`}
                          >
                            {a}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-slate-100 pt-6">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="inline-flex h-12 cursor-pointer items-center gap-2 rounded-xl border border-slate-200 px-5 text-sm font-bold text-slate-700 hover:bg-slate-50"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      <span>Geri</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="inline-flex h-12 cursor-pointer items-center gap-2 rounded-xl bg-[#002F6D] px-7 text-sm font-bold text-white hover:bg-[#00204C]"
                    >
                      <span>Değerleme Sonucunu Gör</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                  <div className="rounded-2xl border border-[#002F6D]/15 bg-[#002F6D]/5 p-5">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#002F6D]">
                      Özet Profil • Son Adım
                    </p>
                    <p className="mt-1 font-display text-base font-bold text-[#0B162C]">
                      {district} • {propType} • {area} m² • {rooms} • {age}
                    </p>
                    <p className="mt-1 text-xs text-slate-600">
                      Tahmini değer bandını anında görüntülemek ve ücretsiz detaylı raporu almak için bilgilerinizi
                      girin.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="val-name" className="mb-1.5 block text-sm font-semibold text-[#0B162C]">
                        Adınız Soyadınız
                      </label>
                      <input
                        id="val-name"
                        type="text"
                        required
                        minLength={3}
                        autoComplete="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        data-error={nameErrId}
                        placeholder="Örn: Mehmet Demir"
                        className="field-input h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm outline-none focus:border-[#002F6D] focus:bg-white"
                      />
                      <div id={nameErrId} className="field-error">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>Lütfen adınızı ve soyadınızı girin.</span>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="val-phone" className="mb-1.5 block text-sm font-semibold text-[#0B162C]">
                        Telefon Numaranız
                      </label>
                      <input
                        id="val-phone"
                        type="tel"
                        required
                        minLength={10}
                        autoComplete="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        data-error={phoneErrId}
                        placeholder="05XX XXX XX XX"
                        className="field-input h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm outline-none focus:border-[#002F6D] focus:bg-white"
                      />
                      <div id={phoneErrId} className="field-error">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>Lütfen geçerli bir telefon numarası girin.</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-6">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="inline-flex h-12 cursor-pointer items-center gap-2 rounded-xl border border-slate-200 px-5 text-sm font-bold text-slate-700 hover:bg-slate-50"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      <span>Geri</span>
                    </button>

                    <button
                      type="submit"
                      className="inline-flex h-13 cursor-pointer items-center gap-2 rounded-xl bg-[#FF9202] px-8 text-sm font-bold text-white shadow-[0_10px_28px_rgba(255,146,2,0.35)] transition-colors hover:bg-[#E57F00]"
                    >
                      <Sparkles className="h-4.5 w-4.5" />
                      <span>Tahmini Değeri Hemen Hesapla</span>
                    </button>
                  </div>

                  <p className="flex items-center justify-center gap-1.5 text-xs text-slate-500">
                    <ShieldCheck className="h-4 w-4 text-emerald-600" />
                    <span>%100 Ücretsiz • Bağlayıcılığı yoktur • KVKK korumalı</span>
                  </p>
                </form>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
