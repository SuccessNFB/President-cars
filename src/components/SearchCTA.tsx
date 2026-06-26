"use client";

import { useState } from "react";

export default function SearchCTA() {
  const [query, setQuery] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const url = `https://wa.me/330696017655?text=${encodeURIComponent(`Bonjour, je recherche : ${query}`)}`;
    window.open(url, "_blank");
  };

  return (
    <section className="py-32 md:py-40 px-4 max-w-5xl mx-auto">
      <div className="p-1.5 rounded-2xl border border-[rgba(201,168,76,0.15)] bg-gradient-to-b from-[rgba(201,168,76,0.06)] to-transparent">
        <div
          className="p-12 md:p-16 rounded-[calc(1rem-6px)] text-center"
          style={{ background: "linear-gradient(160deg, #14120a 0%, #0f0e0a 100%)", boxShadow: "inset 0 1px 1px rgba(255,255,255,0.04)" }}
        >
          <div className="inline-flex items-center gap-3 mb-8">
            <span className="block w-8 h-px bg-[#c9a84c]/60" />
            <span className="text-[10px] uppercase tracking-[0.35em] text-[#c9a84c] font-medium">Recherche personnalisée</span>
            <span className="block w-8 h-px bg-[#c9a84c]/60" />
          </div>

          <h2 className="font-serif font-light text-[#f5f0e8] mb-4 leading-tight" style={{ fontFamily: "var(--font-cormorant), serif", fontSize: "clamp(2rem, 5vw, 4rem)" }}>
            Vous cherchez une voiture{" "}
            <em style={{ color: "#c9a84c", fontStyle: "italic" }}>précise ?</em>
          </h2>

          <p className="text-[#6b6b6b] text-sm leading-relaxed font-light max-w-lg mx-auto mb-10">
            Dites-nous le modèle, l&apos;année, le budget — notre équipe d&apos;importation la trouve
            pour vous, en Europe, au Japon ou aux États-Unis.{" "}
            <span className="text-[#c9a84c]">Réponse personnalisée sous 24h ouvrées.</span>
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ex : BMW M3 Compétition 2022, budget 80 000 €…"
              className="flex-1 px-5 py-4 rounded-full bg-[#0a0a0a] border border-[#2a2a2a] text-[#f5f0e8] text-sm placeholder-[#4a4a4a] focus:outline-none focus:border-[rgba(201,168,76,0.4)] transition-colors duration-300"
            />
            <button type="submit" className="px-7 py-4 rounded-full bg-[#c9a84c] text-[#0a0a0a] text-[11px] font-semibold tracking-[0.2em] uppercase hover:bg-[#e8c97a] active:scale-[0.98] transition-all duration-300 shrink-0">
              Remplir la demande →
            </button>
          </form>

          <p className="text-[#3a3a3a] text-xs mt-4 tracking-wide">Vous serez redirigé vers WhatsApp.</p>
        </div>
      </div>
    </section>
  );
}
