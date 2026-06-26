"use client";

import { useEffect, useRef, useState } from "react";

const steps = [
  { num: "01", label: "Contact", desc: "Décrivez-nous votre véhicule via notre formulaire ou par téléphone." },
  { num: "02", label: "Estimation gratuite", desc: "Nous analysons votre véhicule et vous donnons une fourchette de prix réaliste." },
  { num: "03", label: "Signature du mandat", desc: "Un contrat clair et transparent. Vous fixez votre prix de vente." },
  { num: "04", label: "Commercialisation", desc: "Photos professionnelles, annonces premium, diffusion sur notre réseau d'acheteurs qualifiés." },
  { num: "05", label: "Vendu — vous êtes payé", desc: "Transaction sécurisée, zéro risque pour vous. Votre argent, sans délai." },
];

const comparatif = [
  { label: "Prix de vente", classique: "Prix imposé par le concessionnaire", presidents: "Vous fixez votre prix" },
  { label: "Délai de vente", classique: "Aléatoire, souvent longs", presidents: "Délai moyen : 21 jours" },
  { label: "Visibilité", classique: "Stock interne limité", presidents: "Réseau premium & acheteurs qualifiés" },
  { label: "Transparence", classique: "Reprise décotée sans explication", presidents: "Commission claire et annoncée" },
  { label: "Effort", classique: "Démarches à votre charge", presidents: "Zéro effort — on s'occupe de tout" },
];

const commissions = [
  { range: "Moins de 15 000 €", taux: "12 %" },
  { range: "15 000 – 30 000 €", taux: "10 %" },
  { range: "Plus de 30 000 €", taux: "8 % — négociable" },
];

const testimonials = [
  { name: "Patrick D.", location: "Fort-de-France", vehicle: "Mercedes Classe C", quote: "Vendu en 14 jours. Aucun effort de ma part, tout était géré. Je recommande à 100 %.", stars: 5 },
  { name: "Sophie M.", location: "Le Lamentin", vehicle: "Audi Q3", quote: "Service impeccable. L'estimation était juste et le mandat très clair. Résultat : vendu au prix demandé.", stars: 5 },
  { name: "Karim T.", location: "Schoelcher", vehicle: "BMW Série 3", quote: "J'avais mis 3 mois à essayer de vendre seul. Eux : 21 jours. Avec moins de stress et plus d'argent.", stars: 5 },
];

