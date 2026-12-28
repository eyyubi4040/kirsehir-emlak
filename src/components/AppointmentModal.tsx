import { useEffect, useId, useMemo, useRef, useState, type FormEvent } from "react";
import { AlertCircle, Calendar, CheckCircle2, ExternalLink, MapPin, ShieldCheck, Video, X } from "lucide-react";
import { useAppContext } from "../context/FavoritesContext";
import { formatTRY } from "../data/properties";

const DEFAULT_WHATSAPP_NUMBER = "905424044040";

function normalizeWhatsAppPhone(raw?: string): string {
  const digits = (raw || "").replace(/\D/g, "");
  if (!digits) return DEFAULT_WHATSAPP_NUMBER;
  if (digits.startsWith("90")) return digits;
  if (digits.startsWith("0")) return `90${digits.slice(1)}`;
  return `90${digits}`;
}

function formatDateTR(isoDate: string): string {
  if (!isoDate) return "En yakın uygun zaman";
  const parts = isoDate.split("-");
  if (parts.length !== 3) return isoDate;
  return `${parts[2]}.${parts[1]}.${parts[0]}`;
}

function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.47 0 .11 5.36.11 11.95c0 2.1.55 4.15 1.59 5.96L0 24l6.26-1.64a11.92 11.92 0 0 0 5.79 1.48h.01c6.59 0 11.94-5.36 11.94-11.95 0-3.19-1.24-6.19-3.48-8.41ZM12.06 21.82h-.01a9.88 9.88 0 0 1-5.04-1.38l-.36-.21-3.71.97.99-3.62-.24-.37a9.87 9.87 0 0 1-1.52-5.26c0-5.46 4.44-9.9 9.9-9.9 2.64 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.89 7.01c0 5.46-4.44 9.86-9.9 9.86Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.87 1.22 3.07.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  );
}

