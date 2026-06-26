export default function Footer() {
  const navLinks = [
    { label: "Accueil", href: "#hero" },
    { label: "Véhicules", href: "#catalogue" },
    { label: "Vendus", href: "#vendus" },
    { label: "Location", href: "#location" },
    { label: "Estimation", href: "#estimation" },
    { label: "Galerie", href: "#galerie" },
    { label: "Importation", href: "#importation" },
    { label: "Dépôt-Vente", href: "#depot-vente" },
    { label: "À propos", href: "#about" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <footer className="border-t border-[#1a1a1a] bg-[#070707] pt-16 pb-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-[#c9a84c] text-2xl">♛</span>
              <div>
                <div className="text-[#f5f0e8] text-base font-medium tracking-wider" style={{ fontFamily: "var(--font-cormorant), serif" }}>President&apos;s Cars</div>
                <div className="text-[#c9a84c] text-[9px] tracking-[0.4em] uppercase">Martinique</div>
              </div>
            </div>
            <p className="text-[#5a5a5a] text-xs leading-relaxed font-light max-w-xs">
              Concessionnaire premium en Martinique. Vente, importation sur-mesure et dépôt-vente d&apos;exception.
            </p>
            <p className="mt-3 text-[#c9a84c]/60 text-sm" style={{ fontFamily: "var(--font-cormorant), serif", fontStyle: "italic" }}>
              Plus qu&apos;un véhicule, un standing.
            </p>
          </div>

          <div>
            <h4 className="text-[10px] uppercase tracking-[0.3em] text-[#c9a84c] mb-6 font-medium">Navigation</h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-[#5a5a5a] text-sm font-light hover:text-[#c9a84c] transition-colors duration-300">{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] uppercase tracking-[0.3em] text-[#c9a84c] mb-6 font-medium">Contact</h4>
            <div className="space-y-3">
              <p className="text-[#5a5a5a] text-sm font-light">📍 Fort-de-France, Martinique</p>
              <p className="text-[#5a5a5a] text-sm font-light">
                <a href="tel:+596696667923" className="hover:text-[#c9a84c] transition-colors">0696 66 79 23</a>{" "}— Commercial
              </p>
              <p className="text-[#5a5a5a] text-sm font-light">
                <a href="https://wa.me/330696017655" target="_blank" rel="noopener noreferrer" className="hover:text-[#c9a84c] transition-colors">0696 01 76 55</a>{" "}— Direction
              </p>
              <p className="text-[#5a5a5a] text-sm font-light">
                <a href="mailto:contact.presidents.cars@gmail.com" className="hover:text-[#c9a84c] transition-colors">contact.presidents.cars@gmail.com</a>
              </p>
              <div className="flex items-center gap-3 pt-3">
                {[
                  { label: "Instagram", href: "https://instagram.com/presidents.cars" },
                  { label: "Facebook", href: "https://facebook.com" },
                  { label: "TikTok", href: "https://tiktok.com" },
                ].map((social) => (
                  <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full border border-[#2a2a2a] flex items-center justify-center text-[10px] text-[#5a5a5a] hover:border-[rgba(201,168,76,0.4)] hover:text-[#c9a84c] transition-all duration-300" aria-label={social.label}>
                    {social.label[0]}
                  </a>
                ))}
              </div>
              <div className="pt-2 space-y-1">
                <p className="text-[#3a3a3a] text-[11px]">Lun–Ven : 8h – 18h</p>
                <p className="text-[#3a3a3a] text-[11px]">Samedi : 8h – 13h · Dim : sur RDV</p>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-[#141414] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[#3a3a3a] text-[11px] tracking-wide">
            © {new Date().getFullYear()} President&apos;s Cars · Martinique · Tous droits réservés
          </p>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-4 text-[10px] text-[#3a3a3a]">
              <a href="#" className="hover:text-[#c9a84c] transition-colors">Mentions légales</a>
              <span>·</span>
              <a href="#" className="hover:text-[#c9a84c] transition-colors">CGV</a>
              <span>·</span>
              <a href="#" className="hover:text-[#c9a84c] transition-colors">Politique de confidentialité</a>
            </div>
            <span className="text-[#c9a84c] text-lg hidden sm:block">♛</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
