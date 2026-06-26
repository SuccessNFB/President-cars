"use client";

import { useEffect, useState } from "react";

const photos = [
  { id: 1, src: "https://picsum.photos/seed/presidents-cars-gal1/800/600", label: "Showroom" },
  { id: 2, src: "https://picsum.photos/seed/presidents-cars-gal2/600/800", label: "Livraison" },
  { id: 3, src: "https://picsum.photos/seed/presidents-cars-gal3/800/600", label: "Importation" },
  { id: 4, src: "https://picsum.photos/seed/presidents-cars-gal4/600/600", label: "SUV" },
  { id: 5, src: "https://picsum.photos/seed/presidents-cars-gal5/800/500", label: "Berline" },
  { id: 6, src: "https://picsum.photos/seed/presidents-cars-gal6/600/800", label: "Martinique" },
  { id: 7, src: "https://picsum.photos/seed/presidents-cars-gal7/800/600", label: "Prestige" },
  { id: 8, src: "https://picsum.photos/seed/presidents-cars-gal8/600/600", label: "Dépôt-vente" },
];

export default function Galerie() {
  const [visible, setVisible] = useState(false);
  const [lightbox, setLightbox] = useState<number | null>(null);

  useEffect(() => {
    const el = document.getElementById("galerie");
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <section id="galerie" className="py-32 md:py-40 bg-[#070707]">
      <div className="px-4 max-w-7xl mx-auto">
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <span className="block w-8 h-px bg-[#c9a84c]" />
            <span className="text-[10px] uppercase tracking-[0.35em] text-[#c9a84c] font-medium">
              Galerie
            </span>
          </div>
          <h2
            className="font-serif font-light text-[#f5f0e8] leading-[1.0]"
            style={{ fontFamily: "var(--font-cormorant), serif", fontSize: "clamp(2.4rem, 6vw, 5rem)" }}
          >
            L&apos;excellence
            <br />
            <em style={{ color: "#c9a84c", fontStyle: "italic" }}>en images</em>
          </h2>
        </div>

        <div className="columns-2 md:columns-3 lg:columns-4 gap-3 space-y-3">
          {photos.map((photo, i) => (
            <div
              key={photo.id}
              className="group break-inside-avoid cursor-pointer"
              onClick={() => setLightbox(i)}
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(24px)",
                transition: `opacity 0.8s cubic-bezier(0.32,0.72,0,1) ${i * 60}ms, transform 0.8s cubic-bezier(0.32,0.72,0,1) ${i * 60}ms`,
              }}
            >
              <div className="p-1 rounded-xl border border-[rgba(201,168,76,0.07)] bg-white/[0.01] overflow-hidden">
                <div className="rounded-[calc(0.75rem-4px)] overflow-hidden relative">
                  <img
                    src={photo.src}
                    alt={photo.label}
                    className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-3">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#f5f0e8]">{photo.label}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {lightbox !== null && (
        <div
          className="fixed inset-0 z-50 bg-[#0a0a0a]/95 backdrop-blur-xl flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute top-6 right-6 w-10 h-10 rounded-full border border-[#2a2a2a] text-[#f5f0e8] flex items-center justify-center hover:border-[#c9a84c] hover:text-[#c9a84c] transition-all"
            onClick={() => setLightbox(null)}
            aria-label="Fermer"
          >
            ✕
          </button>
          <img
            src={photos[lightbox].src}
            alt={photos[lightbox].label}
            className="max-w-full max-h-[85vh] object-contain rounded-xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
}
