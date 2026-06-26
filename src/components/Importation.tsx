"use client";

import { useEffect, useRef } from "react";

const features = [
  "Accès à des véhicules rares, haut de gamme et introuvables localement",
  "Véhicules sélectionnés avec exigence",
  "Tarifs négociés au meilleur prix",
  "Accompagnement complet (recherche → livraison)",
  "Sécurisation totale de votre achat",
];

const steps = [
  { num: "01", title: "Cahier des charges", desc: "Vous nous décrivez le véhicule : modèle, année, options, budget." },
  { num: "02", title: "Sélection & négociation", desc: "Nous activons notre réseau européen et négocions le meilleur prix." },
  { num: "03", title: "Validation", desc: "Photos, vidéos, rapport complet. Vous validez sereinement." },
  { num: "04", title: "Importation & formalités", desc: "Transport, douanes, immatriculation. Vous n'avez rien à faire." },
  { num: "05", title: "Livraison", desc: "Votre véhicule est livré en Martinique, prêt à rouler." },
];

export default function Importation() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          section.querySelectorAll<HTMLElement>(".reveal-item").forEach((el) => {
            el.style.opacity = "1";
            el.style.transform = "translateY(0)";
          });
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="importation" ref={sectionRef} className="py-32 md:py-40 px-4 max-w-7xl mx-auto">
      <div className="mb-20 reveal-item" style={{ opacity: 0, transform: "translateY(32px)", transition: "opacity 0.9s cubic-bezier(0.32,0.72,0,1), transform 0.9s cubic-bezier(0.32,0.72,0,1)" }}>
        <div className="flex items-center gap-3 mb-6">
          <span className="block w-8 h-px bg-[#c9a84c]" />
          <span className="text-[10px] uppercase tracking-[0.35em] text-[#c9a84c] font-medium">Service Signature</span>
        </div>
        <h2 className="font-serif font-light text-[#f5f0e8] leading-[1.0] mb-4" style={{ fontFamily: "var(--font-cormorant), serif", fontSize: "clamp(2.4rem, 6vw, 5rem)" }}>
          Accédez à <em style={{ color: "#c9a84c", fontStyle: "italic" }}>l&apos;exception</em>
        </h2>
        <p className="text-[#c9a84c]/70 font-serif text-xl" style={{ fontFamily: "var(--font-cormorant), serif", fontStyle: "italic" }}>
          Importation de véhicules vers la Martinique
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-24">
        <div className="reveal-item" style={{ opacity: 0, transform: "translateY(32px)", transition: "opacity 0.9s cubic-bezier(0.32,0.72,0,1) 100ms, transform 0.9s cubic-bezier(0.32,0.72,0,1) 100ms" }}>
          <p className="text-[#8b8b8b] text-sm leading-relaxed font-light mb-8">
            Vous rêvez d&apos;un SUV allemand, d&apos;une sportive rare ou d&apos;une berline premium introuvable sur l&apos;île ? Nous la trouvons, négocions et vous la livrons.
          </p>
          <ul className="space-y-3 mb-10">
            {features.map((f) => (
              <li key={f} className="flex items-start gap-3 text-sm text-[#8b8b8b] font-light">
                <span className="mt-1 w-4 h-4 rounded-full border border-[rgba(201,168,76,0.3)] flex items-center justify-center text-[#c9a84c] text-[10px] shrink-0">✓</span>
                {f}
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-3 mb-2">
            <span className="text-[9px] uppercase tracking-[0.3em] text-[#c9a84c] border border-[rgba(201,168,76,0.25)] px-4 py-1.5 rounded-full">Spécialité : Allemagne</span>
            <span className="text-[9px] uppercase tracking-[0.3em] text-[#6b6b6b] border border-[#2a2a2a] px-4 py-1.5 rounded-full">SUV · Sportives · Premium</span>
          </div>
        </div>

        <div className="reveal-item rounded-2xl overflow-hidden h-80 lg:h-auto" style={{ opacity: 0, transform: "translateY(32px)", transition: "opacity 0.9s cubic-bezier(0.32,0.72,0,1) 200ms, transform 0.9s cubic-bezier(0.32,0.72,0,1) 200ms" }}>
          <div className="p-1.5 rounded-2xl border border-[rgba(201,168,76,0.1)] bg-white/[0.01] h-full">
            <div className="rounded-[calc(1rem-6px)] overflow-hidden h-full">
              <img src="https://picsum.photos/seed/germany-luxury-cars-autobahn/800/600" alt="Importation depuis l'Europe" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </div>

      <div>
        <div className="flex items-center gap-3 mb-12">
          <span className="block w-8 h-px bg-[#c9a84c]" />
          <span className="text-[10px] uppercase tracking-[0.35em] text-[#c9a84c] font-medium">Process importation</span>
        </div>
        <h3 className="font-serif font-light text-[#f5f0e8] mb-12" style={{ fontFamily: "var(--font-cormorant), serif", fontSize: "clamp(1.8rem, 4vw, 3rem)" }}>
          Comment fonctionne une importation ?
        </h3>

        <div className="relative">
          <div className="absolute left-5 top-6 bottom-6 w-px bg-gradient-to-b from-[#c9a84c]/40 via-[#c9a84c]/20 to-transparent hidden md:block" />
          <div className="space-y-4">
            {steps.map((step, i) => (
              <div key={step.num} className="reveal-item flex gap-6 items-start" style={{ opacity: 0, transform: "translateY(24px)", transition: `opacity 0.8s cubic-bezier(0.32,0.72,0,1) ${i * 80}ms, transform 0.8s cubic-bezier(0.32,0.72,0,1) ${i * 80}ms` }}>
                <div className="w-10 h-10 rounded-full border border-[rgba(201,168,76,0.3)] bg-[#0a0a0a] flex items-center justify-center shrink-0 z-10">
                  <span className="text-[#c9a84c] text-[10px] font-medium tracking-widest">{step.num}</span>
                </div>
                <div className="flex-1 p-1 rounded-xl border border-[#1a1a1a] bg-white/[0.01] mb-2">
                  <div className="p-5 rounded-[calc(0.75rem-4px)]" style={{ background: "#0f0f0f", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.03)" }}>
                    <h4 className="font-serif text-lg font-medium text-[#f5f0e8] mb-1" style={{ fontFamily: "var(--font-cormorant), serif" }}>{step.title}</h4>
                    <p className="text-[#6b6b6b] text-sm font-light">{step.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12">
          <a href="#contact" className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#c9a84c] text-[#0a0a0a] text-[11px] font-semibold tracking-[0.2em] uppercase hover:bg-[#e8c97a] active:scale-[0.98] transition-all duration-300 group">
            Lancer mon projet d&apos;importation
            <span className="w-7 h-7 rounded-full bg-[#0a0a0a]/10 flex items-center justify-center group-hover:translate-x-1 transition-transform duration-300 text-sm">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
