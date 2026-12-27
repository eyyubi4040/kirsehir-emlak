import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { AlertCircle, Calendar, CheckCircle2, MapPin, ShieldCheck, Video, X } from "lucide-react";
import { useAppContext } from "../context/FavoritesContext";
import { formatTRY } from "../data/properties";

export function AppointmentModal() {
  const { isModalOpen, closeAppointmentModal, appointmentProperty } = useAppContext();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const nameErrId = useId();
  const phoneErrId = useId();

  const [visitType, setVisitType] = useState<"in-person" | "video">("in-person");
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [note, setNote] = useState("");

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
          type: "randevu",
          name,
          phone,
          visitType: visitType === "video" ? "Canlı Görüntülü Tur" : "Yerinde Ziyaret",
          preferredDate: date,
          propertyCode: appointmentProperty?.code || "",
          propertyTitle: appointmentProperty?.title || "Genel Danışmanlık",
          details: note || "Randevu talebi",
        }),
      });
    } catch {
      // show confirmation cleanly even if offline
    }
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
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FF9202]/20 px-3 py-1 text-xs font-bold text-[#FFA933]">
              <Calendar className="h-3.5 w-3.5" />
              Özel Danışman Randevusu
            </span>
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
                Randevu Talebiniz Alındı
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600">
                Teşekkürler <strong className="text-[#002F6D]">{name}</strong>.{" "}
                {visitType === "video" ? "Canlı görüntülü mülk turu" : "Yerinde inceleme"} talebiniz için uzman
                danışmanımız <strong>15 dakika içinde</strong> {phone} numarasından size dönüş yapacaktır.
              </p>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="mt-6 inline-flex h-12 cursor-pointer items-center justify-center rounded-xl bg-[#002F6D] px-8 text-sm font-bold text-white transition-colors hover:bg-[#00204C]"
              >
                Portföye Dön
              </button>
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
                className="flex h-13 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#FF9202] px-6 text-base font-bold text-white shadow-[0_10px_28px_rgba(255,146,2,0.3)] transition-all hover:bg-[#E57F00] active:scale-[0.99]"
              >
                <Calendar className="h-4.5 w-4.5" />
                <span>Randevuyu Onayla</span>
              </button>

              <p className="flex items-center justify-center gap-1.5 text-center text-xs text-slate-500">
                <ShieldCheck className="h-4 w-4 text-emerald-600" />
                <span>Ücretsiz danışmanlık • Kişisel verileriniz 6698 KVKK kapsamında korunur.</span>
              </p>
            </form>
          )}
        </div>
      </div>
    </dialog>
  );
}
