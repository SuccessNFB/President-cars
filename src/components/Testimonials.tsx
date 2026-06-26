"use client";

import { useEffect, useRef } from "react";

const testimonials = [
  { stars: 5, quote: "Importation impeccable depuis l'Allemagne. Délais respectés, véhicule livré en parfait état.", initial: "D", name: "David L.", detail: "Schoelcher · Mercedes GLE importée" },
  { stars: 5, quote: "Un service haut de gamme. L'équipe est à l'écoute, professionnelle et passionée.", initial: "M", name: "Marie-Claire P.", detail: "Le Lamentin · Range Rover Evoque" },
  { stars: 5, quote: "Vendu en 18 jours au prix demandé. Zéro stress, paiement sécurisé. Je recommande.", initial: "S", name: "Stéphane B.", detail: "Fort-de-France · Dépôt-vente Audi A5" },
];

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          section.querySelectorAll<HTMLElement>(".t-reveal").forEach((el, i) => {
            setTimeout(() => { el.style.opacity = "1"; el.style.transform = "translateY(0)"; }, i * 120);
          });
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-32 md:py-40 px-4 max-w-7xl mx-auto">
      <div className="text-center mb-16 t-reveal" style={{ opacity: 0, transform: "translateY(32px)", transition: "opacity 0.9s cubic-bezier(0.32,0.72,0,1), transform 0.9s cubic-bezier(0.32,0.72,0,1)" }}>
        <div className="inline-flex items-center gap-3 mb-6">
          <span className="block w-8 h-px bg-[#c9a84c]" />
          <span className="text-[10px] uppercase tracking-[0.35em] text-[#c9a84c] font-medium">Ils nous font confiance</span>
          <span className="block w-8 h-px bg-[#c9a84c]" />
        </div>
        <h2 className="font-serif font-light text-[#f5f0e8]" style={{ fontFamily: "var(--font-cormorant), serif", fontSize: "clamp(2.4rem, 6vw, 5rem)", lineHeight: "1.0" }}>
          La parole à nos clients
        </h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {testimonials.map((t, i) => (
          <div key={t.name} className="t-reveal" style={{ opacity: 0, transform: "translateY(32px)", transition: `opacity 0.9s cubic-bezier(0.32,0.72,0,1) ${(i+1)*120}ms, transform 0.9s cubic-bezier(0.32,0.72,0,1) ${(i+1)*120}ms` }}>
            <div className="p-1.5 rounded-2xl border border-[rgba(201,168,76,0.08)] bg-white/[0.01] h-full">
              <div className="p-8 rounded-[calc(1rem-6px)] h-full flex flex-col gap-6" style={{ background: "linear-gradient(160deg, #111111 0%, #0d0d0d 100%)", boxShadow: "inset 0 1px 1px rgba(255,255,255,0.03)" }}>
                <div className="flex gap-1">{Array.from({ length: t.stars }).map((_, j) => <span key={j} className="text-[#c9a84c] text-sm">★</span>)}</div>
                <p className="font-serif text-xl text-[#d0c8b8] leading-snug flex-1" style={{ fontFamily: "var(--font-cormorant), serif", fontStyle: "italic" }}>&ldquo;{t.quote}&rdquo;</p>
                <div className="flex items-center gap-4 pt-4 border-t border-[#1a1a1a]">
                  <div className="w-10 h-10 rounded-full bg-[#c9a84c] flex items-center justify-center text-[#0a0a0a] font-semibold text-sm shrink-0">{t.initial}</div>
                  <div>
                    <div className="text-[#f5f0e8] text-sm font-medium">{t.name}</div>
                    <div className="text-[#c9a84c] text-[10px] tracking-wide">{t.detail}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
