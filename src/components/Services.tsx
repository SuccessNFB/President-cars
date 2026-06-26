"use client";

import { useEffect, useRef } from "react";

const services = [
  {
    icon: "◈",
    tag: "Catalogue",
    href: "#catalogue",
    title: "Véhicules à la vente",
    description:
      "Une sélection rigoureuse de véhicules premium, neufs et d'occasion. Berlines, SUV, sportives, utilitaires de prestige.",
    features: ["Expertise certifiée", "Garanties incluses", "Transactions sécurisées"],
    cta: "Voir le catalogue",
  },
  {
    icon: "⊕",
    tag: "Service Signature",
    href: "#importation",
    title: "Importation sur-mesure",
    description:
      "Accédez à des véhicules rares, haut de gamme et introuvables localement. Nous importons depuis l'Allemagne et toute l'Europe.",
    features: ["Sélection avec exigence", "Tarifs négociés", "Accompagnement complet"],
    cta: "En savoir plus",
    highlight: true,
  },
  {
    icon: "◎",
    tag: "Vendre sans tracas",
    href: "#depot-vente",
    title: "Dépôt-Vente",
    description:
      "Vendez votre véhicule sans les tracas. Nous gérons l'intégralité : expertise, mise en valeur, acheteurs, transaction.",
    features: ["Estimation gratuite", "Commission transparente", "Paiement garanti"],
    cta: "Confier mon véhicule",
  },
];

export default function Services() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cards = sectionRef.current?.querySelectorAll<HTMLElement>(".service-card");
    if (!cards) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            el.style.opacity = "1";
            el.style.transform = "translateY(0)";
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.1 }
    );
    cards.forEach((c) => observer.observe(c));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="expertises" className="py-32 md:py-40 px-4 max-w-7xl mx-auto" ref={sectionRef}>
      {/* Header */}
      <div className="mb-20">
        <div className="flex items-center gap-3 mb-6">
          <span className="block w-8 h-px bg-[#c9a84c]" />
          <span className="text-[10px] uppercase tracking-[0.35em] text-[#c9a84c] font-medium">
            Nos expertises
          </span>
        </div>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <h2
            className="font-serif font-light text-[#f5f0e8] leading-[1.0]"
            style={{
              fontFamily: "var(--font-cormorant), serif",
              fontSize: "clamp(2.4rem, 6vw, 5rem)",
            }}
          >
            Trois façons d&apos;accéder
            <br />
            à <em style={{ color: "#c9a84c", fontStyle: "italic" }}>l&apos;exception</em>
          </h2>
          <p className="text-[#6b6b6b] text-sm leading-relaxed max-w-sm font-light tracking-wide">
            Que vous cherchiez, vendiez ou rêViez d&apos;un véhicule rare, nous avons la réponse.
          </p>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {services.map((s, i) => (
          <div
            key={s.title}
            className="service-card group"
            style={{
              opacity: 0,
              transform: "translateY(36px)",
              transition: `opacity 0.9s cubic-bezier(0.32,0.72,0,1) ${i * 120}ms, transform 0.9s cubic-bezier(0.32,0.72,0,1) ${i * 120}ms`,
            }}
          >
            <div
              className={`p-1.5 rounded-2xl h-full ${
                s.highlight
                  ? "border border-[rgba(201,168,76,0.35)] bg-gradient-to-b from-[rgba(201,168,76,0.1)] to-transparent"
                  : "border border-[rgba(201,168,76,0.08)] bg-white/[0.02]"
              }`}
            >
              <div
                className="p-8 rounded-[calc(1rem-6px)] h-full flex flex-col gap-6"
                style={{
                  background: s.highlight
                    ? "linear-gradient(160deg, #14120a 0%, #0f0e0a 100%)"
                    : "linear-gradient(160deg, #111111 0%, #0d0d0d 100%)",
                  boxShadow: "inset 0 1px 1px rgba(255,255,255,0.03)",
                }}
              >
                <div className="flex items-start justify-between">
                  <span className="text-2xl text-[#c9a84c]">{s.icon}</span>
                  <span className="text-[9px] uppercase tracking-[0.3em] text-[#6b6b6b] border border-[#2a2a2a] px-3 py-1 rounded-full">
                    {s.tag}
                  </span>
                </div>

                <div className="flex-1">
                  <h3
                    className="font-serif text-2xl font-medium text-[#f5f0e8] mb-3 leading-tight group-hover:text-[#c9a84c] transition-colors duration-500"
                    style={{ fontFamily: "var(--font-cormorant), serif" }}
                  >
                    {s.title}
                  </h3>
                  <p className="text-[#6b6b6b] text-sm leading-relaxed font-light mb-5">
                    {s.description}
                  </p>
                  <ul className="space-y-2">
                    {s.features.map((f) => (
                      <li key={f} className="flex items-center gap-2.5 text-[11px] text-[#8b8b8b]">
                        <span className="text-[#c9a84c]">✓</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={s.href}
                  className="flex items-center gap-2 text-[#c9a84c] text-[11px] uppercase tracking-[0.2em] group/cta"
                >
                  <span>{s.cta}</span>
                  <span className="w-5 h-5 rounded-full border border-[rgba(201,168,76,0.3)] flex items-center justify-center text-[10px] group-hover/cta:bg-[#c9a84c] group-hover/cta:text-[#0a0a0a] transition-all duration-300">
                    →
                  </span>
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
