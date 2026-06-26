import type { Metadata } from "next";
import { Cormorant_Garamond, Montserrat } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "President's Cars – Concessionnaire premium, importation auto en Martinique",
  description:
    "President's Cars – La référence automobile premium en Martinique. Vente de véhicules haut de gamme, importation sur-mesure depuis l'Europe et dépôt-vente d'exception à Fort-de-France.",
  keywords:
    "concessionnaire voiture prestige Martinique, importation auto Martinique, vente véhicule premium 972, dépôt vente voiture Martinique, President Cars, Fort-de-France voiture luxe",
  openGraph: {
    title: "President's Cars – Concessionnaire premium en Martinique",
    description: "Vente, importation sur-mesure et dépôt-vente de véhicules premium en Martinique.",
    locale: "fr_FR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${cormorant.variable} ${montserrat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#0a0a0a] text-[#f5f0e8]">
        {children}
      </body>
    </html>
  );
}
