import { useEffect, useState, type CSSProperties } from "react";
import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { ServicesSection } from "./components/ServicesSection";
import { BodyTreatmentsSection } from "./components/BodyTreatmentsSection";
import { ResultsSection } from "./components/ResultsSection";
import { AboutSection } from "./components/AboutSection";
import { EventsSection } from "./components/EventsSection";
import { FaqSection } from "./components/FaqSection";
import { BookingSection } from "./components/BookingSection";
import { Footer } from "./components/Footer";
import { WhatsAppFloatingButton } from "./components/WhatsAppFloatingButton";
import { SITE_CONFIG } from "./config";
import {
  areImagesReady,
  onImageProgress,
  preloadAllSiteImages,
} from "./utils/imageLoader";

export default function App() {
  const [selectedProcedure, setSelectedProcedure] = useState<string>(
    SITE_CONFIG.services.items[0].name
  );
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);
  const [imagesReady, setImagesReady] = useState<boolean>(() =>
    areImagesReady()
  );
  const [progress, setProgress] = useState<{ loaded: number; total: number }>({
    loaded: 0,
    total: 0,
  });

  useEffect(() => {
    document.title = SITE_CONFIG.brand.metaTitle;
  }, []);

  useEffect(() => {
    if (imagesReady) return;

    let active = true;
    const unsubscribeProgress = onImageProgress((loaded, total) => {
      if (active) {
        setProgress({ loaded, total });
      }
    });

    preloadAllSiteImages().then(() => {
      if (active) {
        setImagesReady(true);
      }
    });

    return () => {
      active = false;
      unsubscribeProgress();
    };
  }, [imagesReady]);

  useEffect(() => {
    if (!imagesReady) return;
    const hash = window.location.hash.replace(/^#/, "");
    if (hash) {
      requestAnimationFrame(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" });
      });
    }
  }, [imagesReady]);

  useEffect(() => {
    const onQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener("gmp-quota-exceeded", onQuotaExceeded);
    return () =>
      window.removeEventListener("gmp-quota-exceeded", onQuotaExceeded);
  }, []);

  const handleSelectProcedure = (procedureName: string) => {
    setSelectedProcedure(procedureName);
    const el = document.getElementById("agendamento");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  const themeVars = {
    "--color-primary": SITE_CONFIG.colors.primary,
    "--color-primary-hover": SITE_CONFIG.colors.primaryHover,
    "--color-primary-active": SITE_CONFIG.colors.primaryActive,
    "--color-obsidian": SITE_CONFIG.colors.obsidian,
    "--color-brown": SITE_CONFIG.colors.brown,
    "--color-brown-hover": SITE_CONFIG.colors.brownHover,
    "--color-beige": SITE_CONFIG.colors.beige,
    "--color-beige-soft": SITE_CONFIG.colors.beigeSoft,
    "--color-champagne": SITE_CONFIG.colors.champagne,
    "--color-sand": SITE_CONFIG.colors.sand,
    "--color-white": SITE_CONFIG.colors.white,
    "--color-surface": SITE_CONFIG.colors.surface,
    "--color-border": SITE_CONFIG.colors.border,
    "--color-text": SITE_CONFIG.colors.text,
    "--color-text-secondary": SITE_CONFIG.colors.textSecondary,
    "--color-text-muted": SITE_CONFIG.colors.textMuted,
    "--color-error": SITE_CONFIG.colors.error,
    "--color-success": SITE_CONFIG.colors.success,
  } as CSSProperties;

  const progressPercent =
    progress.total > 0
      ? Math.min(100, Math.round((progress.loaded / progress.total) * 100))
      : 12;

  return (
    <div
      style={themeVars}
      className="min-h-screen flex flex-col bg-[var(--color-white)] text-[var(--color-text)]"
    >
      {!imagesReady ? (
        <div
          role="status"
          aria-live="polite"
          aria-busy="true"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[var(--color-obsidian)] text-[var(--color-white)] px-6 text-center"
        >
          <div className="w-full max-w-xs space-y-5">
            <div className="space-y-1.5">
              <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--color-primary)]">
                Estética Avançada
              </p>
              <p className="font-serif-display text-[28px] sm:text-[32px] font-semibold leading-tight text-[var(--color-white)]">
                {SITE_CONFIG.brand.shortName}
              </p>
            </div>

            <div className="w-full h-1 rounded-full bg-[var(--color-brown)] overflow-hidden">
              <div
                className="h-full rounded-full bg-[var(--color-primary)] transition-[width] duration-200 ease-out"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <p className="text-[12px] tracking-[0.04em] text-[var(--color-champagne)]/80 tabular-nums">
              Carregando imagens ({progressPercent}%)
            </p>
          </div>
        </div>
      ) : (
        <>
          <a
            href="#conteudo-principal"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2.5 focus:rounded-lg focus:bg-[var(--color-brown)] focus:text-[var(--color-white)] focus:text-sm focus:font-medium"
          >
            {SITE_CONFIG.navigation.skipToContentLabel}
          </a>

          {mapsQuotaExceeded && (
            <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
              <span>
                Google Maps Platform quota reached. If you are the app owner,
                visit{" "}
                <a
                  href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline font-semibold text-amber-950 hover:text-amber-800"
                >
                  maps developer site
                </a>{" "}
                for instructions to update your account.
              </span>
            </div>
          )}

          <Header />

          <main id="conteudo-principal" className="flex-1">
            <HeroSection />
            <ServicesSection onSelectProcedure={handleSelectProcedure} />
            <BodyTreatmentsSection onSelectProcedure={handleSelectProcedure} />
            <ResultsSection />
            <AboutSection />
            <EventsSection />
            <FaqSection />
            <BookingSection
              selectedProcedure={selectedProcedure}
              onProcedureChange={setSelectedProcedure}
            />
          </main>

          <Footer />
          <WhatsAppFloatingButton />
        </>
      )}
    </div>
  );
}
