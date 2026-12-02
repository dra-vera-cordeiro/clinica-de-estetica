import { Instagram, MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "../config";

export function Footer() {
  const { brand, contact, footer, legal, navigation, results } = SITE_CONFIG;

  const visibleLinks = navigation.links.filter(
    (link) => results.mostrarAntesDepois || link.href !== "#resultados"
  );

  const sanitizedWhatsapp = contact.whatsappNumber.replace(/\D/g, "");
  const directWhatsappUrl = `https://wa.me/${sanitizedWhatsapp}?text=${encodeURIComponent(
    contact.whatsappDefaultMessage
  )}`;

  return (
    <footer className="bg-[var(--color-obsidian)] text-[var(--color-champagne)] border-t border-[var(--color-primary)]/25 pt-14 pb-10">
      <div className="w-[min(100%-32px,1200px)] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-[var(--color-primary)]/20">
          <div className="space-y-4">
            <p className="font-serif-display text-[21px] font-semibold leading-tight text-[var(--color-white)]">
              {brand.name}
            </p>

            <p className="text-[15px] leading-[1.65] text-[var(--color-beige)]/90 max-w-xs">
              {footer.description}
            </p>
          </div>

          <div>
            <h3 className="text-[19px] font-semibold text-[var(--color-white)] mb-3.5">
              {footer.navHeading}
            </h3>
            <ul className="space-y-1 text-[15px] text-[var(--color-beige)]/90">
              <li>
                <a
                  href="#topo"
                  className="inline-flex items-center min-h-[38px] hover:text-[var(--color-primary)] transition-colors"
                >
                  {navigation.homeLabel}
                </a>
              </li>
              {visibleLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex items-center min-h-[38px] hover:text-[var(--color-primary)] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[19px] font-semibold text-[var(--color-white)] mb-3.5">
              {footer.unitsHeading}
            </h3>
            <ul className="space-y-4 text-[14px] leading-[1.55] text-[var(--color-beige)]/90">
              {contact.units.map((unit) => (
                <li key={unit.id}>
                  <p className="font-medium text-[var(--color-primary)]">
                    {unit.label}
                  </p>
                  <p className="mt-0.5">{unit.address}</p>
                  {unit.complement && (
                    <p className="text-[13px] text-[var(--color-champagne)]/75">
                      {unit.complement}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[19px] font-semibold text-[var(--color-white)] mb-3.5">
              {footer.contactHeading}
            </h3>
            <ul className="space-y-3 text-[15px] text-[var(--color-beige)]/90 mb-5">
              <li className="tabular-nums">{contact.phoneDisplay}</li>
              <li>
                <a
                  href={contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 min-h-[38px] text-[var(--color-primary)] hover:underline"
                >
                  <Instagram className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{contact.instagramHandle}</span>
                </a>
              </li>
            </ul>

            <a
              href={directWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-[var(--color-primary)] text-[var(--color-obsidian)] text-[14px] font-medium hover:bg-[var(--color-champagne)] transition-colors"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{footer.whatsappButtonLabel}</span>
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[13px] text-[var(--color-champagne)]/80">
          <p>
            © {legal.copyrightYear} {brand.name}. {legal.copyrightText}
          </p>
          <p>{legal.professionalTitle}</p>
        </div>
      </div>
    </footer>
  );
}
