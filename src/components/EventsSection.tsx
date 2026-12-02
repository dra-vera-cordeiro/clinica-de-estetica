import { useCallback, useEffect, useRef, useState } from "react";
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
}: {
  photos: NonNullable<EventItem["photos"]>;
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
    <div className="space-y-2">
      <div className="relative w-full aspect-[5/4] overflow-hidden rounded-[10px] bg-[var(--color-obsidian)] border border-[var(--color-sand)]">
        <img
          src={current.src}
          alt={current.alt}
          width={640}
          height={512}
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-[center_20%]"
        />

        {hasMultiple && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Foto anterior do evento"
              className="absolute left-2 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#15100D]/70 text-[var(--color-white)] border border-[var(--color-white)]/25 hover:bg-[#15100D]/90 transition-colors"
            >
              <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Próxima foto do evento"
              className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#15100D]/70 text-[var(--color-white)] border border-[var(--color-white)]/25 hover:bg-[#15100D]/90 transition-colors"
            >
              <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>

            <span className="absolute right-2 bottom-2 px-2 py-0.5 rounded-full bg-[#15100D]/75 text-[11px] font-medium text-[var(--color-white)] tabular-nums">
              {activeIdx + 1}/{photos.length}
            </span>
          </>
        )}
      </div>

      {hasMultiple && (
        <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {photos.map((photo, idx) => {
            const isSelected = idx === activeIdx;
            return (
              <button
                key={photo.src}
                type="button"
                onClick={() => setActiveIdx(idx)}
                aria-label={`Ver foto ${idx + 1} do evento`}
                aria-current={isSelected ? "true" : undefined}
                className={`relative w-8 h-8 shrink-0 rounded-[6px] overflow-hidden border transition-all ${
                  isSelected
                    ? "border-[var(--color-primary)] opacity-100"
                    : "border-transparent opacity-60 hover:opacity-95"
                }`}
              >
                <img
                  src={photo.src}
                  alt=""
                  width={64}
                  height={64}
                  loading="eager"
                  decoding="sync"
                  fetchPriority="high"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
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
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const sanitizedWhatsapp = contact.whatsappNumber.replace(/\D/g, "");
  const whatsappUrl = `https://wa.me/${sanitizedWhatsapp}?text=${encodeURIComponent(
    contact.whatsappDefaultMessage
  )}`;

  const totalEvents = events.items.length;

  const updateActiveIndex = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const children = Array.from(track.children) as HTMLElement[];
    if (children.length === 0) return;

    let closestIdx = 0;
    let minDiff = Infinity;
    const scrollLeft = track.scrollLeft;

    children.forEach((child, idx) => {
      const diff = Math.abs(child.offsetLeft - scrollLeft);
      if (diff < minDiff) {
        minDiff = diff;
        closestIdx = idx;
      }
    });

    setActiveIndex(closestIdx);
  }, []);

  useEffect(() => {
    window.addEventListener("resize", updateActiveIndex);
    return () => window.removeEventListener("resize", updateActiveIndex);
  }, [updateActiveIndex]);

  const scrollToIndex = (targetIndex: number) => {
    const track = trackRef.current;
    if (!track || totalEvents === 0) return;

    const clamped = Math.max(0, Math.min(totalEvents - 1, targetIndex));
    const child = track.children.item(clamped) as HTMLElement | null;
    if (!child) return;

    track.scrollTo({
      left: child.offsetLeft,
      behavior: "smooth",
    });
    setActiveIndex(clamped);
  };

  const handlePrev = () => {
    scrollToIndex(activeIndex <= 0 ? totalEvents - 1 : activeIndex - 1);
  };

  const handleNext = () => {
    scrollToIndex(activeIndex >= totalEvents - 1 ? 0 : activeIndex + 1);
  };

  return (
    <section
      id="eventos"
      className="scroll-mt-18 bg-[var(--color-surface)] py-14 lg:py-20 border-t border-[var(--color-border)]"
    >
      <div className="w-[min(100%-32px,1200px)] mx-auto">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 lg:mb-10">
            <div>
              <p className="text-[13px] tracking-[0.06em] text-[var(--color-primary-active)] font-medium mb-1.5">
                {events.eyebrow}
              </p>
              <h2 className="text-[clamp(1.75rem,3.2vw,2.45rem)] font-semibold leading-[1.12] tracking-[-0.015em] text-[var(--color-text)] max-w-xl">
                {events.title}
              </h2>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-end gap-4 justify-between md:justify-end">
              <p className="text-[15px] leading-[1.55] text-[var(--color-text-secondary)] max-w-md">
                {events.subtitle}
              </p>

              {totalEvents > 1 && (
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Evento anterior"
                    className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[var(--color-sand)] bg-[var(--color-white)] text-[var(--color-brown)] hover:border-[var(--color-primary)] hover:bg-[var(--color-brown)] hover:text-[var(--color-white)] transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Próximo evento"
                    className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[var(--color-sand)] bg-[var(--color-white)] text-[var(--color-brown)] hover:border-[var(--color-primary)] hover:bg-[var(--color-brown)] hover:text-[var(--color-white)] transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </Reveal>

        <Reveal>
          <div
            ref={trackRef}
            onScroll={updateActiveIndex}
            role="region"
            aria-roledescription="carousel"
            aria-label="Carrossel de eventos e participações científicas"
            className="flex flex-nowrap gap-4 lg:gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {events.items.map((event) => (
              <div
                key={event.id}
                className="snap-start shrink-0 w-[82%] sm:w-[276px] md:w-[284px] lg:w-[292px] flex"
              >
                <article className="card-hover-lift w-full h-full bg-[var(--color-white)] border border-[var(--color-sand)] rounded-[14px] p-4 flex flex-col justify-between gap-3.5 shadow-xs hover:border-[var(--color-primary)]/75">
                  <div className="space-y-3">
                    {event.photos && event.photos.length > 0 && (
                      <EventPhotoGallery photos={event.photos} />
                    )}

                    <div className="space-y-1.5">
                      <div className="flex items-center gap-1.5 text-[12px] font-medium text-[var(--color-primary-active)]">
                        <Calendar
                          className="w-3.5 h-3.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span className="truncate">{event.date}</span>
                      </div>

                      <h3 className="text-[19px] font-semibold leading-[1.2] text-[var(--color-text)]">
                        {event.title}
                      </h3>

                      {event.subtitle && (
                        <p className="text-[13px] font-medium leading-[1.35] text-[var(--color-brown)]">
                          {event.subtitle}
                        </p>
                      )}

                      <p className="text-[13.5px] leading-[1.5] text-[var(--color-text-secondary)]">
                        {event.description}
                      </p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[var(--color-border)]">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 min-h-[38px] w-full px-4 py-2 rounded-full border border-[var(--color-primary)] bg-[var(--color-surface)] text-[var(--color-brown)] text-[13px] font-medium hover:bg-[var(--color-brown)] hover:text-[var(--color-white)] transition-colors"
                    >
                      <MessageCircle
                        className="w-3.5 h-3.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{events.ctaLabel}</span>
                    </a>
                  </div>
                </article>
              </div>
            ))}
          </div>

          {totalEvents > 1 && (
            <div className="mt-5 flex items-center justify-center gap-2">
              {events.items.map((event, idx) => (
                <button
                  key={event.id}
                  type="button"
                  onClick={() => scrollToIndex(idx)}
                  aria-label={`Ir para evento ${idx + 1}: ${event.title}`}
                  aria-current={activeIndex === idx ? "true" : undefined}
                  className={`h-2 rounded-full transition-all ${
                    activeIndex === idx
                      ? "w-7 bg-[var(--color-primary-active)]"
                      : "w-2 bg-[var(--color-sand)] hover:bg-[var(--color-primary)]/70"
                  }`}
                />
              ))}
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
