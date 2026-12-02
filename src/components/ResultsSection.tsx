import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Image as ImageIcon } from "lucide-react";
import { SITE_CONFIG } from "../config";
import { MediaSlot } from "./MediaSlot";
import { Reveal } from "./Reveal";

interface ResultPhotoSlotProps {
  src?: string;
  alt: string;
}

function ResultPhotoSlot({ src, alt }: ResultPhotoSlotProps) {
  const [failed, setFailed] = useState(false);
  const cleanSrc = src?.trim() ?? "";

  useEffect(() => {
    setFailed(false);
  }, [cleanSrc]);

  const showImage = Boolean(cleanSrc) && !failed;

  return (
    <div className="relative aspect-[4/5] w-full rounded-[16px] bg-[#362017] border border-[var(--color-primary)]/30 overflow-hidden flex items-center justify-center">
      {showImage ? (
        <img
          src={cleanSrc}
          alt={alt}
          width={400}
          height={500}
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="absolute inset-0 w-full h-full object-cover rounded-[inherit]"
        />
      ) : (
        <ImageIcon
          strokeWidth={1.25}
          className="w-7 h-7 text-[var(--color-primary)]/45"
          aria-hidden="true"
        />
      )}
    </div>
  );
}

function CombinedResultPhoto({
  src,
  alt,
  fitMode = "cover",
}: {
  src: string;
  alt: string;
  fitMode?: "cover" | "contain";
}) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (!src || failed) {
    return (
      <div className="relative aspect-[4/5] w-full rounded-[12px] bg-[#362017] border border-[var(--color-primary)]/30 flex items-center justify-center">
        <ImageIcon
          strokeWidth={1.25}
          className="w-7 h-7 text-[var(--color-primary)]/45"
          aria-hidden="true"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative aspect-[4/5] w-full rounded-[12px] border border-[var(--color-primary)]/30 overflow-hidden ${
        fitMode === "contain" ? "bg-white" : "bg-[#362017]"
      }`}
    >
      <img
        src={src}
        alt={alt}
        width={800}
        height={1000}
        loading="eager"
        decoding="sync"
        fetchPriority="high"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`w-full h-full ${
          fitMode === "contain" ? "object-contain" : "object-cover object-center"
        }`}
      />
    </div>
  );
}

export function ResultsSection() {
  const { results } = SITE_CONFIG;
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const totalCases = results.cases.length;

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
    if (!track || totalCases === 0) return;

    const clamped = Math.max(0, Math.min(totalCases - 1, targetIndex));
    const child = track.children.item(clamped) as HTMLElement | null;
    if (!child) return;

    track.scrollTo({
      left: child.offsetLeft,
      behavior: "smooth",
    });
    setActiveIndex(clamped);
  };

  const handlePrev = () => {
    scrollToIndex(activeIndex <= 0 ? totalCases - 1 : activeIndex - 1);
  };

  const handleNext = () => {
    scrollToIndex(activeIndex >= totalCases - 1 ? 0 : activeIndex + 1);
  };

  if (!results.mostrarAntesDepois) {
    return null;
  }

  return (
    <section
      id="resultados"
      className="scroll-mt-18 bg-[var(--color-obsidian)] text-[var(--color-white)] py-20 lg:py-24"
    >
      <div className="w-[min(100%-32px,1200px)] mx-auto">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 lg:mb-12">
            <div>
              <p className="text-[13px] tracking-[0.06em] text-[var(--color-primary)] font-medium mb-2">
                {results.eyebrow}
              </p>
              <h2 className="text-[clamp(1.85rem,3.4vw,2.625rem)] font-semibold leading-[1.12] tracking-[-0.015em] text-[var(--color-white)] max-w-xl">
                {results.title}
              </h2>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-end gap-4 justify-between md:justify-end">
              <p className="text-[16px] leading-[1.65] text-[var(--color-champagne)] max-w-md">
                {results.subtitle}
              </p>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Resultado anterior"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-[var(--color-primary)]/45 bg-[var(--color-brown)] text-[var(--color-white)] hover:border-[var(--color-primary)] hover:bg-[var(--color-brown-hover)] transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Próximo resultado"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-[var(--color-primary)]/45 bg-[var(--color-brown)] text-[var(--color-white)] hover:border-[var(--color-primary)] hover:bg-[var(--color-brown-hover)] transition-colors"
                >
                  <ChevronRight className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal>
          <div
            ref={trackRef}
            onScroll={updateActiveIndex}
            role="region"
            aria-roledescription="carousel"
            aria-label="Carrossel de resultados antes e depois"
            className="flex flex-nowrap gap-5 lg:gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {results.cases.map((item) => (
              <div
                key={item.id}
                className="snap-start shrink-0 w-[86%] sm:w-[70%] md:w-[calc(50%-10px)] lg:w-[calc(45%)] flex"
              >
                <article className="card-hover-lift h-full w-full rounded-[16px] border border-[var(--color-primary)]/25 bg-[var(--color-brown)] p-5 sm:p-6 flex flex-col justify-between gap-4 hover:border-[var(--color-primary)]/60">
                  {item.combinedImage ? (
                    <CombinedResultPhoto
                      src={item.combinedImage}
                      alt={item.combinedImageAlt ?? item.procedureLegend}
                      fitMode={item.fitMode}
                    />
                  ) : (
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-2">
                        <ResultPhotoSlot
                          src={item.beforeImage}
                          alt={
                            item.beforeImageAlt ??
                            `${results.beforeLabel} · ${item.procedureLegend}`
                          }
                        />
                        <p className="text-[14px] font-medium text-[var(--color-champagne)]">
                          {results.beforeLabel}
                        </p>
                      </div>

                      <div className="space-y-2">
                        <ResultPhotoSlot
                          src={item.afterImage}
                          alt={
                            item.afterImageAlt ??
                            `${results.afterLabel} · ${item.procedureLegend}`
                          }
                        />
                        <p className="text-[14px] font-medium text-[var(--color-primary)]">
                          {results.afterLabel}
                        </p>
                      </div>
                    </div>
                  )}

                  <div className="pt-3 border-t border-[var(--color-primary)]/20 space-y-1.5">
                    <p className="text-[16px] font-medium leading-[1.4] text-[var(--color-white)]">
                      {item.procedureLegend}
                    </p>
                    {item.description && (
                      <p className="text-[14px] leading-[1.55] text-[var(--color-champagne)]/90">
                        {item.description}
                      </p>
                    )}
                  </div>
                </article>
              </div>
            ))}
          </div>
        </Reveal>

        <div
          className="mt-6 flex items-center justify-center gap-2"
          aria-label="Indicadores do carrossel de antes e depois"
        >
          {results.cases.map((item, idx) => {
            const isCurrent = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToIndex(idx)}
                aria-label={`Ver resultado ${idx + 1}: ${item.procedureLegend}`}
                aria-current={isCurrent ? "true" : undefined}
                className={`h-2.5 rounded-full transition-all ${
                  isCurrent
                    ? "w-7 bg-[var(--color-primary)]"
                    : "w-2.5 bg-[var(--color-primary)]/35 hover:bg-[var(--color-primary)]/70"
                }`}
              />
            );
          })}
        </div>

        <p className="mt-6 text-[14px] text-[var(--color-champagne)] text-center">
          {results.disclaimer}
        </p>

        {/* Galeria com as fotos reais da clínica enviadas */}
        <div className="mt-14 pt-12 border-t border-[var(--color-primary)]/20">
          <Reveal>
            <h3 className="text-[26px] lg:text-[30px] font-semibold text-[var(--color-white)] mb-6">
              {results.galleryHeading}
            </h3>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {results.galleryPhotos.map((photo, idx) => (
              <Reveal key={photo.id} staggerIndex={idx}>
                <figure className="space-y-2.5">
                  <MediaSlot
                    src={photo.src}
                    alt={photo.alt}
                    width={480}
                    height={600}
                    className="aspect-[4/5] w-full rounded-[16px] bg-[var(--color-brown)] border border-[var(--color-primary)]/25"
                  />
                  <figcaption className="text-[14px] leading-[1.5] text-[var(--color-champagne)]">
                    {photo.caption}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
