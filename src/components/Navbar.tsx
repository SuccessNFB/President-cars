"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

const links = [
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

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 flex justify-center pt-5 px-4">
        <nav
          className={cn(
            "flex items-center justify-between gap-8 px-6 h-14 rounded-full transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]",
            scrolled
              ? "bg-[#0a0a0a]/85 backdrop-blur-xl border border-[rgba(201,168,76,0.2)] shadow-[0_0_60px_rgba(0,0,0,0.9)] w-full max-w-3xl"
              : "bg-transparent w-full max-w-5xl"
          )}
        >
          {/* Logo */}
          <a href="#hero" className="flex items-center gap-3 shrink-0">
            <div className="w-9 h-9 rounded-full border border-[#c9a84c]/60 flex items-center justify-center bg-[#c9a84c]/5">
              <span className="text-[#c9a84c] text-lg">♛</span>
            </div>
            <div className="hidden sm:flex flex-col leading-none">
              <span
                className="text-[#f5f0e8] text-base font-medium tracking-widest"
                style={{ fontFamily: "var(--font-cormorant), serif" }}
              >
                President&apos;s
              </span>
              <span className="text-[#c9a84c] text-[10px] tracking-[0.4em] uppercase">Cars</span>
            </div>
          </a>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-7">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-[11px] tracking-[0.2em] uppercase text-[#a0a0a0] hover:text-[#c9a84c] transition-colors duration-300 font-medium"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="https://wa.me/330696017655"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2 rounded-full bg-[#c9a84c] text-[#0a0a0a] text-[11px] font-semibold tracking-[0.15em] uppercase hover:bg-[#e8c97a] active:scale-[0.98] transition-all duration-300 group"
            >
              Nous contacter
              <span className="w-4 h-4 rounded-full bg-[#0a0a0a]/10 flex items-center justify-center text-[9px] group-hover:translate-x-0.5 transition-transform">
                →
              </span>
            </a>
          </div>

          {/* Hamburger */}
          <button
            className="md:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5 relative"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            <span
              className={cn(
                "w-5 h-px bg-[#f5f0e8] block transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] absolute",
                open ? "rotate-45" : "-translate-y-[5px]"
              )}
            />
            <span
              className={cn(
                "w-5 h-px bg-[#f5f0e8] block transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] absolute",
                open ? "-rotate-45" : "translate-y-[5px]"
              )}
            />
          </button>
        </nav>
      </header>

      {/* Mobile overlay */}
      <div
        className={cn(
          "fixed inset-0 z-30 flex flex-col justify-end transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]",
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
        style={{ background: "rgba(10,10,10,0.97)", backdropFilter: "blur(24px)" }}
      >
        <div className="px-8 pb-16 pt-24 flex flex-col gap-8">
          {links.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className={cn(
                "font-serif text-5xl text-[#f5f0e8] hover:text-[#c9a84c] transition-all duration-700",
                open ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
              )}
              style={{
                fontFamily: "var(--font-cormorant), serif",
                fontStyle: "italic",
                transitionDelay: open ? `${100 + i * 60}ms` : "0ms",
              }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://wa.me/330696017655"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className={cn(
              "mt-4 self-start px-7 py-3.5 rounded-full bg-[#c9a84c] text-[#0a0a0a] text-sm font-semibold tracking-widest uppercase transition-all duration-700",
              open ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            )}
            style={{ transitionDelay: open ? "400ms" : "0ms" }}
          >
            WhatsApp
          </a>
        </div>
      </div>
    </>
  );
}
