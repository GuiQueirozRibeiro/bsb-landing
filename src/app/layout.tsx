import type { Metadata, Viewport } from "next";
import { Archivo, Source_Sans_3 } from "next/font/google";
import "./globals.css";

// Archivo nos titulos (letreiro de obra, largo e firme); Source Sans 3 no texto
// corrido, que le bem em tamanho grande para o publico de 40 a 70 anos.
const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
  axes: ["wdth"],
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-source-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://bsbengenhariacondominial.com.br"),
  title: "SGP Condomínios",
  description:
    "SGP (Sistema de Gestão Patrimonial) é o aplicativo da BSB Engenharia Condominial para síndicos, gestores e moradores. Manutenção pela NBR 5674, laudos com ART, três orçamentos por contratação, prestação de contas e os cursos do Eng. Diógenes Suhett.",
  openGraph: {
    title: "SGP Condomínios: Sistema de Gestão Patrimonial",
    description:
      "Aplicativo oficial da BSB Engenharia Condominial. Manutenção NBR 5674, governança e laudos técnicos com ART.",
    url: "https://bsbengenhariacondominial.com.br",
    siteName: "BSB Engenharia Condominial",
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "/icon-512.png",
        width: 512,
        height: 512,
        alt: "SGP Condomínios - BSB Engenharia Condominial",
      },
    ],
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  themeColor: "#F0582C",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`scroll-smooth ${archivo.variable} ${sourceSans.variable}`}>
      <body className="font-sans antialiased bg-white text-tinta">
        {children}
      </body>
    </html>
  );
}
