"use client";

export default function Contact() {
  return (
    <section id="contact" className="py-32 md:py-40 bg-[#070707] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 50% 50% at 50% 80%, rgba(201,168,76,0.06) 0%, transparent 70%)" }} />
      <div className="px-4 max-w-4xl mx-auto relative z-10 text-center">
        <span className="text-[#c9a84c] text-5xl block mb-8">♛</span>
        <div className="inline-flex items-center gap-3 mb-8">
          <span className="block w-8 h-px bg-[#c9a84c]/60" />
          <span className="text-[10px] uppercase tracking-[0.35em] text-[#c9a84c] font-medium">President&apos;s Cars</span>
          <span className="block w-8 h-px bg-[#c9a84c]/60" />
        </div>
        <h2 className="font-serif font-light text-[#f5f0e8] mb-4 leading-tight" style={{ fontFamily: "var(--font-cormorant), serif", fontSize: "clamp(2.2rem, 6vw, 5rem)" }}>
          Faites entrer{" "}
          <em style={{ color: "#c9a84c", fontStyle: "italic" }}>l&apos;exception</em>
          <br />
          dans votre quotidien
        </h2>
        <p className="text-[#6b6b6b] text-sm leading-relaxed font-light mb-14 max-w-md mx-auto">
          Visitez notre showroom à Fort-de-France ou contactez-nous directement.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <a href="tel:+596696667923" className="group flex items-center gap-3 w-full sm:w-auto px-8 py-4 rounded-full bg-[#c9a84c] text-[#0a0a0a] text-[11px] font-semibold tracking-[0.2em] uppercase hover:bg-[#e8c97a] active:scale-[0.98] transition-all duration-300 justify-center">
            <span>Nous appeler</span>
            <span className="w-6 h-6 rounded-full bg-[#0a0a0a]/10 flex items-center justify-center text-xs group-hover:translate-x-0.5 transition-transform">✆</span>
          </a>
          <a href="https://wa.me/330696017655" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 w-full sm:w-auto px-8 py-4 rounded-full border border-[rgba(201,168,76,0.3)] text-[#f5f0e8] text-[11px] font-medium tracking-[0.2em] uppercase hover:border-[#c9a84c] hover:text-[#c9a84c] active:scale-[0.98] transition-all duration-300 justify-center">
            WhatsApp Direction
          </a>
          <a href="https://maps.google.com/?q=Fort-de-France,Martinique" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 w-full sm:w-auto px-8 py-4 rounded-full border border-[#2a2a2a] text-[#6b6b6b] text-[11px] font-medium tracking-[0.2em] uppercase hover:border-[#4a4a4a] hover:text-[#a0a0a0] active:scale-[0.98] transition-all duration-300 justify-center">
            Nous trouver
          </a>
        </div>
        <div className="p-1 rounded-2xl border border-[#1a1a1a] bg-white/[0.01] inline-block w-full max-w-xl">
          <div className="p-8 rounded-[calc(1rem-4px)] grid grid-cols-1 sm:grid-cols-2 gap-6 text-left" style={{ background: "#0f0f0f", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.03)" }}>
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#c9a84c] mb-3 font-medium">Contact</p>
              <div className="space-y-2">
                <p className="text-[#8b8b8b] text-sm font-light">📍 Fort-de-France, Martinique</p>
                <p className="text-[#8b8b8b] text-sm font-light"><a href="tel:+596696667923" className="hover:text-[#c9a84c] transition-colors">0696 66 79 23</a> <span className="text-[#4a4a4a]">— Commercial</span></p>
                <p className="text-[#8b8b8b] text-sm font-light"><a href="https://wa.me/330696017655" target="_blank" rel="noopener noreferrer" className="hover:text-[#c9a84c] transition-colors">0696 01 76 55</a> <span className="text-[#4a4a4a]">— Direction (WhatsApp)</span></p>
                <p className="text-[#8b8b8b] text-sm font-light"><a href="mailto:contact.presidents.cars@gmail.com" className="hover:text-[#c9a84c] transition-colors">contact.presidents.cars@gmail.com</a></p>
              </div>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#c9a84c] mb-3 font-medium">Horaires</p>
              <div className="space-y-2">
                <p className="text-[#8b8b8b] text-sm font-light">Lun – Ven : 8h – 18h</p>
                <p className="text-[#8b8b8b] text-sm font-light">Samedi : 8h – 13h</p>
                <p className="text-[#8b8b8b] text-sm font-light">Dimanche : sur RDV</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
