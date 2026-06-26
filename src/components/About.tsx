"use client";

import { useEffect, useRef } from "react";

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          section.querySelectorAll<HTMLElement>(".ab-reveal").forEach((el, i) => {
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
    <section id="about" ref={sectionRef} className="py-32 md:py-40 px-4 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="ab-reveal order-2 lg:order-1" style={{ opacity: 0, transform: "translateY(32px)", transition: "opacity 0.9s cubic-bezier(0.32,0.72,0,1), transform 0.9s cubic-bezier(0.32,0.72,0,1)" }}>
          <div className="p-1.5 rounded-2xl border border-[rgba(201,168,76,0.12)] bg-white/[0.01] aspect-[4/5] overflow-hidden">
            <div className="rounded-[calc(1rem-6px)] overflow-hidden h-full">
              <img src="https://picsum.photos/seed/martinique-luxury-showroom/600/750" alt="President's Cars — showroom Fort-de-France" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
        <div className="order-1 lg:order-2 space-y-8">
          <div className="ab-reveal" style={{ opacity: 0, transform: "translateY(32px)", transition: "opacity 0.9s cubic-bezier(0.32,0.72,0,1) 100ms, transform 0.9s cubic-bezier(0.32,0.72,0,1) 100ms" }}>
            <div className="flex items-center gap-3 mb-6">
              <span className="block w-8 h-px bg-[#c9a84c]" />
              <span className="text-[10px] uppercase tracking-[0.35em] text-[#c9a84c] font-medium">À propos</span>
            </div>
            <h2 className="font-serif font-light text-[#f5f0e8] leading-[1.0] mb-6" style={{ fontFamily: "var(--font-cormorant), serif", fontSize: "clamp(2.2rem, 5vw, 4.5rem)" }}>
              La référence premium
              <br />
              <em style={{ color: "#c9a84c", fontStyle: "italic" }}>en Martinique</em>
            </h2>
          </div>
          <div className="ab-reveal space-y-5" style={{ opacity: 0, transform: "translateY(32px)", transition: "opacity 0.9s cubic-bezier(0.32,0.72,0,1) 200ms, transform 0.9s cubic-bezier(0.32,0.72,0,1) 200ms" }}>
            <p className="text-[#8b8b8b] text-sm leading-relaxed font-light">
              President&apos;s Cars est né d&apos;une conviction simple : le marché martiniquais mérite un accès à l&apos;automobile de prestige, sans compromis sur la qualité ni sur le service.
            </p>
            <p className="text-[#8b8b8b] text-sm leading-relaxed font-light">
              Nous sélectionnons, importons et vendons des véhicules premium avec une exigence absolue. Notre réseau européen — centré sur l&apos;Allemagne — nous permet d&apos;accéder à des opportunités introuvables localement.
            </p>
            <p className="text-[#8b8b8b] text-sm leading-relaxed font-light">
              Basés à Fort-de-France, nous accompagnons chaque client de la recherche à la remise des clés, avec un interlocuteur dédié, disponible et passioné.
            </p>
          </div>
          <div className="ab-reveal grid grid-cols-2 gap-4" style={{ opacity: 0, transform: "translateY(32px)", transition: "opacity 0.9s cubic-bezier(0.32,0.72,0,1) 300ms, transform 0.9s cubic-bezier(0.32,0.72,0,1) 300ms" }}>
            {[
              { v: "Exigence", d: "Aucun véhicule sans inspection complète." },
              { v: "Transparence", d: "Historique clair, prix justes, zéro surprise." },
              { v: "Passion", d: "Des experts automobiles à votre écoute." },
              { v: "Confiance", d: "200+ clients satisfaits depuis notre création." },
            ].map((val) => (
              <div key={val.v} className="p-4 rounded-xl border border-[#1a1a1a] bg-[#0d0d0d]">
                <h4 className="font-serif text-lg text-[#c9a84c] mb-1" style={{ fontFamily: "var(--font-cormorant), serif" }}>{val.v}</h4>
                <p className="text-[#5a5a5a] text-xs font-light">{val.d}</p>
              </div>
            ))}
          </div>
          <div className="ab-reveal flex items-center gap-4" style={{ opacity: 0, transform: "translateY(32px)", transition: "opacity 0.9s cubic-bezier(0.32,0.72,0,1) 400ms, transform 0.9s cubic-bezier(0.32,0.72,0,1) 400ms" }}>
            <a href="#contact" className="flex items-center gap-3 px-7 py-3.5 rounded-full bg-[#c9a84c] text-[#0a0a0a] text-[11px] font-semibold tracking-[0.2em] uppercase hover:bg-[#e8c97a] active:scale-[0.98] transition-all duration-300 group">
              Nous rencontrer
              <span className="w-6 h-6 rounded-full bg-[#0a0a0a]/10 flex items-center justify-center text-xs group-hover:translate-x-0.5 transition-transform">→</span>
            </a>
            <a href="https://instagram.com/presidents.cars" target="_blank" rel="noopener noreferrer" className="text-[11px] uppercase tracking-[0.2em] text-[#6b6b6b] hover:text-[#c9a84c] transition-colors">
              Instagram →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
