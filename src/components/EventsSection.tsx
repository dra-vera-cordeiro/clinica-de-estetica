import { useState } from "react";
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
} from "lucide-react";
import { SITE_CONFIG, type EventItem } from "../config";
import { Reveal } from "./Reveal";

function EventPhotoGallery({
  photos,
  featured = false,
}: {
  photos: NonNullable<EventItem["photos"]>;
  featured?: boolean;
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = photos[activeIdx] ?? photos[0];
  const hasMultiple = photos.length > 1;

  const handlePrev = () => {
    setActiveIdx((prev) => (prev <= 0 ? photos.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIdx((prev) => (prev >= photos.length - 1 ? 0 : prev + 1));
  };

  if (!current) return null;

  return (
    <div className="space-y-3">
      <div
        className={`relative w-full overflow-hidden rounded-[12px] bg-[var(--color-obsidian)] border border-[var(--color-sand)] ${
          featured ? "aspect-[4/5] sm:aspect-[4/4.4]" : "aspect-[4/5]"
        }`}
      >
        <img
          src={current.src}
          alt={current.alt}
          width={900}
          height={1125}
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-top"
        />

        {hasMultiple && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Foto anterior do evento"
              className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#15100D]/70 text-[var(--color-white)] border border-[var(--color-white)]/25 hover:bg-[#15100D]/90 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Próxima foto do evento"
              className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#15100D]/70 text-[var(--color-white)] border border-[var(--color-white)]/25 hover:bg-[#15100D]/90 transition-colors"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <span className="absolute right-3 bottom-3 px-2.5 py-1 rounded-full bg-[#15100D]/75 text-[12px] font-medium text-[var(--color-white)] tabular-nums">
              {activeIdx + 1} / {photos.length}
            </span>
          </>
        )}
      </div>

      {hasMultiple && (
        <div className="grid grid-cols-5 gap-2">
          {photos.map((photo, idx) => {
            const isSelected = idx === activeIdx;
            return (
              <button
                key={photo.src}
                type="button"
                onClick={() => setActiveIdx(idx)}
                aria-label={`Ver foto ${idx + 1} do evento`}
                aria-current={isSelected ? "true" : undefined}
                className={`relative aspect-square rounded-[8px] overflow-hidden border-2 transition-all ${
                  isSelected
                    ? "border-[var(--color-primary)] opacity-100"
                    : "border-transparent opacity-65 hover:opacity-95"
                }`}
              >
                <img
                  src={photo.src}
                  alt=""
                  width={160}
                  height={160}
                  loading="eager"
                  decoding="sync"
                  fetchPriority="high"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function EventsSection() {
  const { events, contact } = SITE_CONFIG;

  const sanitizedWhatsapp = contact.whatsappNumber.replace(/\D/g, "");
  const whatsappUrl = `https://wa.me/${sanitizedWhatsapp}?text=${encodeURIComponent(
    contact.whatsappDefaultMessage
  )}`;

  const isSingleEvent = events.items.length === 1;

  return (
    <section
      id="eventos"
      className="scroll-mt-18 bg-[var(--color-surface)] py-16 lg:py-24 border-t border-[var(--color-border)]"
    >
      <div className="w-[min(100%-32px,1200px)] mx-auto">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 lg:mb-12">
            <div>
              <p className="text-[13px] tracking-[0.06em] text-[var(--color-primary-active)] font-medium mb-2">
                {events.eyebrow}
              </p>
              <h2 className="text-[clamp(1.85rem,3.4vw,2.625rem)] font-semibold leading-[1.12] tracking-[-0.015em] text-[var(--color-text)] max-w-xl">
                {events.title}
              </h2>
            </div>
            <p className="text-[16px] leading-[1.6] text-[var(--color-text-secondary)] max-w-md">
              {events.subtitle}
            </p>
          </div>
        </Reveal>

        {isSingleEvent ? (
          events.items.map((event) => (
            <Reveal key={event.id}>
              <article className="card-hover-lift bg-[var(--color-white)] border border-[var(--color-sand)] rounded-[16px] p-5 sm:p-7 lg:p-8 shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
                {event.photos && event.photos.length > 0 && (
                  <div className="lg:col-span-6">
                    <EventPhotoGallery photos={event.photos} featured />
                  </div>
                )}

                <div
                  className={`${
                    event.photos && event.photos.length > 0
                      ? "lg:col-span-6"
                      : "lg:col-span-12"
                  } flex flex-col justify-between gap-6`}
                >
                  <div className="space-y-3.5">
                    <div className="inline-flex items-center gap-2 text-[14px] font-medium text-[var(--color-primary-active)]">
                      <Calendar
                        className="w-4 h-4 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{event.date}</span>
                    </div>

                    <h3 className="text-[28px] lg:text-[32px] font-semibold leading-[1.16] text-[var(--color-text)]">
                      {event.title}
                    </h3>

                    {event.subtitle && (
                      <p className="text-[15px] font-medium text-[var(--color-brown)]">
                        {event.subtitle}
                      </p>
                    )}

                    <p className="text-[16px] leading-[1.7] text-[var(--color-text-secondary)]">
                      {event.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[var(--color-border)]">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-full border border-[var(--color-primary)] bg-[var(--color-surface)] text-[var(--color-brown)] text-[14px] font-medium hover:bg-[var(--color-brown)] hover:text-[var(--color-white)] transition-colors"
                    >
                      <MessageCircle
                        className="w-4 h-4 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{events.ctaLabel}</span>
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))
        ) : (
          <div
            className={`grid grid-cols-1 gap-6 items-stretch ${
              events.items.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"
            }`}
          >
            {events.items.map((event, idx) => (
              <Reveal key={event.id} staggerIndex={idx} className="h-full">
                <article className="card-hover-lift h-full bg-[var(--color-white)] border border-[var(--color-sand)] rounded-[16px] p-6 flex flex-col justify-between gap-5 shadow-xs hover:border-[var(--color-primary)]/75">
                  <div className="space-y-4">
                    {event.photos && event.photos.length > 0 && (
                      <EventPhotoGallery photos={event.photos} />
                    )}

                    <div className="space-y-2.5">
                      <div className="flex items-center gap-2 text-[13px] font-medium text-[var(--color-primary-active)]">
                        <Calendar
                          className="w-4 h-4 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{event.date}</span>
                      </div>

                      <h3 className="text-[24px] font-semibold leading-[1.2] text-[var(--color-text)]">
                        {event.title}
                      </h3>

                      {event.subtitle && (
                        <p className="text-[14px] font-medium text-[var(--color-brown)]">
                          {event.subtitle}
                        </p>
                      )}

                      <p className="text-[16px] leading-[1.65] text-[var(--color-text-secondary)]">
                        {event.description}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[var(--color-border)]">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 min-h-[44px] w-full px-5 py-2.5 rounded-full border border-[var(--color-primary)] bg-[var(--color-surface)] text-[var(--color-brown)] text-[14px] font-medium hover:bg-[var(--color-brown)] hover:text-[var(--color-white)] transition-colors"
                    >
                      <MessageCircle
                        className="w-4 h-4 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{events.ctaLabel}</span>
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
