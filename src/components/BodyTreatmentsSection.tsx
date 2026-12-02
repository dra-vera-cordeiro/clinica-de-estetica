import { useState } from "react";
import {
  ArrowRight,
  ChevronDown,
  HeartPulse,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { SITE_CONFIG } from "../config";
import { MediaSlot } from "./MediaSlot";
import { Reveal } from "./Reveal";

interface BodyTreatmentsSectionProps {
  onSelectProcedure: (procedureName: string) => void;
}

export function BodyTreatmentsSection({
  onSelectProcedure,
}: BodyTreatmentsSectionProps) {
  const { bodyTreatments, contact } = SITE_CONFIG;

  const groupNames = [
    "Protocolos Regenerativos",
    "Procedimentos Corporais",
  ] as const;

  const [selectedGroup, setSelectedGroup] = useState<string>(groupNames[0]);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filteredItems =
    selectedGroup === "Todos"
      ? bodyTreatments.items
      : bodyTreatments.items.filter((item) => item.group === selectedGroup);

  const handleSelectGroup = (group: string) => {
    setSelectedGroup(group);
    setExpandedId(null);
  };

  const toggleItem = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const sanitizedWhatsapp = contact.whatsappNumber.replace(/\D/g, "");
  const whatsappUrl = `https://wa.me/${sanitizedWhatsapp}?text=${encodeURIComponent(
    contact.whatsappDefaultMessage
  )}`;

  return (
    <section
      id="corporais"
      className="scroll-mt-18 bg-[var(--color-surface)] py-10 md:py-14 lg:py-16 border-t border-[var(--color-border)]"
    >
      <div className="w-[min(100%-32px,1200px)] mx-auto">
        <Reveal>
          <div className="max-w-2xl mb-6 lg:mb-8">
            <p className="text-[12px] tracking-[0.06em] text-[var(--color-primary-active)] font-medium mb-1.5">
              {bodyTreatments.eyebrow}
            </p>
            <h2 className="text-[clamp(1.7rem,3.2vw,2.45rem)] font-semibold leading-[1.12] tracking-[-0.015em] text-[var(--color-text)] mb-2">
              {bodyTreatments.title}
            </h2>
            <p className="text-[15px] leading-[1.55] text-[var(--color-text-secondary)]">
              {bodyTreatments.subtitle}
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          <Reveal className="lg:col-span-5" staggerIndex={0}>
            <MediaSlot
              src={bodyTreatments.featuredImage}
              alt={bodyTreatments.featuredImageAlt}
              width={640}
              height={853}
              imgClassName="object-center"
              className="aspect-[4/3] sm:aspect-[3/4] max-w-[320px] sm:max-w-[380px] lg:max-w-none mx-auto w-full rounded-[16px] bg-gradient-to-br from-[#EDE4D8] via-[#E5DACB] to-[#DDD0BF] border border-[var(--color-sand)] shadow-xs"
            />
          </Reveal>

          <Reveal className="lg:col-span-7 space-y-5" staggerIndex={1}>
            <div
              role="tablist"
              aria-label="Filtrar protocolos corporais e regenerativos"
              className="flex flex-nowrap gap-2 overflow-x-auto snap-x snap-mandatory pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {[...groupNames, "Todos"].map((group) => {
                const active = selectedGroup === group;
                return (
                  <button
                    key={group}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleSelectGroup(group)}
                    className={`snap-start min-h-[42px] px-4 py-2 rounded-full border text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? "bg-[var(--color-brown)] border-[var(--color-brown)] text-[var(--color-white)] shadow-xs"
                        : "bg-[var(--color-white)] border-[var(--color-sand)] text-[var(--color-text-secondary)] hover:border-[var(--color-primary)] hover:text-[var(--color-text)]"
                    }`}
                  >
                    {group}
                  </button>
                );
              })}
            </div>

            <div
              key={selectedGroup}
              role="tabpanel"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 items-start"
            >
              {filteredItems.map((item, idx) => {
                const isOpen = expandedId === item.id;
                const Icon =
                  item.group === "Procedimentos Corporais"
                    ? HeartPulse
                    : Sparkles;
                const staggerDelayMs = Math.min(idx, 5) * 35;

                return (
                  <article
                    key={item.id}
                    style={{ animationDelay: `${staggerDelayMs}ms` }}
                    className={`procedure-card-enter rounded-[14px] border transition-colors ${
                      isOpen
                        ? "bg-[var(--color-beige-soft)]/80 border-[var(--color-primary)] shadow-xs sm:col-span-2 lg:col-span-3"
                        : "bg-[var(--color-white)] border-[var(--color-sand)] hover:border-[var(--color-primary)]/75"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      aria-expanded={isOpen}
                      aria-controls={`body-panel-${item.id}`}
                      className="w-full min-h-[78px] px-3.5 py-2.5 text-left flex items-center justify-between gap-2.5 rounded-[14px]"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          aria-hidden="true"
                          className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                            isOpen
                              ? "bg-[var(--color-brown)] border-[var(--color-brown)] text-[var(--color-primary)]"
                              : "bg-[var(--color-surface)] border-[var(--color-sand)] text-[var(--color-primary-active)]"
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                        </span>

                        <div className="min-w-0">
                          <span className="block text-[11px] tracking-[0.05em] uppercase font-medium text-[var(--color-primary-active)] truncate">
                            {item.group === "Procedimentos Corporais"
                              ? "Corporais"
                              : "Regenerativos"}
                          </span>
                          <h3 className="text-[17px] font-semibold leading-[1.2] text-[var(--color-text)]">
                            {item.name}
                          </h3>
                        </div>
                      </div>

                      <ChevronDown
                        aria-hidden="true"
                        className={`w-4 h-4 text-[var(--color-brown)] shrink-0 transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    <div
                      id={`body-panel-${item.id}`}
                      data-open={isOpen}
                      className="accordion-panel"
                    >
                      <div className="accordion-panel-inner">
                        <div className="px-4 pb-4 pt-2 border-t border-[var(--color-sand)]/70 space-y-3">
                          <p className="text-[14px] leading-[1.55] text-[var(--color-text-secondary)]">
                            {item.description}
                          </p>

                          <button
                            type="button"
                            onClick={() => onSelectProcedure(item.name)}
                            className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-full bg-[var(--color-brown)] text-[var(--color-white)] text-[13px] font-medium hover:bg-[var(--color-brown-hover)] transition-colors"
                          >
                            <span>{bodyTreatments.ctaLabel}</span>
                            <ArrowRight
                              className="w-3.5 h-3.5 text-[var(--color-primary)]"
                              aria-hidden="true"
                            />
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="pt-2 flex justify-start">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 rounded-full bg-[var(--color-primary)] text-[var(--color-obsidian)] text-[15px] font-medium hover:bg-[var(--color-champagne)] transition-colors shadow-xs w-full sm:w-auto"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{bodyTreatments.ctaLabel}</span>
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
