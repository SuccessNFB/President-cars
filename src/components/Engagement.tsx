"use client";

import { useEffect, useRef } from "react";

const promises = [
  { icon: "◯", title: "Garantie Transparence", desc: "Véhicules inspectés, historique clair, prix justes. Aucune mauvaise surprise." },
  { icon: "⊕", title: "Réseau International", desc: "Un carnet d'adresses en Europe pour dénicher les véhicules que personne d'autre ne trouve." },
  { icon: "◎", title: "Service Personnalisé", desc: "Un interlocuteur dédié, de la première recherche à la remise des clés." },
];

export default function Engagement() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          section.querySelectorAll<HTMLElement>(".eng-reveal").forEach((el, i) => {
            setTimeout(() => { el.style.opacity = "1"; el.style.transform = "translateY(0)"; }, i * 100);
          });
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-32 md:py-40 bg-[#070707] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 60% 40% at 50% 50%, rgba(201,168,76,0.04) 0%, transparent 70%)" }} />
      <div className="px-4 max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-20 eng-reveal" style={{ opacity: 0, transform: "translateY(32px)", transition: "opacity 0.9s cubic-bezier(0.32,0.72,0,1), transform 0.9s cubic-bezier(0.32,0.72,0,1)" }}>
          <div className="inline-flex items-center gap-3 mb-6">
            <span className="block w-8 h-px bg-[#c9a84c]" />
            <span className="text-[10px] uppercase tracking-[0.35em] text-[#c9a84c] font-medium">L&apos;engagement President&apos;s</span>
            <span className="block w-8 h-px bg-[#c9a84c]" />
          </div>
          <h2 className="font-serif font-light text-[#f5f0e8] leading-[1.05] max-w-3xl mx-auto" style={{ fontFamily: "var(--font-cormorant), serif", fontSize: "clamp(2.2rem, 5.5vw, 4.5rem)" }}>
            Trois promesses, une seule exigence :{" "}
            <em style={{ color: "#c9a84c", fontStyle: "italic" }}>l&apos;excellence</em>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {promises.map((p, i) => (
            <div key={p.title} className="eng-reveal text-center" style={{ opacity: 0, transform: "translateY(32px)", transition: `opacity 0.9s cubic-bezier(0.32,0.72,0,1) ${(i + 1) * 100}ms, transform 0.9s cubic-bezier(0.32,0.72,0,1) ${(i + 1) * 100}ms` }}>
              <div className="p-1.5 rounded-2xl border border-[rgba(201,168,76,0.08)] bg-white/[0.01] h-full">
                <div className="p-10 rounded-[calc(1rem-6px)] h-full flex flex-col items-center gap-5" style={{ background: "linear-gradient(160deg, #111111 0%, #0d0d0d 100%)", boxShadow: "inset 0 1px 1px rgba(255,255,255,0.03)" }}>
                  <div className="w-14 h-14 rounded-full border border-[rgba(201,168,76,0.3)] flex items-center justify-center">
                    <span className="text-[#c9a84c] text-2xl">{p.icon}</span>
                  </div>
                  <h3 className="font-serif text-2xl font-medium text-[#c9a84c]" style={{ fontFamily: "var(--font-cormorant), serif" }}>{p.title}</h3>
                  <p className="text-[#6b6b6b] text-sm leading-relaxed font-light text-center">{p.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 eng-reveal" style={{ opacity: 0, transform: "translateY(24px)", transition: "opacity 0.9s cubic-bezier(0.32,0.72,0,1) 400ms, transform 0.9s cubic-bezier(0.32,0.72,0,1) 400ms" }}>
          <div className="p-1 rounded-2xl border border-[rgba(201,168,76,0.1)] bg-white/[0.01]">
            <div className="rounded-[calc(1rem-4px)] px-8 py-7 grid grid-cols-2 md:grid-cols-4 gap-6 divide-x divide-[#1a1a1a]" style={{ background: "#0f0f0f", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.03)" }}>
              {[
                { v: "★ 4.9/5", l: "Note moyenne" },
                { v: "200+", l: "Clients satisfaits" },
                { v: "500+", l: "Véhicules traités" },
                { v: "50+", l: "Importations réussies" },
              ].map((s) => (
                <div key={s.l} className="text-center px-4">
                  <div className="text-3xl font-light text-[#c9a84c] mb-1" style={{ fontFamily: "var(--font-cormorant), serif" }}>{s.v}</div>
                  <div className="text-[9px] uppercase tracking-[0.25em] text-[#5a5a5a]">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
