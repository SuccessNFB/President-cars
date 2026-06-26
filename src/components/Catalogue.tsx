"use client";

export default function Catalogue() {
  return (
    <section id="catalogue" className="py-32 md:py-40 bg-[#070707]">
      <div className="px-4 max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-3 mb-6">
            <span className="block w-8 h-px bg-[#c9a84c]" />
            <span className="text-[10px] uppercase tracking-[0.35em] text-[#c9a84c] font-medium">
              Véhicules disponibles
            </span>
            <span className="block w-8 h-px bg-[#c9a84c]" />
          </div>
          <h2
            className="font-serif font-light text-[#f5f0e8] mb-4"
            style={{
              fontFamily: "var(--font-cormorant), serif",
              fontSize: "clamp(2.4rem, 6vw, 5rem)",
              lineHeight: "1.0",
            }}
          >
            Notre sélection du moment
          </h2>
          <p
            className="text-[#c9a84c]"
            style={{ fontFamily: "var(--font-cormorant), serif", fontStyle: "italic", fontSize: "1.2rem" }}
          >
            Des véhicules prêts à prendre la route
          </p>
        </div>

        <div className="p-1.5 rounded-2xl border border-[rgba(201,168,76,0.1)] bg-white/[0.01] max-w-xl mx-auto">
          <div
            className="p-16 rounded-[calc(1rem-6px)] text-center flex flex-col items-center gap-6"
            style={{ background: "linear-gradient(160deg, #111111 0%, #0d0d0d 100%)", boxShadow: "inset 0 1px 1px rgba(255,255,255,0.03)" }}
          >
            <span className="text-[#c9a84c] text-4xl">♛</span>
            <div>
              <p
                className="text-[#f5f0e8] font-serif text-2xl font-light mb-2"
                style={{ fontFamily: "var(--font-cormorant), serif", fontStyle: "italic" }}
              >
                Notre sélection arrive bientôt.
              </p>
              <p className="text-[#5a5a5a] text-sm font-light tracking-wide">
                Contactez-nous pour connaître nos véhicules disponibles.
              </p>
            </div>
            <a
              href="https://wa.me/330696017655"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-7 py-3.5 rounded-full bg-[#c9a84c] text-[#0a0a0a] text-[11px] font-semibold tracking-[0.2em] uppercase hover:bg-[#e8c97a] active:scale-[0.98] transition-all duration-300"
            >
              Demander le catalogue
              <span className="w-6 h-6 rounded-full bg-[#0a0a0a]/10 flex items-center justify-center text-xs">
                →
              </span>
            </a>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
          {["Berlines", "SUV Premium", "Sportives", "Utilitaires prestige"].map((cat) => (
            <div
              key={cat}
              className="p-1 rounded-xl border border-[#1a1a1a] bg-[#0d0d0d] text-center py-5 cursor-default hover:border-[rgba(201,168,76,0.2)] transition-colors duration-300"
            >
              <p className="text-[11px] uppercase tracking-[0.25em] text-[#6b6b6b] font-medium">
                {cat}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
