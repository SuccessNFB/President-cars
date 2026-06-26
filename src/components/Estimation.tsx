"use client";

import { useState } from "react";

export default function Estimation() {
  const [form, setForm] = useState({
    marque: "",
    modele: "",
    version: "",
    annee: "",
    kilometrage: "",
    energie: "Essence",
    boite: "Automatique",
    etat: "Très bon état",
    historique: "Complet",
    prix: "",
    nom: "",
    telephone: "",
    email: "",
    rgpd: false,
  });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Bonjour, je souhaite une estimation gratuite pour :
• Marque : ${form.marque}
• Modèle : ${form.modele}${form.version ? `\n• Version : ${form.version}` : ""}
• Année : ${form.annee}
• Kilométrage : ${form.kilometrage} km
• Énergie : ${form.energie}
• Boîte : ${form.boite}
• État : ${form.etat}
• Historique entretien : ${form.historique}${form.prix ? `\n• Prix souhaité : ${form.prix} €` : ""}
• Nom : ${form.nom}
• Téléphone : ${form.telephone}${form.email ? `\n• Email : ${form.email}` : ""}`;
    window.open(`https://wa.me/330696017655?text=${encodeURIComponent(msg)}`, "_blank");
    setSent(true);
  };

  const inputClass = "w-full px-4 py-3 rounded-xl bg-[#0a0a0a] border border-[#1e1e1e] text-[#f5f0e8] text-sm placeholder-[#3a3a3a] focus:outline-none focus:border-[rgba(201,168,76,0.35)] transition-colors";
  const selectClass = `${inputClass} appearance-none`;
  const labelClass = "block text-[10px] uppercase tracking-[0.25em] text-[#6b6b6b] mb-2";

  return (
    <section id="estimation" className="py-32 md:py-40 px-4 max-w-7xl mx-auto">
      <div className="mb-16">
        <div className="flex items-center gap-3 mb-6">
          <span className="block w-8 h-px bg-[#c9a84c]" />
          <span className="text-[10px] uppercase tracking-[0.35em] text-[#c9a84c] font-medium">
            Estimation gratuite
          </span>
        </div>
        <h2
          className="font-serif font-light text-[#f5f0e8] leading-[1.0] mb-4"
          style={{ fontFamily: "var(--font-cormorant), serif", fontSize: "clamp(2.4rem, 6vw, 5rem)" }}
        >
          Quelle est la valeur
          <br />
          de <em style={{ color: "#c9a84c", fontStyle: "italic" }}>votre véhicule ?</em>
        </h2>
        <p className="text-[#6b6b6b] text-sm leading-relaxed font-light max-w-lg">
          Remplissez le formulaire et recevez une estimation professionnelle sous 24h ouvrées.
          Sans engagement, sans frais.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-start">
        <div className="lg:col-span-3 p-1.5 rounded-2xl border border-[rgba(201,168,76,0.12)] bg-white/[0.01]">
          <div
            className="p-8 rounded-[calc(1rem-6px)]"
            style={{ background: "linear-gradient(160deg, #111111 0%, #0d0d0d 100%)", boxShadow: "inset 0 1px 1px rgba(255,255,255,0.03)" }}
          >
            {sent ? (
              <div className="text-center py-12">
                <span className="text-[#c9a84c] text-5xl block mb-4">✓</span>
                <h3
                  className="font-serif text-2xl text-[#f5f0e8] mb-2"
                  style={{ fontFamily: "var(--font-cormorant), serif" }}
                >
                  Demande envoyée !
                </h3>
                <p className="text-[#6b6b6b] text-sm font-light">
                  Nous vous répondrons sous 24h ouvrées.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <p
                  className="font-serif text-xl font-light text-[#f5f0e8] mb-2"
                  style={{ fontFamily: "var(--font-cormorant), serif" }}
                >
                  Votre véhicule
                </p>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Marque</label>
                    <input type="text" placeholder="Mercedes, BMW…" value={form.marque} onChange={(e) => setForm({ ...form, marque: e.target.value })} className={inputClass} required />
                  </div>
                  <div>
                    <label className={labelClass}>Modèle</label>
                    <input type="text" placeholder="Classe E, X5…" value={form.modele} onChange={(e) => setForm({ ...form, modele: e.target.value })} className={inputClass} required />
                  </div>
                </div>

                <div>
                  <label className={labelClass}>Version / Finition</label>
                  <input type="text" placeholder="AMG Line, M Sport…" value={form.version} onChange={(e) => setForm({ ...form, version: e.target.value })} className={inputClass} />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Année</label>
                    <input type="text" placeholder="2021" value={form.annee} onChange={(e) => setForm({ ...form, annee: e.target.value })} className={inputClass} required />
                  </div>
                  <div>
                    <label className={labelClass}>Kilométrage</label>
                    <input type="text" placeholder="45 000" value={form.kilometrage} onChange={(e) => setForm({ ...form, kilometrage: e.target.value })} className={inputClass} required />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Énergie</label>
                    <select value={form.energie} onChange={(e) => setForm({ ...form, energie: e.target.value })} className={selectClass}>
                      {["Essence", "Diesel", "Hybride", "Hybride rechargeable", "Électrique", "GPL"].map((v) => (
                        <option key={v} value={v} className="bg-[#0a0a0a]">{v}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className={labelClass}>Boîte de vitesses</label>
                    <select value={form.boite} onChange={(e) => setForm({ ...form, boite: e.target.value })} className={selectClass}>
                      {["Automatique", "Manuelle"].map((v) => (
                        <option key={v} value={v} className="bg-[#0a0a0a]">{v}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>État général</label>
                    <select value={form.etat} onChange={(e) => setForm({ ...form, etat: e.target.value })} className={selectClass}>
                      {["Excellent état", "Très bon état", "Bon état", "État moyen", "À rénover"].map((v) => (
                        <option key={v} value={v} className="bg-[#0a0a0a]">{v}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className={labelClass}>Historique entretien</label>
                    <select value={form.historique} onChange={(e) => setForm({ ...form, historique: e.target.value })} className={selectClass}>
                      {["Complet", "Partiel", "Inconnu"].map((v) => (
                        <option key={v} value={v} className="bg-[#0a0a0a]">{v}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className={labelClass}>Prix souhaité (€) — optionnel</label>
                  <input type="text" placeholder="Ex : 18 000" value={form.prix} onChange={(e) => setForm({ ...form, prix: e.target.value })} className={inputClass} />
                </div>

                <div className="border-t border-[#1a1a1a] pt-5">
                  <p className="font-serif text-xl font-light text-[#f5f0e8] mb-4" style={{ fontFamily: "var(--font-cormorant), serif" }}>Vos coordonnées</p>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className={labelClass}>Nom complet</label>
                      <input type="text" placeholder="Jean Martin" value={form.nom} onChange={(e) => setForm({ ...form, nom: e.target.value })} className={inputClass} required />
                    </div>
                    <div>
                      <label className={labelClass}>Téléphone</label>
                      <input type="tel" placeholder="0696 XX XX XX" value={form.telephone} onChange={(e) => setForm({ ...form, telephone: e.target.value })} className={inputClass} required />
                    </div>
                  </div>
                  <div className="mt-4">
                    <label className={labelClass}>Email — optionnel</label>
                    <input type="email" placeholder="votre@email.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={inputClass} />
                  </div>
                </div>

                <label className="flex items-start gap-3 cursor-pointer">
                  <input type="checkbox" checked={form.rgpd} onChange={(e) => setForm({ ...form, rgpd: e.target.checked })} className="mt-1 w-4 h-4 rounded border border-[#2a2a2a] bg-[#0a0a0a] accent-[#c9a84c]" required />
                  <span className="text-[11px] text-[#4a4a4a] font-light leading-relaxed">
                    J&apos;accepte que mes données soient utilisées pour traiter ma demande d&apos;estimation. Aucune transmission à des tiers.
                  </span>
                </label>

                <button type="submit" className="w-full py-4 rounded-full bg-[#c9a84c] text-[#0a0a0a] text-[11px] font-semibold tracking-[0.2em] uppercase hover:bg-[#e8c97a] active:scale-[0.98] transition-all duration-300 mt-2">
                  Demander mon estimation gratuite →
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          {[
            { icon: "◯", title: "Gratuit & sans engagement", desc: "Notre estimation est entièrement gratuite. Aucune obligation de confier votre véhicule." },
            { icon: "⊕", title: "Expertise professionnelle", desc: "Nos experts évaluent votre véhicule selon le marché local martiniquais et européen." },
            { icon: "◎", title: "Réponse rapide", desc: "Estimation personnalisée sous 24h ouvrées, par téléphone ou WhatsApp." },
          ].map((item) => (
            <div key={item.title} className="flex gap-5">
              <div className="w-10 h-10 rounded-full border border-[rgba(201,168,76,0.25)] flex items-center justify-center shrink-0 text-[#c9a84c] mt-1">{item.icon}</div>
              <div>
                <h4 className="font-serif text-xl font-medium text-[#f5f0e8] mb-1" style={{ fontFamily: "var(--font-cormorant), serif" }}>{item.title}</h4>
                <p className="text-[#6b6b6b] text-sm font-light leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}

          <div className="p-1 rounded-xl border border-[#1a1a1a] bg-white/[0.01] mt-4">
            <div className="p-5 rounded-[calc(0.75rem-4px)]" style={{ background: "#0f0f0f" }}>
              <p className="text-[10px] uppercase tracking-[0.25em] text-[#6b6b6b] mb-3">Préférez appeler ?</p>
              <a href="tel:+596696667923" className="text-[#c9a84c] font-serif text-xl hover:text-[#e8c97a] transition-colors" style={{ fontFamily: "var(--font-cormorant), serif" }}>0696 66 79 23</a>
              <p className="text-[#3a3a3a] text-xs mt-1">Lun–Ven : 8h–18h · Sam : 8h–13h</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
