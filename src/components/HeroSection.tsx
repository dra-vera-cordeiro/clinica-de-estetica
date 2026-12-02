import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "../config";

export function HeroSection() {
  const [imageFailed, setImageFailed] = useState(false);
  const { hero, contact } = SITE_CONFIG;

  const sanitizedWhatsapp = contact.whatsappNumber.replace(/\D/g, "");
  const whatsappUrl = `https://wa.me/${sanitizedWhatsapp}?text=${encodeURIComponent(
    contact.whatsappDefaultMessage
  )}`;

  return (
    <section
      id="topo"
      className="relative overflow-hidden bg-[var(--color-obsidian)] w-full min-h-[100svh] lg:min-h-[680px] xl:min-h-[740px] flex flex-col justify-between"
    >
      {hero.image && !imageFailed && (
        <img
          src={hero.image}
          alt={hero.imageAlt}
          width={1920}
          height={1080}
          loading="eager"
          fetchPriority="high"
          decoding="sync"
          referrerPolicy="no-referrer"
          onError={() => setImageFailed(true)}
          className="absolute inset-0 w-full h-full object-cover object-[62%_20%] md:object-[center_20%]"
        />
      )}

      <div aria-hidden="true" className="absolute inset-0 bg-[#15100D]/24" />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#120C09]/60 via-transparent to-transparent"
      />

      <div className="relative z-10 w-[min(100%-32px,1200px)] mx-auto flex-1 flex flex-col justify-center pt-24 pb-10">
        <div className="hero-fade-in max-w-3xl w-full mx-auto text-center flex flex-col items-center">
          <p className="text-[13px] sm:text-[14px] tracking-[0.06em] text-[var(--color-champagne)] font-medium mb-3 [text-shadow:0_1px_10px_rgba(18,12,9,0.75)]">
            {hero.eyebrow}
          </p>

          <h1 className="text-[clamp(2.25rem,5vw,4.15rem)] font-semibold leading-[1.06] tracking-[-0.015em] text-[var(--color-white)] mb-4 sm:mb-5 [text-shadow:0_2px_18px_rgba(18,12,9,0.72)]">
            {hero.headline}
          </h1>

          <p className="text-[16px] sm:text-[18px] leading-[1.65] text-[var(--color-white)] max-w-[56ch] mx-auto mb-8 sm:mb-10 [text-shadow:0_1px_12px_rgba(18,12,9,0.75)]">
            {hero.description}
          </p>

          <div className="flex flex-col sm:flex-row w-full sm:w-auto items-stretch sm:items-center justify-center gap-3 sm:gap-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3 rounded-full bg-[var(--color-primary)] text-[var(--color-obsidian)] text-[15px] font-medium hover:bg-[var(--color-champagne)] transition-colors whitespace-nowrap shrink-0"
            >
              <span>{hero.primaryCta}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href="#servicos"
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-full border border-[var(--color-primary)]/55 bg-[#15100D]/45 md:backdrop-blur-xs text-[var(--color-white)] text-[15px] font-medium hover:bg-[var(--color-white)]/12 transition-colors whitespace-nowrap shrink-0"
            >
              <span>{hero.secondaryCta}</span>
            </a>
          </div>
        </div>
      </div>

      <div className="relative z-10 border-t border-[var(--color-primary)]/25 bg-[#120C09]/75 md:backdrop-blur-xs">
        <div className="w-[min(100%-32px,1200px)] mx-auto py-3.5 flex flex-col sm:flex-row items-center justify-center sm:justify-between gap-2 sm:gap-6 text-[13px] sm:text-[14px] text-[var(--color-champagne)] text-center">
          {hero.stripItems.map((item, idx) => (
            <span key={item} className="flex items-center gap-6">
              <span>{item}</span>
              {idx < hero.stripItems.length - 1 && (
                <span
                  aria-hidden="true"
                  className="hidden sm:inline-block w-1 h-1 rounded-full bg-[var(--color-primary)]"
                />
              )}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
