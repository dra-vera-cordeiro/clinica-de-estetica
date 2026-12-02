import { useMemo, useState } from "react";
import {
  ArrowRight,
  ExternalLink,
  HeartHandshake,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
} from "lucide-react";
import { SITE_CONFIG } from "../config";
import { ClinicLocationMap } from "./ClinicLocationMap";
import { Reveal } from "./Reveal";

interface BookingSectionProps {
  selectedProcedure: string;
  onProcedureChange: (procedure: string) => void;
}

function formatBrazilPhone(raw: string): string {
  const digits = raw.replace(/\D/g, "").slice(0, 11);
  if (digits.length === 0) return "";
  if (digits.length <= 2) return `(${digits}`;
  if (digits.length <= 6) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  }
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export function BookingSection({
  selectedProcedure,
  onProcedureChange,
}: BookingSectionProps) {
  const { booking, contact, services, bodyTreatments } = SITE_CONFIG;

  const [patientName, setPatientName] = useState("");
  const [phone, setPhone] = useState("");
  const [selectedUnit, setSelectedUnit] = useState(
    contact.units[0]?.label ?? "Unidade Belém · Parque Office"
  );

  const sanitizedWhatsapp = contact.whatsappNumber.replace(/\D/g, "");

  const directWhatsappUrl = useMemo(() => {
    const lines: string[] = [contact.whatsappDefaultMessage];

    const trimmedName = patientName.trim();
    if (trimmedName) {
      lines.push(`Nome: ${trimmedName}`);
    }

    const trimmedPhone = phone.trim();
    if (trimmedPhone) {
      lines.push(`WhatsApp: ${trimmedPhone}`);
    }

    if (selectedProcedure) {
      lines.push(`Procedimento de interesse: ${selectedProcedure}`);
    }

    if (selectedUnit) {
      lines.push(`Unidade preferida: ${selectedUnit}`);
    }

    return `https://wa.me/${sanitizedWhatsapp}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;
  }, [
    contact.whatsappDefaultMessage,
    patientName,
    phone,
    sanitizedWhatsapp,
    selectedProcedure,
    selectedUnit,
  ]);

  const quickWhatsappUrl = `https://wa.me/${sanitizedWhatsapp}?text=${encodeURIComponent(
    contact.whatsappDefaultMessage
  )}`;

  return (
    <section
      id="agendamento"
      className="scroll-mt-18 bg-[var(--color-white)] py-16 lg:py-28 border-t border-[var(--color-border)]"
    >
      <div className="w-[min(100%-32px,1200px)] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <Reveal
            className="lg:col-span-6 flex flex-col justify-between gap-6"
            staggerIndex={0}
          >
            <div>
              <p className="text-[13px] tracking-[0.06em] text-[var(--color-primary-active)] font-medium mb-2">
                {booking.eyebrow}
              </p>
              <h2 className="text-[clamp(1.85rem,3.2vw,2.5rem)] font-semibold leading-[1.12] tracking-[-0.015em] text-[var(--color-text)] mb-3">
                {booking.title}
              </h2>
              <p className="text-[16px] leading-[1.65] text-[var(--color-text-secondary)]">
                {booking.subtitle}
              </p>
            </div>

            {/* Cards das duas unidades */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {contact.units.map((unit) => (
                <div
                  key={unit.id}
                  className="bg-[var(--color-surface)] border border-[var(--color-sand)] rounded-[16px] p-5 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 text-[13px] font-medium text-[var(--color-primary-active)]">
                      <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{unit.city}</span>
                    </div>
                    <h3 className="text-[21px] font-semibold text-[var(--color-text)] leading-snug">
                      {unit.placeName}
                    </h3>
                    <p className="text-[14px] leading-[1.55] text-[var(--color-text-secondary)]">
                      {unit.address}
                    </p>
                    {unit.complement && (
                      <p className="text-[13px] leading-[1.5] text-[var(--color-text-muted)]">
                        {unit.complement}
                      </p>
                    )}
                  </div>

                  {unit.directionsUrl && unit.directionsLabel && (
                    <a
                      href={unit.directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-4 py-2 rounded-full border border-[var(--color-primary)] bg-[var(--color-white)] text-[var(--color-brown)] text-[13px] font-medium hover:bg-[var(--color-beige-soft)] transition-colors self-start"
                    >
                      <span>{unit.directionsLabel}</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              ))}
            </div>

            {/* Contato rápido e selos */}
            <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[16px] p-5 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <a
                  href={quickWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 group"
                >
                  <Phone
                    className="w-4 h-4 text-[var(--color-primary-active)] shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[12px] text-[var(--color-text-muted)]">
                      WhatsApp
                    </p>
                    <p className="text-[16px] font-medium text-[var(--color-text)] tabular-nums group-hover:underline">
                      {contact.phoneDisplay}
                    </p>
                  </div>
                </a>

                <a
                  href={contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-full border border-[var(--color-primary)] bg-[var(--color-white)] text-[var(--color-brown)] text-[14px] font-medium hover:bg-[var(--color-beige-soft)] transition-colors shrink-0"
                >
                  <Instagram
                    className="w-4 h-4 text-[var(--color-primary-active)] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{contact.instagramHandle}</span>
                </a>
              </div>

              <div className="pt-3 border-t border-[var(--color-border)] flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-[var(--color-text-secondary)]">
                {contact.inclusionBadges.map((badge, idx) => (
                  <span key={badge} className="inline-flex items-center gap-2">
                    {idx === 0 ? (
                      <HeartHandshake
                        className="w-4 h-4 text-[var(--color-primary-active)] shrink-0"
                        aria-hidden="true"
                      />
                    ) : (
                      <Sparkles
                        className="w-4 h-4 text-[var(--color-primary-active)] shrink-0"
                        aria-hidden="true"
                      />
                    )}
                    <span>{badge}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="flex-1 min-h-[280px] rounded-[16px] overflow-hidden border border-[var(--color-sand)] bg-[var(--color-surface)] flex">
              <ClinicLocationMap />
            </div>
          </Reveal>

          <Reveal className="lg:col-span-6 flex" staggerIndex={1}>
            <div className="w-full h-full bg-[var(--color-surface)] border border-[var(--color-sand)] rounded-[16px] p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div>
                <h3 className="text-[28px] font-semibold text-[var(--color-text)] mb-1.5">
                  {booking.formTitle}
                </h3>
                <p className="text-[15px] leading-[1.6] text-[var(--color-text-secondary)]">
                  {booking.formSubtitle}
                </p>
              </div>

              <div className="flex-1 flex flex-col gap-5">
                <div>
                  <label
                    htmlFor="booking-procedure"
                    className="block text-[14px] font-medium text-[var(--color-text)] mb-1.5"
                  >
                    {booking.fieldLabels.procedure}
                  </label>
                  <select
                    id="booking-procedure"
                    name="procedure"
                    value={selectedProcedure}
                    onChange={(e) => onProcedureChange(e.target.value)}
                    className="w-full min-h-[48px] px-4 py-2.5 bg-[var(--color-white)] border border-[var(--color-sand)] rounded-xl text-[16px] text-[var(--color-text)]"
                  >
                    <optgroup label={booking.fieldLabels.procedureGroupFacial}>
                      {services.items.map((proc) => (
                        <option key={proc.id} value={proc.name}>
                          {proc.name}
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label={booking.fieldLabels.procedureGroupBody}>
                      {bodyTreatments.items.map((proc) => (
                        <option key={proc.id} value={proc.name}>
                          {proc.name}
                        </option>
                      ))}
                    </optgroup>
                  </select>
                </div>

                <div>
                  <span className="block text-[14px] font-medium text-[var(--color-text)] mb-1.5">
                    {booking.fieldLabels.unit}
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {contact.units.map((unit) => {
                      const isSelected = selectedUnit === unit.label;
                      return (
                        <button
                          key={unit.id}
                          type="button"
                          onClick={() => setSelectedUnit(unit.label)}
                          aria-pressed={isSelected}
                          className={`min-h-[48px] px-4 py-2.5 rounded-xl border text-left transition-colors ${
                            isSelected
                              ? "border-[var(--color-brown)] bg-[var(--color-brown)] text-[var(--color-white)]"
                              : "border-[var(--color-sand)] bg-[var(--color-white)] text-[var(--color-text)] hover:bg-[var(--color-beige-soft)]"
                          }`}
                        >
                          <p className="text-[14px] font-medium leading-tight">
                            {unit.city}
                          </p>
                          <p
                            className={`text-[12px] mt-0.5 ${
                              isSelected
                                ? "text-[var(--color-champagne)]"
                                : "text-[var(--color-text-muted)]"
                            }`}
                          >
                            {unit.placeName}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="block text-[14px] font-medium text-[var(--color-text)] mb-1.5"
                    >
                      {booking.fieldLabels.name}
                    </label>
                    <input
                      id="booking-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={patientName}
                      onChange={(e) => setPatientName(e.target.value)}
                      placeholder={booking.fieldLabels.namePlaceholder}
                      className="w-full min-h-[48px] px-4 py-2.5 bg-[var(--color-white)] border border-[var(--color-sand)] rounded-xl text-[16px] text-[var(--color-text)] placeholder:text-[var(--color-text-muted)]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="booking-phone"
                      className="block text-[14px] font-medium text-[var(--color-text)] mb-1.5"
                    >
                      {booking.fieldLabels.phone}
                    </label>
                    <input
                      id="booking-phone"
                      name="tel"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      maxLength={15}
                      value={phone}
                      onChange={(e) => setPhone(formatBrazilPhone(e.target.value))}
                      placeholder={booking.fieldLabels.phonePlaceholder}
                      className="w-full min-h-[48px] px-4 py-2.5 bg-[var(--color-white)] border border-[var(--color-sand)] rounded-xl text-[16px] text-[var(--color-text)] placeholder:text-[var(--color-text-muted)] tabular-nums"
                    />
                  </div>
                </div>
              </div>

              <a
                id="booking-whatsapp-direct"
                href={directWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[54px] px-6 py-3.5 rounded-full bg-[var(--color-brown)] text-[var(--color-white)] text-[15px] font-medium hover:bg-[var(--color-brown-hover)] transition-colors inline-flex items-center justify-center gap-2.5"
              >
                <MessageCircle
                  className="w-4 h-4 text-[var(--color-primary)] shrink-0"
                  aria-hidden="true"
                />
                <span>{booking.submitLabel}</span>
                <ArrowRight
                  className="w-4 h-4 text-[var(--color-primary)] shrink-0"
                  aria-hidden="true"
                />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
