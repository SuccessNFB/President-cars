"use client";

import { useEffect, useRef } from "react";

export default function Location() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          section.querySelectorAll<HTMLElement>(".loc-reveal").forEach((el, i) => {
            setTimeout(() => {
              el.style.opacity = "1";
              el.style.transform = "translateY(0)";
            }, i * 120);
          });
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="location" ref={sectionRef} className="py-32 md:py-40 bg-[#070707]">
      <div className="px-4 max-w-7xl mx-auto">
        <div
          className="mb-16 loc-reveal"
          style={{ opacity: 0, transform: "translateY(32px)", transition: "opacity 0.9s cubic-bezier(0.32,0.72,0,1), transform 0.9s cubic-bezier(0.32,0.72,0,1)" }}
        >
          <div className="flex items-center gap-3 mb-6">
            <span className="block w-8 h-px bg-[#c9a84c]" />
            <span className="text-[10px] uppercase tracking-[0.35em] text-[#c9a84c] font-medium">
              Location
            </span>
          </div>
          <h2
            className="font-serif font-light text-[#f5f0e8] leading-[1.0] mb-4"
            style={{ fontFamily: "var(--font-cormorant), serif", fontSize: "clamp(2.4rem, 6vw, 5rem)" }}
          >
            Location de véhicules
            <br />
            <em style={{ color: "#c9a84c", fontStyle: "italic" }}>de prestige</em>
          </h2>
          <p
            className="text-[#c9a84c]/70 font-serif text-xl"
            style={{ fontFamily: "var(--font-cormorant), serif", fontStyle: "italic" }}
          >
            Une flotte d&apos;exception bientôt disponible en Martinique
          </p>
        </div>

        <div
          className="loc-reveal"
          style={{ opacity: 0, transform: "translateY(32px)", transition: "opacity 0.9s cubic-bezier(0.32,0.72,0,1) 150ms, transform 0.9s cubic-bezier(0.32,0.72,0,1) 150ms" }}
        >
          <div className="p-1.5 rounded-2xl border border-[rgba(201,168,76,0.12)] bg-white/[0.01] max-w-3xl">
            <div
              className="p-12 md:p-16 rounded-[calc(1rem-6px)] flex flex-col items-center text-center gap-8"
              style={{ background: "linear-gradient(160deg, #111111 0%, #0d0d0d 100%)", boxShadow: "inset 0 1px 1px rgba(255,255,255,0.03)" }}
            >
              <span className="text-[11px] uppercase tracking-[0.3em] text-[#c9a84c] border border-[rgba(201,168,76,0.25)] px-5 py-1.5 rounded-full">
                Bientôt disponible
              </span>

              <div className="space-y-4">
                <h3
                  className="font-serif font-light text-[#f5f0e8] text-3xl md:text-4xl"
                  style={{ fontFamily: "var(--font-cormorant), serif" }}
                >
                  Notre flotte se prépare.
                </h3>
                <p className="text-[#8b8b8b] text-sm leading-relaxed font-light max-w-md">
                  Nous travaillons à la constitution d&apos;une flotte de location digne de notre standing.
                  En attendant, contactez-nous directement pour vos besoins de location.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full">
                {[
                  { label: "Berlines premium", sub: "Mercedes, BMW, Audi" },
                  { label: "SUV & 4x4", sub: "Adapté à la Martinique" },
                  { label: "Sportives prestige", sub: "Pour les grandes occasions" },
                ].map((item) => (
                  <div key={item.label} className="p-4 rounded-xl border border-[#1a1a1a] bg-[#0a0a0a] text-left">
                    <p
                      className="font-serif text-[#d0c8b8] text-lg mb-1"
                      style={{ fontFamily: "var(--font-cormorant), serif" }}
                    >
                      {item.label}
                    </p>
                    <p className="text-[#4a4a4a] text-xs font-light">{item.sub}</p>
                  </div>
                ))}
              </div>

              <div className="border-t border-[#1a1a1a] pt-6 w-full">
                <p className="text-[10px] uppercase tracking-[0.3em] text-[#6b6b6b] mb-6">
                  Contactez-nous pour vos besoins de location dès maintenant
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <a
                    href="https://wa.me/330696017655?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9%20par%20la%20location%20d%27un%20v%C3%A9hicule."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-[#c9a84c] text-[#0a0a0a] text-[11px] font-semibold tracking-[0.2em] uppercase hover:bg-[#e8c97a] active:scale-[0.98] transition-all duration-300"
                  >
                    Nous contacter via WhatsApp
                    <span className="w-6 h-6 rounded-full bg-[#0a0a0a]/10 flex items-center justify-center text-xs">→</span>
                  </a>
                  <a
                    href="tel:+596696667923"
                    className="text-[11px] uppercase tracking-[0.2em] text-[#6b6b6b] hover:text-[#c9a84c] transition-colors"
                  >
                    Appeler le 0696 66 79 23
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
