import { useMemo, useState } from "react";
import { Calculator, Percent, ShieldCheck, TrendingUp } from "lucide-react";
import { formatTRY } from "../data/properties";

interface MortgageCalculatorProps {
  initialPrice?: number;
  compact?: boolean;
}

export function MortgageCalculator({ initialPrice = 5950000, compact = false }: MortgageCalculatorProps) {
  const [price, setPrice] = useState(initialPrice);
  const [downPaymentPct, setDownPaymentPct] = useState(30);
  const [months, setMonths] = useState(120);
  const [monthlyRate, setMonthlyRate] = useState(2.79);

  const stats = useMemo(() => {
    const downPayment = Math.round((price * downPaymentPct) / 100);
    const loanAmount = Math.max(0, price - downPayment);
    const r = monthlyRate / 100;
    const monthlyPayment =
      r === 0
        ? loanAmount / months
        : (loanAmount * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1);
    const totalPayment = monthlyPayment * months;
    const projected5YrValue = Math.round(price * Math.pow(1.24, 5));
    const estimatedRent = Math.round(price * 0.0052);
    return {
      downPayment,
      loanAmount,
      monthlyPayment: Math.round(monthlyPayment),
      totalPayment: Math.round(totalPayment),
      projected5YrValue,
      estimatedRent,
    };
  }, [price, downPaymentPct, months, monthlyRate]);

  return (
    <div
      className={`overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-[0_16px_48px_rgba(0,47,109,0.08)] ${
        compact ? "p-6" : "p-6 sm:p-8 lg:p-10"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-6">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#002F6D] text-white shadow-md">
            <Calculator className="h-5 w-5 text-[#FF9202]" />
          </div>
          <div>
            <h3 className="font-display text-xl font-extrabold text-[#0B162C]">
              Akıllı Finansman &amp; Getiri Simülatörü
            </h3>
            <p className="text-xs text-slate-500">
              Aylık konut kredisi taksitini ve tahmini Kırşehir değer projeksiyonunu anında görün.
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
          <ShieldCheck className="h-3.5 w-3.5" />
          Anlaşmalı Banka Oranları
        </span>
      </div>

      <div className={`mt-6 grid grid-cols-1 gap-8 ${compact ? "" : "lg:grid-cols-12"}`}>
        <div className={`space-y-6 ${compact ? "" : "lg:col-span-7"}`}>
          <div>
            <div className="mb-2 flex items-center justify-between text-sm">
              <label htmlFor="calc-price" className="font-semibold text-slate-700">
                Gayrimenkul Değeri
              </label>
              <span className="font-display text-base font-extrabold text-[#002F6D] tabular-nums">
                {formatTRY(price)}
              </span>
            </div>
            <input
              id="calc-price"
              type="range"
              min={1500000}
              max={20000000}
              step={100000}
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
              className="h-2 w-full cursor-pointer appearance-none rounded-full bg-slate-200 accent-[#FF9202]"
            />
            <div className="mt-1 flex justify-between text-[11px] text-slate-400 tabular-nums">
              <span>1.5M ₺</span>
              <span>10M ₺</span>
              <span>20M ₺</span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <div className="mb-2 flex items-center justify-between text-sm">
                <label htmlFor="calc-down" className="font-semibold text-slate-700">
                  Peşinat Oranı
                </label>
                <span className="font-bold text-[#002F6D] tabular-nums">%{downPaymentPct}</span>
              </div>
              <input
                id="calc-down"
                type="range"
                min={20}
                max={80}
                step={5}
                value={downPaymentPct}
                onChange={(e) => setDownPaymentPct(Number(e.target.value))}
                className="h-2 w-full cursor-pointer appearance-none rounded-full bg-slate-200 accent-[#002F6D]"
              />
              <p className="mt-1 text-xs text-slate-500 tabular-nums">
                Peşinat: <strong className="text-slate-800">{formatTRY(stats.downPayment)}</strong>
              </p>
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between text-sm">
                <label htmlFor="calc-rate" className="font-semibold text-slate-700">
                  Aylık Faiz Oranı
                </label>
                <span className="inline-flex items-center gap-0.5 font-bold text-[#FF9202] tabular-nums">
                  <Percent className="h-3.5 w-3.5" />
                  {monthlyRate.toFixed(2)}
                </span>
              </div>
              <input
                id="calc-rate"
                type="range"
                min={1.49}
                max={4.5}
                step={0.05}
                value={monthlyRate}
                onChange={(e) => setMonthlyRate(Number(e.target.value))}
                className="h-2 w-full cursor-pointer appearance-none rounded-full bg-slate-200 accent-[#FF9202]"
              />
              <p className="mt-1 text-xs text-slate-500">Güncel piyasa ortalaması: %2.79</p>
            </div>
          </div>

          <div>
            <span className="mb-2.5 block text-sm font-semibold text-slate-700">Vade Seçeneği</span>
            <div className="grid grid-cols-4 gap-2">
              {[36, 60, 96, 120].map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMonths(m)}
                  className={`h-11 cursor-pointer rounded-xl border text-sm font-bold transition-all tabular-nums ${
                    months === m
                      ? "border-[#002F6D] bg-[#002F6D] text-white shadow-sm"
                      : "border-slate-200 bg-slate-50 text-slate-700 hover:border-[#002F6D]/40"
                  }`}
                >
                  {m} Ay
                </button>
              ))}
            </div>
          </div>
        </div>

        <div
          className={`flex flex-col justify-between rounded-2xl bg-[#040D1E] p-6 text-white ${
            compact ? "" : "lg:col-span-5"
          }`}
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Tahmini Aylık Taksit
            </p>
            <p className="font-display mt-2 text-3xl font-extrabold tracking-tight text-white tabular-nums sm:text-4xl">
              {formatTRY(stats.monthlyPayment)}
            </p>
            <p className="mt-1 text-xs text-slate-400 tabular-nums">
              Kullanılacak Kredi: <span className="font-semibold text-white">{formatTRY(stats.loanAmount)}</span>
            </p>

            <div className="mt-6 space-y-3 border-t border-white/10 pt-5 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Tahmini Aylık Kira Getirisi</span>
                <strong className="font-bold text-emerald-400 tabular-nums">
                  ~{formatTRY(stats.estimatedRent)} / ay
                </strong>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">5 Yıllık Değer Projeksiyonu</span>
                <strong className="inline-flex items-center gap-1 font-bold text-[#FFA933] tabular-nums">
                  <TrendingUp className="h-3.5 w-3.5" />
                  {formatTRY(stats.projected5YrValue)}
                </strong>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Toplam Geri Ödeme ({months} Ay)</span>
                <strong className="font-semibold text-slate-200 tabular-nums">
                  {formatTRY(stats.totalPayment)}
                </strong>
              </div>
            </div>
          </div>

          <p className="mt-6 rounded-xl border border-white/10 bg-white/5 p-3 text-[11px] leading-relaxed text-slate-400">
            * Simülasyon bilgilendirme amaçlıdır. Kırşehir Emlak finans ekibi anlaşmalı 6 bankadan kişiye özel
            en düşük oranları ücretsiz karşılaştırır.
          </p>
        </div>
      </div>
    </div>
  );
}
