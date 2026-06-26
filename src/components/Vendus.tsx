"use client";

export default function Vendus() {
  return (
    <section id="vendus" className="py-32 md:py-40 px-4 max-w-7xl mx-auto">
      <div className="mb-16">
        <div className="flex items-center gap-3 mb-6">
          <span className="block w-8 h-px bg-[#c9a84c]" />
          <span className="text-[10px] uppercase tracking-[0.35em] text-[#c9a84c] font-medium">
            Référence
          </span>
        </div>
        <h2
          className="font-serif font-light text-[#f5f0e8] leading-[1.0] mb-4"
          style={{ fontFamily: "var(--font-cormorant), serif", fontSize: "clamp(2.4rem, 6vw, 5rem)" }}
        >
          Véhicules vendus
        </h2>
        <p
          className="text-[#c9a84c]/70 font-serif text-xl"
          style={{ fontFamily: "var(--font-cormorant), serif", fontStyle: "italic" }}
        >
          Ils nous ont fait confiance — un aperçu de nos dernières livraisons
        </p>
      </div>

      <div className="p-1.5 rounded-2xl border border-[rgba(201,168,76,0.08)] bg-white/[0.01] max-w-2xl">
        <div
          className="p-16 rounded-[calc(1rem-6px)] text-center flex flex-col items-center gap-6"
          style={{ background: "linear-gradient(160deg, #111111 0%, #0d0d0d 100%)", boxShadow: "inset 0 1px 1px rgba(255,255,255,0.03)" }}
        >
          <span className="text-[11px] uppercase tracking-[0.3em] text-[#c9a84c] border border-[rgba(201,168,76,0.25)] px-4 py-1.5 rounded-full">
            0 véhicule vendu
          </span>
          <p
            className="font-serif text-[#d0c8b8] text-2xl"
            style={{ fontFamily: "var(--font-cormorant), serif" }}
          >
            Aucun véhicule vendu pour le moment.
          </p>
          <div className="border-t border-[#1a1a1a] pt-6 w-full text-center">
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#6b6b6b] mb-4">
              Vous cherchez un véhicule similaire ?
            </p>
            <h3
              className="font-serif text-2xl font-light text-[#f5f0e8] mb-6"
              style={{ fontFamily: "var(--font-cormorant), serif" }}
            >
              Découvrez notre catalogue actuel
            </h3>
            <a
              href="#catalogue"
              className="inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-[#c9a84c] text-[#0a0a0a] text-[11px] font-semibold tracking-[0.2em] uppercase hover:bg-[#e8c97a] active:scale-[0.98] transition-all duration-300"
            >
              Voir les véhicules disponibles
              <span className="w-6 h-6 rounded-full bg-[#0a0a0a]/10 flex items-center justify-center text-xs">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
