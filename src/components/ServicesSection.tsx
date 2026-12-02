import { useState } from "react";
import {
  ArrowRight,
  ChevronDown,
  Cpu,
  HeartPulse,
  MessageCircle,
  Sparkles,
  Syringe,
} from "lucide-react";
import { SITE_CONFIG, type ProcedureCategory } from "../config";
import { Reveal } from "./Reveal";

interface ServicesSectionProps {
  onSelectProcedure: (procedureName: string) => void;
}

interface CompactProcedure {
  id: string;
  name: string;
  category: string;
  description: string;
}

function getCategoryIcon(category: string) {
  switch (category) {
    case "Injetáveis":
      return Syringe;
    case "Tecnologias":
      return Cpu;
    case "Corporais":
    case "Procedimentos Corporais":
      return HeartPulse;
    default:
      return Sparkles;
  }
}

export function ServicesSection({ onSelectProcedure }: ServicesSectionProps) {
  const { services, bodyTreatments, contact } = SITE_CONFIG;
  const defaultCategory = services.categories[0] ?? "Injetáveis";

  const [selectedCategory, setSelectedCategory] =
    useState<ProcedureCategory>(defaultCategory);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const bodyAsCompact: CompactProcedure[] = bodyTreatments.items.map((item) => ({
    id: `body-${item.id}`,
    name: item.name,
    category:
      item.group === "Procedimentos Corporais"
        ? "Corporais"
        : "Regenerativos",
    description: item.description,
  }));

  const allProcedures: CompactProcedure[] = [
    ...services.items.map((item) => ({
      id: item.id,
      name: item.name,
      category: item.category,
      description: item.description,
    })),
    ...bodyAsCompact,
  ];

  const filteredProcedures: CompactProcedure[] =
    selectedCategory === "Todos"
      ? allProcedures
      : selectedCategory === "Corporais"
      ? bodyTreatments.items
          .filter((item) => item.group === "Procedimentos Corporais")
          .map((item) => ({
            id: `body-${item.id}`,
            name: item.name,
            category: "Corporais",
            description: item.description,
          }))
      : selectedCategory === "Regenerativos"
      ? [
          ...services.items
            .filter((item) => item.category === "Regenerativos")
            .map((item) => ({
              id: item.id,
              name: item.name,
              category: item.category,
              description: item.description,
            })),
          ...bodyTreatments.items
            .filter((item) => item.group === "Protocolos Regenerativos")
            .map((item) => ({
              id: `body-${item.id}`,
              name: item.name,
              category: "Regenerativos",
              description: item.description,
            })),
        ]
      : services.items
          .filter((item) => item.category === selectedCategory)
          .map((item) => ({
            id: item.id,
            name: item.name,
            category: item.category,
            description: item.description,
          }));

  const handleSelectCategory = (category: ProcedureCategory) => {
    setSelectedCategory(category);
    setExpandedId(null);
  };

  const toggleCard = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const sanitizedWhatsapp = contact.whatsappNumber.replace(/\D/g, "");
  const whatsappUrl = `https://wa.me/${sanitizedWhatsapp}?text=${encodeURIComponent(
    contact.whatsappDefaultMessage
  )}`;

  return (
    <section
      id="servicos"
      className="scroll-mt-18 bg-[var(--color-white)] py-10 md:py-14 lg:py-16"
    >
      <span id="procedimentos" className="scroll-mt-18" aria-hidden="true" />

      <div className="w-[min(100%-32px,1200px)] mx-auto">
        <Reveal>
          <div className="flex flex-col gap-5 mb-6 lg:mb-8">
            <div className="max-w-2xl">
              <p className="text-[12px] tracking-[0.06em] text-[var(--color-primary-active)] font-medium mb-1.5">
                {services.eyebrow}
              </p>
              <h2 className="text-[clamp(1.7rem,3.2vw,2.45rem)] font-semibold leading-[1.12] tracking-[-0.015em] text-[var(--color-text)] mb-2">
                {services.title}
              </h2>
              <p className="text-[15px] leading-[1.55] text-[var(--color-text-secondary)]">
                {services.subtitle}
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filtrar procedimentos por categoria"
              className="flex flex-nowrap gap-2 overflow-x-auto snap-x snap-mandatory pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {services.categories.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleSelectCategory(category)}
                    className={`snap-start min-h-[42px] px-4 py-2 rounded-full border text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? "bg-[var(--color-brown)] border-[var(--color-brown)] text-[var(--color-white)] shadow-xs"
                        : "bg-[var(--color-beige-soft)] border-[var(--color-sand)] text-[var(--color-text-secondary)] hover:border-[var(--color-primary)] hover:text-[var(--color-text)]"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <div
          key={selectedCategory}
          role="tabpanel"
          aria-label={`Procedimentos na categoria ${selectedCategory}`}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 lg:gap-4 items-start"
        >
          {filteredProcedures.map((procedure, idx) => {
            const isOpen = expandedId === procedure.id;
            const CategoryIcon = getCategoryIcon(procedure.category);
            const staggerDelayMs = Math.min(idx, 7) * 35;

            return (
              <article
                key={procedure.id}
                style={{ animationDelay: `${staggerDelayMs}ms` }}
                className={`procedure-card-enter rounded-[14px] border transition-colors ${
                  isOpen
                    ? "bg-[var(--color-beige-soft)]/70 border-[var(--color-primary)] shadow-xs"
                    : "bg-[var(--color-surface)] border-[var(--color-border)] hover:border-[var(--color-primary)]/75"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleCard(procedure.id)}
                  aria-expanded={isOpen}
                  aria-controls={`proc-panel-${procedure.id}`}
                  className="w-full min-h-[78px] px-4 py-3 text-left flex items-center justify-between gap-3 rounded-[14px]"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      aria-hidden="true"
                      className={`w-9 h-9 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                        isOpen
                          ? "bg-[var(--color-brown)] border-[var(--color-brown)] text-[var(--color-primary)]"
                          : "bg-[var(--color-white)] border-[var(--color-sand)] text-[var(--color-primary-active)]"
                      }`}
                    >
                      <CategoryIcon className="w-4 h-4" />
                    </span>

                    <div className="min-w-0">
                      <span className="block text-[11px] tracking-[0.06em] uppercase font-medium text-[var(--color-primary-active)]">
                        {procedure.category}
                      </span>
                      <h3 className="text-[18px] lg:text-[19px] font-semibold leading-[1.2] text-[var(--color-text)]">
                        {procedure.name}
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
                  id={`proc-panel-${procedure.id}`}
                  data-open={isOpen}
                  className="accordion-panel"
                >
                  <div className="accordion-panel-inner">
                    <div className="px-4 pb-4 pt-2 border-t border-[var(--color-sand)]/70 space-y-3">
                      <p className="text-[14px] leading-[1.55] text-[var(--color-text-secondary)]">
                        {procedure.description}
                      </p>

                      <button
                        type="button"
                        onClick={() => onSelectProcedure(procedure.name)}
                        className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-full bg-[var(--color-brown)] text-[var(--color-white)] text-[13px] font-medium hover:bg-[var(--color-brown-hover)] transition-colors"
                      >
                        <span>{services.ctaLabel}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[var(--color-primary)]" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-7 pt-5 border-t border-[var(--color-border)] flex justify-center">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 rounded-full bg-[var(--color-primary)] text-[var(--color-obsidian)] text-[15px] font-medium hover:bg-[var(--color-champagne)] transition-colors shadow-xs"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{services.ctaLabel}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
