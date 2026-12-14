import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Francisco Luis Carrillo | Technical Product Owner & Data Analytics",
  description:
    "Technical Product Owner & Scrum Master especializado en Product Discovery, OKRs, interoperabilidad de sistemas, APIs bursátiles y Data Engineering / BI en Mercado de Capitales.",
  keywords: [
    "Technical Product Owner",
    "Product Discovery",
    "Scrum Master",
    "OKRs",
    "Mercado de Capitales",
    "BYMA",
    "Fintech",
    "Data Analytics",
    "Python",
    "SQL",
    "DuckDB",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="dark scroll-smooth">
      <body
        className={`${inter.className} bg-slate-950 text-slate-100 antialiased selection:bg-sky-500/30 selection:text-sky-200`}
      >
        {children}
      </body>
    </html>
  );
}