export default function DepotVente() {
  const sectionRef = useRef<HTMLElement>(null);
  const [form, setForm] = useState({ marque: "", modele: "", annee: "", kilometrage: "", etat: "Très bon état", prix: "", nom: "", telephone: "", message: "", rgpd: false });
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          section.querySelectorAll<HTMLElement>(".dv-reveal").forEach((el, i) => {
            setTimeout(() => { el.style.opacity = "1"; el.style.transform = "translateY(0)"; }, i * 80);
          });
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Bonjour, je souhaite confier mon véhicule en dépôt-vente :
• Marque / Modèle : ${form.marque} ${form.modele}
• Année : ${form.annee}
• Kilométrage : ${form.kilometrage} km
• État : ${form.etat}
• Prix souhaité : ${form.prix}
• Nom : ${form.nom}
• Téléphone : ${form.telephone}
${form.message ? `• Message : ${form.message}` : ""}`;
    window.open(`https://wa.me/330696017655?text=${encodeURIComponent(msg)}`, "_blank");
    setSent(true);
  };

  return (
    <section id="depot-vente" ref={sectionRef} className="py-32 md:py-40 bg-[#070707]">
      <div className="px-4 max-w-7xl mx-auto">

        {/* Header */}
        <div className="mb-20 dv-reveal" style={{ opacity: 0, transform: "translateY(32px)", transition: "opacity 0.9s cubic-bezier(0.32,0.72,0,1), transform 0.9s cubic-bezier(0.32,0.72,0,1)" }}>
          <div className="flex items-center gap-3 mb-6">
            <span className="block w-8 h-px bg-[#c9a84c]" />
            <span className="text-[10px] uppercase tracking-[0.35em] text-[#c9a84c] font-medium">Dépôt-Vente</span>
          </div>
          <h2 className="font-serif font-light text-[#f5f0e8] leading-[1.0] mb-6" style={{ fontFamily: "var(--font-cormorant), serif", fontSize: "clamp(2.4rem, 6vw, 5rem)" }}>
            Nous vendons votre voiture <em style={{ color: "#c9a84c", fontStyle: "italic" }}>pour vous</em>
          </h2>
          <p className="text-[#6b6b6b] text-sm leading-relaxed font-light max-w-2xl">
            Confiez-nous votre véhicule et nous gérons tout : photos, annonces, visites, négociation, transaction. Vous touchez votre argent. Sans effort. Sans risque.
          </p>
          <div className="flex flex-wrap gap-6 mt-10">
            {[
              { val: "21 jours", label: "Délai moyen de vente" },
              { val: "95 %", label: "Vendus au prix demandé" },
              { val: "0 €", label: "Frais si non vendu" },
            ].map((stat) => (
              <div key={stat.val} className="flex items-center gap-3">
                <span className="font-serif text-[#c9a84c] text-3xl font-light" style={{ fontFamily: "var(--font-cormorant), serif" }}>{stat.val}</span>
                <span className="text-[#4a4a4a] text-[10px] uppercase tracking-[0.2em] font-medium max-w-[80px] leading-tight">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Process */}
        <div className="mb-24">
          <div className="dv-reveal flex items-center gap-3 mb-10" style={{ opacity: 0, transform: "translateY(24px)", transition: "opacity 0.9s cubic-bezier(0.32,0.72,0,1) 80ms, transform 0.9s cubic-bezier(0.32,0.72,0,1) 80ms" }}>
            <span className="block w-8 h-px bg-[#c9a84c]" />
            <span className="text-[10px] uppercase tracking-[0.35em] text-[#c9a84c] font-medium">Comment ça marche</span>
          </div>
          <div className="relative">
            <div className="absolute left-5 top-6 bottom-6 w-px bg-gradient-to-b from-[#c9a84c]/40 via-[#c9a84c]/20 to-transparent hidden md:block" />
            <div className="space-y-4">
              {steps.map((step, i) => (
                <div key={step.num} className="dv-reveal flex gap-6 items-start" style={{ opacity: 0, transform: "translateY(24px)", transition: `opacity 0.8s cubic-bezier(0.32,0.72,0,1) ${(i + 2) * 80}ms, transform 0.8s cubic-bezier(0.32,0.72,0,1) ${(i + 2) * 80}ms` }}>
                  <div className="w-10 h-10 rounded-full border border-[rgba(201,168,76,0.3)] bg-[#070707] flex items-center justify-center shrink-0 z-10">
                    <span className="text-[#c9a84c] text-[10px] font-medium tracking-widest">{step.num}</span>
                  </div>
                  <div className="flex-1 p-1 rounded-xl border border-[#1a1a1a] bg-white/[0.01] mb-2">
                    <div className="p-5 rounded-[calc(0.75rem-4px)]" style={{ background: "#0f0f0f", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.03)" }}>
                      <h4 className="font-serif text-lg font-medium text-[#f5f0e8] mb-1" style={{ fontFamily: "var(--font-cormorant), serif" }}>{step.label}</h4>
                      <p className="text-[#6b6b6b] text-sm font-light">{step.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Comparatif */}
        <div className="dv-reveal mb-24" style={{ opacity: 0, transform: "translateY(32px)", transition: "opacity 0.9s cubic-bezier(0.32,0.72,0,1) 400ms, transform 0.9s cubic-bezier(0.32,0.72,0,1) 400ms" }}>
          <div className="flex items-center gap-3 mb-10">
            <span className="block w-8 h-px bg-[#c9a84c]" />
            <span className="text-[10px] uppercase tracking-[0.35em] text-[#c9a84c] font-medium">Pourquoi nous choisir</span>
          </div>
          <div className="p-1.5 rounded-2xl border border-[rgba(201,168,76,0.1)] bg-white/[0.01] overflow-hidden">
            <div className="rounded-[calc(1rem-6px)] overflow-hidden" style={{ background: "#0f0f0f" }}>
              <div className="grid grid-cols-3 border-b border-[#1a1a1a]">
                <div className="p-4 md:p-5" />
                <div className="p-4 md:p-5 border-l border-[#1a1a1a]"><p className="text-[10px] uppercase tracking-[0.25em] text-[#4a4a4a] font-medium">Concession classique</p></div>
                <div className="p-4 md:p-5 border-l border-[rgba(201,168,76,0.15)] bg-[rgba(201,168,76,0.03)]"><p className="text-[10px] uppercase tracking-[0.25em] text-[#c9a84c] font-medium">Dépôt-Vente President&apos;s</p></div>
              </div>
              {comparatif.map((row, i) => (
                <div key={row.label} className={`grid grid-cols-3 border-b border-[#141414] ${i === comparatif.length - 1 ? "border-b-0" : ""}`}>
                  <div className="p-4 md:p-5"><p className="text-[11px] uppercase tracking-[0.2em] text-[#5a5a5a] font-medium">{row.label}</p></div>
                  <div className="p-4 md:p-5 border-l border-[#1a1a1a] flex items-start gap-2"><span className="text-[#4a4a4a] text-sm mt-0.5">✕</span><p className="text-[#4a4a4a] text-sm font-light">{row.classique}</p></div>
                  <div className="p-4 md:p-5 border-l border-[rgba(201,168,76,0.15)] bg-[rgba(201,168,76,0.02)] flex items-start gap-2"><span className="text-[#c9a84c] text-sm mt-0.5">✓</span><p className="text-[#d0c8b8] text-sm font-light">{row.presidents}</p></div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Commissions */}
        <div className="dv-reveal mb-24" style={{ opacity: 0, transform: "translateY(32px)", transition: "opacity 0.9s cubic-bezier(0.32,0.72,0,1) 480ms, transform 0.9s cubic-bezier(0.32,0.72,0,1) 480ms" }}>
          <div className="flex items-center gap-3 mb-10">
            <span className="block w-8 h-px bg-[#c9a84c]" />
            <span className="text-[10px] uppercase tracking-[0.35em] text-[#c9a84c] font-medium">Nos commissions</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {commissions.map((c, i) => (
              <div key={c.range} className={`p-1.5 rounded-2xl border ${i === 1 ? "border-[rgba(201,168,76,0.2)]" : "border-[rgba(201,168,76,0.07)]"} bg-white/[0.01]`}>
                <div className={`p-8 rounded-[calc(1rem-6px)] flex flex-col gap-3 ${i === 1 ? "bg-[linear-gradient(160deg,#14120a_0%,#0f0e0a_100%)]" : ""}`} style={{ background: i !== 1 ? "#0f0f0f" : undefined, boxShadow: "inset 0 1px 1px rgba(255,255,255,0.03)" }}>
                  <p className="text-[10px] uppercase tracking-[0.25em] text-[#6b6b6b]">{c.range}</p>
                  <p className="font-serif text-4xl font-light text-[#c9a84c]" style={{ fontFamily: "var(--font-cormorant), serif" }}>{c.taux}</p>
                  <p className="text-[#4a4a4a] text-xs font-light">de commission sur le prix de vente</p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-4 text-[11px] text-[#4a4a4a] font-light">* Aucun frais si le véhicule n&apos;est pas vendu. Commission prélevée uniquement à la vente.</p>
        </div>

        {/* Form */}
        <div className="dv-reveal mb-24" style={{ opacity: 0, transform: "translateY(32px)", transition: "opacity 0.9s cubic-bezier(0.32,0.72,0,1) 560ms, transform 0.9s cubic-bezier(0.32,0.72,0,1) 560ms" }}>
          <div className="flex items-center gap-3 mb-10">
            <span className="block w-8 h-px bg-[#c9a84c]" />
            <span className="text-[10px] uppercase tracking-[0.35em] text-[#c9a84c] font-medium">Confier mon véhicule</span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-start">
            <div className="lg:col-span-3 p-1.5 rounded-2xl border border-[rgba(201,168,76,0.12)] bg-white/[0.01]">
              <div className="p-8 rounded-[calc(1rem-6px)]" style={{ background: "linear-gradient(160deg, #111111 0%, #0d0d0d 100%)", boxShadow: "inset 0 1px 1px rgba(255,255,255,0.03)" }}>
                {sent ? (
                  <div className="text-center py-12">
                    <span className="text-[#c9a84c] text-5xl block mb-4">✓</span>
                    <h3 className="font-serif text-2xl text-[#f5f0e8] mb-2" style={{ fontFamily: "var(--font-cormorant), serif" }}>Demande envoyée !</h3>
                    <p className="text-[#6b6b6b] text-sm font-light">Nous vous recontactons sous 24h pour fixer l&apos;estimation.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <h3 className="font-serif text-2xl font-light text-[#f5f0e8] mb-6" style={{ fontFamily: "var(--font-cormorant), serif" }}>Votre véhicule</h3>
                    <div className="grid grid-cols-2 gap-4">
                      {[
                        { key: "marque", label: "Marque", placeholder: "Mercedes, BMW…" },
                        { key: "modele", label: "Modèle", placeholder: "Classe C, Série 3…" },
                        { key: "annee", label: "Année", placeholder: "2019" },
                        { key: "kilometrage", label: "Kilométrage (km)", placeholder: "85 000" },
                      ].map((field) => (
                        <div key={field.key}>
                          <label className="block text-[10px] uppercase tracking-[0.25em] text-[#6b6b6b] mb-2">{field.label}</label>
                          <input type="text" placeholder={field.placeholder} value={form[field.key as keyof typeof form] as string} onChange={(e) => setForm({ ...form, [field.key]: e.target.value })} className="w-full px-4 py-3 rounded-xl bg-[#0a0a0a] border border-[#1e1e1e] text-[#f5f0e8] text-sm placeholder-[#3a3a3a] focus:outline-none focus:border-[rgba(201,168,76,0.35)] transition-colors" required />
                        </div>
                      ))}
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] uppercase tracking-[0.25em] text-[#6b6b6b] mb-2">État général</label>
                        <select value={form.etat} onChange={(e) => setForm({ ...form, etat: e.target.value })} className="w-full px-4 py-3 rounded-xl bg-[#0a0a0a] border border-[#1e1e1e] text-[#f5f0e8] text-sm focus:outline-none focus:border-[rgba(201,168,76,0.35)] transition-colors appearance-none">
                          {["Excellent état", "Très bon état", "Bon état", "État moyen", "À rénover"].map((v) => <option key={v} value={v} className="bg-[#0a0a0a]">{v}</option>)}
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] uppercase tracking-[0.25em] text-[#6b6b6b] mb-2">Prix souhaité (€)</label>
                        <input type="text" placeholder="25 000" value={form.prix} onChange={(e) => setForm({ ...form, prix: e.target.value })} className="w-full px-4 py-3 rounded-xl bg-[#0a0a0a] border border-[#1e1e1e] text-[#f5f0e8] text-sm placeholder-[#3a3a3a] focus:outline-none focus:border-[rgba(201,168,76,0.35)] transition-colors" />
                      </div>
                    </div>
                    <div className="border-t border-[#1a1a1a] pt-5">
                      <p className="font-serif text-xl font-light text-[#f5f0e8] mb-4" style={{ fontFamily: "var(--font-cormorant), serif" }}>Vos coordonnées</p>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[10px] uppercase tracking-[0.25em] text-[#6b6b6b] mb-2">Nom complet</label>
                          <input type="text" placeholder="Jean Martin" value={form.nom} onChange={(e) => setForm({ ...form, nom: e.target.value })} className="w-full px-4 py-3 rounded-xl bg-[#0a0a0a] border border-[#1e1e1e] text-[#f5f0e8] text-sm placeholder-[#3a3a3a] focus:outline-none focus:border-[rgba(201,168,76,0.35)] transition-colors" required />
                        </div>
                        <div>
                          <label className="block text-[10px] uppercase tracking-[0.25em] text-[#6b6b6b] mb-2">Téléphone</label>
                          <input type="tel" placeholder="0696 XX XX XX" value={form.telephone} onChange={(e) => setForm({ ...form, telephone: e.target.value })} className="w-full px-4 py-3 rounded-xl bg-[#0a0a0a] border border-[#1e1e1e] text-[#f5f0e8] text-sm placeholder-[#3a3a3a] focus:outline-none focus:border-[rgba(201,168,76,0.35)] transition-colors" required />
                        </div>
                      </div>
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.25em] text-[#6b6b6b] mb-2">Message (optionnel)</label>
                      <textarea placeholder="Informations complémentaires, options, historique…" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} rows={3} className="w-full px-4 py-3 rounded-xl bg-[#0a0a0a] border border-[#1e1e1e] text-[#f5f0e8] text-sm placeholder-[#3a3a3a] focus:outline-none focus:border-[rgba(201,168,76,0.35)] transition-colors resize-none" />
                    </div>
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input type="checkbox" checked={form.rgpd} onChange={(e) => setForm({ ...form, rgpd: e.target.checked })} className="mt-1 w-4 h-4 rounded border border-[#2a2a2a] bg-[#0a0a0a] accent-[#c9a84c]" required />
                      <span className="text-[11px] text-[#4a4a4a] font-light leading-relaxed">J&apos;accepte que mes données soient utilisées pour traiter ma demande d&apos;estimation. Aucune transmission à des tiers.</span>
                    </label>
                    <button type="submit" className="w-full py-4 rounded-full bg-[#c9a84c] text-[#0a0a0a] text-[11px] font-semibold tracking-[0.2em] uppercase hover:bg-[#e8c97a] active:scale-[0.98] transition-all duration-300 mt-2">Confier mon véhicule →</button>
                  </form>
                )}
              </div>
            </div>
            <div className="lg:col-span-2 space-y-6">
              <div className="p-1.5 rounded-2xl border border-[rgba(201,168,76,0.15)] bg-gradient-to-b from-[rgba(201,168,76,0.05)] to-transparent">
                <div className="p-8 rounded-[calc(1rem-6px)] space-y-5" style={{ background: "linear-gradient(160deg, #14120a 0%, #0f0e0a 100%)", boxShadow: "inset 0 1px 1px rgba(255,255,255,0.04)" }}>
                  <span className="text-[#c9a84c] text-3xl">◎</span>
                  <h3 className="font-serif text-2xl font-medium text-[#f5f0e8]" style={{ fontFamily: "var(--font-cormorant), serif" }}>Pourquoi choisir le dépôt-vente ?</h3>
                  <ul className="space-y-3">
                    {["Estimation gratuite sous 24h", "Zéro effort de votre côté", "Vous fixez votre prix", "Réseau d'acheteurs qualifiés", "Transaction 100 % sécurisée", "Paiement garanti à la vente"].map((f) => (
                      <li key={f} className="flex items-center gap-3 text-sm text-[#8b8b8b] font-light"><span className="text-[#c9a84c] text-xs shrink-0">✓</span>{f}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <a href="https://wa.me/330696017655?text=Bonjour%2C%20je%20souhaite%20confier%20mon%20v%C3%A9hicule%20en%20d%C3%A9p%C3%B4t-vente." target="_blank" rel="noopener noreferrer" className="block w-full py-3.5 rounded-full border border-[rgba(201,168,76,0.3)] text-[#c9a84c] text-[11px] font-semibold tracking-[0.2em] uppercase text-center hover:bg-[#c9a84c] hover:text-[#0a0a0a] transition-all duration-300">Contacter via WhatsApp</a>
            </div>
          </div>
        </div>

        {/* Testimonials */}
        <div className="dv-reveal" style={{ opacity: 0, transform: "translateY(32px)", transition: "opacity 0.9s cubic-bezier(0.32,0.72,0,1) 640ms, transform 0.9s cubic-bezier(0.32,0.72,0,1) 640ms" }}>
          <div className="flex items-center gap-3 mb-10">
            <span className="block w-8 h-px bg-[#c9a84c]" />
            <span className="text-[10px] uppercase tracking-[0.35em] text-[#c9a84c] font-medium">Témoignages</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {testimonials.map((t) => (
              <div key={t.name} className="p-1.5 rounded-2xl border border-[rgba(201,168,76,0.08)] bg-white/[0.01]">
                <div className="p-7 rounded-[calc(1rem-6px)] flex flex-col gap-5 h-full" style={{ background: "#0f0f0f", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.03)" }}>
                  <div className="flex gap-0.5">{Array.from({ length: t.stars }).map((_, i) => <span key={i} className="text-[#c9a84c] text-sm">★</span>)}</div>
                  <p className="font-serif text-lg font-light text-[#d0c8b8] leading-snug flex-1" style={{ fontFamily: "var(--font-cormorant), serif", fontStyle: "italic" }}>&ldquo;{t.quote}&rdquo;</p>
                  <div className="border-t border-[#1a1a1a] pt-4">
                    <p className="text-[#f5f0e8] text-sm font-medium">{t.name}</p>
                    <p className="text-[#4a4a4a] text-xs font-light">{t.location} · {t.vehicle}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
