"use client";

import { useEffect, useRef } from "react";

export default function Hero() {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const els = [headingRef.current, subRef.current, ctaRef.current];
    els.forEach((el, i) => {
      if (!el) return;
      setTimeout(() => {
        el.style.opacity = "1";
        el.style.transform = "translateY(0)";
      }, 300 + i * 180);
    });
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-[100dvh] flex flex-col items-center justify-center overflow-hidden"
    >
      {/* BG */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://picsum.photos/seed/luxury-auto-showroom/1920/1080"
          alt="Showroom President's Cars"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/75 via-[#0a0a0a]/50 to-[#0a0a0a]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a]/60 via-transparent to-transparent" />
      </div>

      {/* Gold glow */}
      <div className="absolute bottom-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[250px] pointer-events-none z-0"
        style={{ background: "radial-gradient(ellipse, rgba(201,168,76,0.12) 0%, transparent 70%)", filter: "blur(80px)" }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto w-full">
        {/* Crown + eyebrow */}
        <div className="flex flex-col items-center mb-10">
          <span className="text-[#c9a84c] text-5xl mb-4 block">♛</span>
          <div className="inline-flex items-center gap-3">
            <span className="block w-10 h-px bg-[#c9a84c]/60" />
            <span className="text-[10px] uppercase tracking-[0.4em] text-[#c9a84c] font-medium">
              Concessionnaire Premium · Martinique
            </span>
            <span className="block w-10 h-px bg-[#c9a84c]/60" />
          </div>
        </div>

        {/* Main heading */}
        <h1
          ref={headingRef}
          className="font-serif font-light text-[#f5f0e8] mb-6 opacity-0"
          style={{
            fontFamily: "var(--font-cormorant), serif",
            fontSize: "clamp(3.2rem, 9vw, 8rem)",
            lineHeight: "0.92",
            transform: "translateY(40px)",
            transition: "opacity 1.2s cubic-bezier(0.32,0.72,0,1), transform 1.2s cubic-bezier(0.32,0.72,0,1)",
          }}
        >
          President&apos;s Cars
        </h1>

        <p
          ref={subRef}
          className="text-[#c9a84c] opacity-0 mb-3"
          style={{
            fontFamily: "var(--font-cormorant), serif",
            fontSize: "clamp(1.3rem, 3vw, 2rem)",
            fontStyle: "italic",
            fontWeight: 300,
            letterSpacing: "0.05em",
            transform: "translateY(30px)",
            transition: "opacity 1.2s cubic-bezier(0.32,0.72,0,1), transform 1.2s cubic-bezier(0.32,0.72,0,1)",
          }}
        >
          Plus qu&apos;un véhicule, un standing.
        </p>

        <p
          className="text-[#8b8b8b] text-sm md:text-base max-w-xl mx-auto mb-12 leading-relaxed font-light tracking-wide"
          style={{ textWrap: "balance" } as React.CSSProperties}
        >
          Véhicules premium sélectionnés, importation sur-mesure depuis l&apos;Europe
          et dépôt-vente d&apos;exception.
        </p>

        {/* CTAs */}
        <div ref={ctaRef} className="flex flex-col sm:flex-row items-center justify-center gap-4 opacity-0"
          style={{ transform: "translateY(30px)", transition: "opacity 1s cubic-bezier(0.32,0.72,0,1), transform 1s cubic-bezier(0.32,0.72,0,1)" }}>
          <a
            href="#catalogue"
            className="group flex items-center gap-3 px-8 py-4 rounded-full bg-[#c9a84c] text-[#0a0a0a] text-[11px] font-semibold tracking-[0.2em] uppercase hover:bg-[#e8c97a] active:scale-[0.98] transition-all duration-300"
          >
            Découvrir nos véhicules
            <span className="w-7 h-7 rounded-full bg-[#0a0a0a]/10 flex items-center justify-center group-hover:translate-x-1 group-hover:-translate-y-px transition-transform duration-300 text-sm">
              →
            </span>
          </a>
          <a
            href="#importation"
            className="flex items-center gap-3 px-8 py-4 rounded-full border border-[rgba(201,168,76,0.3)] text-[#f5f0e8] text-[11px] font-medium tracking-[0.2em] uppercase hover:border-[#c9a84c] hover:text-[#c9a84c] active:scale-[0.98] transition-all duration-300"
          >
            Importer mon véhicule
          </a>
        </div>

        {/* Stats */}
        <div className="mt-24 grid grid-cols-3 gap-6 max-w-md mx-auto">
          {[
            { value: "4.9/5", label: "Note clients" },
            { value: "200+", label: "Clients satisfaits" },
            { value: "50+", label: "Importations" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div
                className="text-3xl md:text-4xl font-light text-[#c9a84c] mb-1"
                style={{ fontFamily: "var(--font-cormorant), serif" }}
              >
                {stat.value}
              </div>
              <div className="text-[9px] uppercase tracking-[0.25em] text-[#5a5a5a]">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2">
        <div className="w-px h-12 bg-gradient-to-b from-transparent to-[#c9a84c]/60" />
        <span className="text-[9px] uppercase tracking-[0.35em] text-[#5a5a5a]">Découvrir</span>
      </div>
    </section>
  );
}
