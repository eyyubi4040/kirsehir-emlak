import { useId, useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Clock, Mail, MapPin, Phone, Send, ShieldCheck } from "lucide-react";
import { ASSETS } from "../config/assets";

export function ContactPage() {
  const [sent, setSent] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("Gayrimenkul Alım Danışmanlığı");
  const [message, setMessage] = useState("");

  const nameErrId = useId();
  const phoneErrId = useId();
  const emailErrId = useId();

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
          type: "iletisim",
          name,
          phone,
          email,
          subject,
          details: message,
        }),
      });
    } catch {
      // ignore offline
    }
    setSent(true);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-24 pt-28 sm:pt-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#002F6D]/8 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#002F6D]">
            İletişim &amp; Merkez Ofis
          </span>
          <h1 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-[#0B162C] sm:text-5xl">
            Size Nasıl Yardımcı Olabiliriz?
          </h1>
          <p className="mt-3 text-base text-slate-600">
            Alım, satım, kiralama veya kurumsal yatırım danışmanlığı için doğrudan ofisimizi ziyaret edebilir veya
            form üzerinden 15 dakika içinde dönüş alabilirsiniz.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* CONTACT CARDS */}
          <div className="space-y-4 lg:col-span-5">
            <div className="overflow-hidden rounded-3xl bg-[#040D1E] text-white shadow-xl">
              <div className="relative h-48 overflow-hidden">
                <img
                  src={ASSETS.office}
                  alt="Kırşehir Emlak Merkez Ofis"
                  width={640}
                  height={320}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#040D1E] via-[#040D1E]/35 to-transparent" />
                <div className="absolute bottom-4 left-6">
                  <h2 className="font-display text-xl font-extrabold">Kırşehir Merkez Ofis</h2>
                  <p className="text-xs text-slate-300">Haftanın 6 günü randevulu ve randevusuz hizmet.</p>
                </div>
              </div>

              <div className="p-8 pt-5">
              <ul className="space-y-5 text-sm">
                <li className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#FFA933]">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Adres</p>
                    <p className="mt-0.5 font-medium text-white">
                      Ankara Caddesi No: 48/A, Yenice Mahallesi, Merkez / Kırşehir
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#FFA933]">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Direkt Hat</p>
                    <a
                      href="tel:+905424044040"
                      className="mt-0.5 block font-display text-base font-bold text-white tabular-nums hover:text-[#FFA933]"
                    >
                      +90 542 404 40 40
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#FFA933]">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">E-Posta</p>
                    <a href="mailto:bilgi@kirsehiremlak.com.tr" className="mt-0.5 block font-medium hover:text-[#FFA933]">
                      bilgi@kirsehiremlak.com.tr
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#FFA933]">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Çalışma Saatleri</p>
                    <p className="mt-0.5 font-medium text-white">Pazartesi – Cumartesi: 09:00 – 19:00</p>
                    <p className="text-xs text-slate-400">Pazar: Randevulu Özel Sunum</p>
                  </div>
                </li>
              </ul>
              </div>
            </div>
          </div>

          {/* FORM */}
          <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-10 lg:col-span-7">
            {sent ? (
              <div className="py-12 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
                  <CheckCircle2 className="h-9 w-9" />
                </div>
                <h2 className="font-display mt-4 text-2xl font-extrabold text-[#0B162C]">
                  Mesajınız Başarıyla İletildi
                </h2>
                <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
                  Teşekkürler <strong className="text-[#002F6D]">{name}</strong>. İlgili danışmanımız en kısa sürede{" "}
                  <strong>{phone}</strong> üzerinden size dönüş yapacaktır.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setName("");
                    setPhone("");
                    setEmail("");
                    setMessage("");
                  }}
                  className="mt-6 inline-flex h-11 cursor-pointer items-center rounded-xl bg-[#002F6D] px-6 text-sm font-bold text-white"
                >
                  Yeni Mesaj Gönder
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <h2 className="font-display text-2xl font-extrabold text-[#0B162C]">Hızlı İletişim Formu</h2>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="c-name" className="mb-1.5 block text-sm font-semibold text-[#0B162C]">
                      Adınız Soyadınız
                    </label>
                    <input
                      id="c-name"
                      type="text"
                      required
                      minLength={3}
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      data-error={nameErrId}
                      placeholder="Adınız Soyadınız"
                      className="field-input h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm outline-none focus:border-[#002F6D] focus:bg-white"
                    />
                    <div id={nameErrId} className="field-error">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>Lütfen adınızı ve soyadınızı girin.</span>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="c-phone" className="mb-1.5 block text-sm font-semibold text-[#0B162C]">
                      Telefon Numaranız
                    </label>
                    <input
                      id="c-phone"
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

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="c-email" className="mb-1.5 block text-sm font-semibold text-[#0B162C]">
                      E-Posta (Opsiyonel)
                    </label>
                    <input
                      id="c-email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      data-error={emailErrId}
                      placeholder="ornek@eposta.com"
                      className="field-input h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm outline-none focus:border-[#002F6D] focus:bg-white"
                    />
                    <div id={emailErrId} className="field-error">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>Lütfen geçerli bir e-posta adresi girin.</span>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="c-subject" className="mb-1.5 block text-sm font-semibold text-[#0B162C]">
                      Konu
                    </label>
                    <select
                      id="c-subject"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="h-12 w-full cursor-pointer rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm font-semibold text-[#0B162C] outline-none focus:border-[#002F6D] focus:bg-white"
                    >
                      <option>Gayrimenkul Alım Danışmanlığı</option>
                      <option>Mülkümü Satmak / Kiralamak İstiyorum</option>
                      <option>Ticari &amp; Arsa Yatırımı</option>
                      <option>Ücretsiz Ekspertiz Talebi</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="c-message" className="mb-1.5 block text-sm font-semibold text-[#0B162C]">
                    Mesajınız
                  </label>
                  <textarea
                    id="c-message"
                    rows={4}
                    required
                    minLength={10}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Aradığınız mülk kriterlerini veya sormak istediklerinizi yazabilirsiniz..."
                    className="field-input w-full rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm outline-none focus:border-[#002F6D] focus:bg-white"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex h-13 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#FF9202] px-6 text-sm font-bold text-white shadow-[0_10px_28px_rgba(255,146,2,0.3)] transition-colors hover:bg-[#E57F00]"
                >
                  <Send className="h-4 w-4" />
                  <span>Mesajı Gönder</span>
                </button>

                <p className="flex items-center justify-center gap-1.5 text-xs text-slate-500">
                  <ShieldCheck className="h-4 w-4 text-emerald-600" />
                  <span>Ortalama dönüş süresi: 15 dakika (mesai saatleri içinde)</span>
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