export function AppointmentModal() {
  const { isModalOpen, closeAppointmentModal, appointmentProperty } = useAppContext();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const nameErrId = useId();
  const phoneErrId = useId();

  const [visitType, setVisitType] = useState<"in-person" | "video">("in-person");
  const [submitted, setSubmitted] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [note, setNote] = useState("");

  const todayIso = useMemo(() => new Date().toISOString().split("T")[0], []);

  const buildWhatsAppUrl = () => {
    const targetPhone = normalizeWhatsAppPhone(appointmentProperty?.advisor?.phone);
    const visitLabel = visitType === "video" ? "Canlı Görüntülü Tur" : "Yerinde Ziyaret";

    const lines = [
      "Merhaba Kırşehir Emlak, randevu talebim var:",
      "",
      ...(appointmentProperty
        ? [
            `🏠 İlan: ${appointmentProperty.title}`,
            `🔖 İlan Kodu: ${appointmentProperty.code}`,
            `📍 Konum: ${appointmentProperty.neighborhood}`,
            `💰 Fiyat: ${formatTRY(appointmentProperty.price)}`,
          ]
        : ["🏠 Konu: Genel Gayrimenkul Danışmanlığı"]),
      `📅 Görüşme Türü: ${visitLabel}`,
      `🗓️ Tercih Edilen Tarih: ${formatDateTR(date)}`,
      `👤 Ad Soyad: ${name.trim()}`,
      `📞 Telefon: ${phone.trim()}`,
      ...(note.trim() ? [`📝 Not: ${note.trim()}`] : []),
      ...(typeof window !== "undefined" ? [`🔗 Sayfa: ${window.location.href}`] : []),
    ];

    return `https://wa.me/${targetPhone}?text=${encodeURIComponent(lines.join("\n"))}`;
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isModalOpen) {
      setSubmitted(false);
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isModalOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      closeAppointmentModal();
    };

    dialog.addEventListener("close", handleClose);

    // Modern Web Guidance fallback for browsers without native closedby="any"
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

    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);

    return () => {
      dialog.removeEventListener("close", handleClose);
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, [closeAppointmentModal]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!e.currentTarget.checkValidity()) {
      e.currentTarget.reportValidity();
      return;
    }

    const url = buildWhatsAppUrl();
    setWhatsappUrl(url);

    // Save lead to GCS backend in parallel without blocking the synchronous user gesture
    fetch("/api/inquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      keepalive: true,
      body: JSON.stringify({
        type: "randevu",
        name: name.trim(),
        phone: phone.trim(),
        visitType: visitType === "video" ? "Canlı Görüntülü Tur" : "Yerinde Ziyaret",
        preferredDate: date,
        propertyCode: appointmentProperty?.code || "",
        propertyTitle: appointmentProperty?.title || "Genel Danışmanlık",
        details: note.trim() || "WhatsApp randevu talebi",
      }),
    }).catch(() => {
      // keep WhatsApp redirect working smoothly even if offline
    });

    // Open WhatsApp synchronously inside user gesture so iOS Safari/mobile browsers do not block it
    window.open(url, "_blank", "noopener,noreferrer");
    setSubmitted(true);
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      {...({ closedby: "any" } as Record<string, string>)}
      className="w-full"
    >
      <div className="relative overflow-y-auto rounded-3xl border border-slate-200/80 bg-white shadow-2xl">
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 bg-[#040D1E] px-6 py-5 text-white sm:px-8">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FF9202]/20 px-3 py-1 text-xs font-bold text-[#FFA933]">
                <Calendar className="h-3.5 w-3.5" />
                Özel Danışman Randevusu
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#25D366]/20 px-2.5 py-1 text-[11px] font-bold text-[#4ADE80]">
                <WhatsAppIcon className="h-3.5 w-3.5" />
                WhatsApp Anlık Onay
              </span>
            </div>
            <h1 id={titleId} className="font-display mt-2 text-xl font-extrabold tracking-tight sm:text-2xl">
              {appointmentProperty ? "Mülk İnceleme Randevusu" : "Ücretsiz Gayrimenkul Görüşmesi"}
            </h1>
          </div>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Pencereyi kapat"
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white transition-colors hover:bg-white/20"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          {appointmentProperty && (
            <div className="mb-6 flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-slate-50 p-3.5">
              <img
                src={appointmentProperty.coverImage}
                alt={appointmentProperty.title}
                fetchPriority="low"
                width={96}
                height={72}
                className="h-18 w-24 shrink-0 rounded-xl object-cover"
              />
              <div className="min-w-0">
                <p className="truncate font-display text-sm font-bold text-[#0B162C]">
                  {appointmentProperty.title}
                </p>
                <p className="mt-0.5 flex items-center gap-1 text-xs text-slate-500">
                  <MapPin className="h-3.5 w-3.5 text-[#FF9202]" />
                  {appointmentProperty.neighborhood} • {appointmentProperty.code}
                </p>
                <p className="mt-1 font-display text-base font-extrabold text-[#002F6D] tabular-nums">
                  {formatTRY(appointmentProperty.price)}
                </p>
              </div>
            </div>
          )}

          {submitted ? (
            <div className="py-6 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
                <CheckCircle2 className="h-9 w-9" />
              </div>
              <h2 className="font-display mt-4 text-2xl font-extrabold text-[#0B162C]">
                Randevunuz WhatsApp&apos;a Hazır!
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600">
                Teşekkürler <strong className="text-[#002F6D]">{name}</strong>.{" "}
                {visitType === "video" ? "Canlı görüntülü mülk turu" : "Yerinde inceleme"} talebiniz sisteme kaydedildi
                ve danışman WhatsApp hattı açıldı. Otomatik açılmadıysa aşağıdaki butondan mesajı hemen gönderebilirsiniz.
              </p>
              <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 text-sm font-bold text-white shadow-[0_8px_24px_rgba(37,211,102,0.3)] transition-colors hover:bg-[#1EBE5D] sm:w-auto"
                >
                  <WhatsAppIcon className="h-4.5 w-4.5" />
                  <span>WhatsApp&apos;ta Gönder</span>
                  <ExternalLink className="h-3.5 w-3.5 opacity-80" />
                </a>
                <button
                  type="button"
                  onClick={() => dialogRef.current?.close()}
                  className="inline-flex h-12 w-full cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white px-6 text-sm font-bold text-[#002F6D] transition-colors hover:bg-slate-50 sm:w-auto"
                >
                  Portföye Dön
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div>
                <span className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-500">
                  Görüşme Tercihi
                </span>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setVisitType("in-person")}
                    className={`flex h-12 cursor-pointer items-center justify-center gap-2 rounded-xl border text-sm font-bold transition-all ${
                      visitType === "in-person"
                        ? "border-[#002F6D] bg-[#002F6D] text-white shadow-md"
                        : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                    }`}
                  >
                    <MapPin className="h-4 w-4" />
                    <span>Yerinde Ziyaret</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setVisitType("video")}
                    className={`flex h-12 cursor-pointer items-center justify-center gap-2 rounded-xl border text-sm font-bold transition-all ${
                      visitType === "video"
                        ? "border-[#002F6D] bg-[#002F6D] text-white shadow-md"
                        : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                    }`}
                  >
                    <Video className="h-4 w-4" />
                    <span>Canlı Görüntülü Tur</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="modal-name" className="mb-1.5 block text-sm font-semibold text-[#0B162C]">
                    Adınız Soyadınız
                  </label>
                  <input
                    id="modal-name"
                    name="name"
                    type="text"
                    required
                    minLength={3}
                    autoComplete="name"
                    autoFocus
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    data-error={nameErrId}
                    placeholder="Örn: Ahmet Yılmaz"
                    className="field-input h-12 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 text-sm text-[#0B162C] outline-none transition-all focus:border-[#002F6D] focus:bg-white focus:ring-2 focus:ring-[#002F6D]/15"
                  />
                  <div id={nameErrId} className="field-error">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Lütfen adınızı ve soyadınızı en az 3 karakter girin.</span>
                  </div>
                </div>

                <div>
                  <label htmlFor="modal-phone" className="mb-1.5 block text-sm font-semibold text-[#0B162C]">
                    Telefon Numaranız
                  </label>
                  <input
                    id="modal-phone"
                    name="tel"
                    type="tel"
                    required
                    minLength={10}
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    data-error={phoneErrId}
                    placeholder="05XX XXX XX XX"
                    className="field-input h-12 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 text-sm text-[#0B162C] outline-none transition-all focus:border-[#002F6D] focus:bg-white focus:ring-2 focus:ring-[#002F6D]/15"
                  />
                  <div id={phoneErrId} className="field-error">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Lütfen geçerli bir telefon numarası girin.</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="modal-date" className="mb-1.5 block text-sm font-semibold text-[#0B162C]">
                    Tercih Edilen Tarih
                  </label>
                  <input
                    id="modal-date"
                    type="date"
                    min={todayIso}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 text-sm text-[#0B162C] outline-none transition-all focus:border-[#002F6D] focus:bg-white focus:ring-2 focus:ring-[#002F6D]/15"
                  />
                </div>
                <div>
                  <label htmlFor="modal-note" className="mb-1.5 block text-sm font-semibold text-[#0B162C]">
                    Kısa Notunuz (Opsiyonel)
                  </label>
                  <input
                    id="modal-note"
                    type="text"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Örn: Öğleden sonra 14:00 uygun"
                    className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 text-sm text-[#0B162C] outline-none transition-all focus:border-[#002F6D] focus:bg-white focus:ring-2 focus:ring-[#002F6D]/15"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="flex h-13 w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-[#25D366] px-6 text-base font-bold text-white shadow-[0_10px_28px_rgba(37,211,102,0.32)] transition-all hover:bg-[#1EBE5D] active:scale-[0.99]"
              >
                <WhatsAppIcon className="h-5 w-5" />
                <span>WhatsApp ile Randevu Gönder</span>
              </button>

              <p className="flex items-center justify-center gap-1.5 text-center text-xs text-slate-500">
                <ShieldCheck className="h-4 w-4 text-emerald-600" />
                <span>Talebiniz sisteme kaydedilir ve doğrudan danışman WhatsApp hattına aktarılır.</span>
              </p>
            </form>
          )}
        </div>
      </div>
    </dialog>
  );
}
