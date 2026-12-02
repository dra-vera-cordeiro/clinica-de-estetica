import { useEffect, useState } from "react";
import { Instagram, Menu, X } from "lucide-react";
import { SITE_CONFIG } from "../config";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setMobileMenuOpen(false);
  const { brand, contact, navigation, results } = SITE_CONFIG;
  const visibleLinks = navigation.links.filter(
    (link) => results.mostrarAntesDepois || link.href !== "#resultados"
  );

  const solidHeader = isScrolled || mobileMenuOpen;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
        solidHeader
          ? "bg-[var(--color-white)]/96 backdrop-blur-sm border-b border-[var(--color-border)]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="w-[min(100%-32px,1240px)] mx-auto h-18 flex items-center justify-between gap-3 sm:gap-5">
        <a
          href="#topo"
          className={`flex items-center text-[19px] sm:text-[21px] font-semibold tracking-[-0.01em] font-serif-display whitespace-nowrap shrink-0 rounded-sm transition-colors ${
            solidHeader
              ? "text-[var(--color-text)]"
              : "text-[var(--color-white)] [text-shadow:0_1px_10px_rgba(18,12,9,0.75)]"
          }`}
        >
          <span>{brand.shortName}</span>
        </a>

        <nav
          aria-label="Navegação principal"
          className={`hidden xl:flex items-center gap-5 text-[14px] transition-colors ${
            solidHeader
              ? "text-[var(--color-text-secondary)]"
              : "text-[var(--color-white)] font-medium [text-shadow:0_1px_10px_rgba(18,12,9,0.8)]"
          }`}
        >
          {visibleLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`py-2 hover:underline underline-offset-4 decoration-[var(--color-primary)] transition-colors whitespace-nowrap shrink-0 ${
                solidHeader
                  ? "hover:text-[var(--color-text)]"
                  : "hover:text-[var(--color-white)]"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <a
            href={contact.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Instagram ${contact.instagramHandle}`}
            title={`Instagram ${contact.instagramHandle}`}
            className={`hidden sm:inline-flex items-center justify-center w-10 h-10 rounded-full border transition-colors shrink-0 ${
              solidHeader
                ? "border-[var(--color-sand)] text-[var(--color-brown)] hover:border-[var(--color-primary)] hover:bg-[var(--color-beige-soft)]"
                : "border-[var(--color-white)]/45 text-[var(--color-white)] bg-[#15100D]/28 hover:bg-[#15100D]/50"
            }`}
          >
            <Instagram className="w-4 h-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            className={`xl:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border transition-colors ${
              solidHeader
                ? "border-[var(--color-border)] text-[var(--color-text)] hover:bg-[var(--color-surface)]"
                : "border-[var(--color-primary)]/40 text-[var(--color-white)] bg-[#15100D]/45 hover:bg-[#15100D]/70"
            }`}
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="xl:hidden border-t border-[var(--color-border)] bg-[var(--color-white)] px-5 py-4 space-y-3 shadow-md"
        >
          <nav
            aria-label="Menu de navegação móvel"
            className="flex flex-col text-[16px] text-[var(--color-text)]"
          >
            {visibleLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="min-h-[44px] flex items-center py-2 border-b border-[var(--color-border)]/70 last:border-b-0"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="pt-1 flex">
            <a
              href={contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
              className="w-full inline-flex items-center justify-center gap-2 min-h-[46px] px-4 py-2.5 rounded-full border border-[var(--color-sand)] text-[var(--color-brown)] text-[14px] font-medium"
            >
              <Instagram className="w-4 h-4" aria-hidden="true" />
              <span>{contact.instagramHandle}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
