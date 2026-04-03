import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Yıldırım Defence | Savunma Teknolojileri",
    template: "%s | Yıldırım Defence",
  },
  description:
    "Yıldırım Defence — Hava, kara ve denizde üstünlük için yıldırım hızında savunma teknolojileri. İnsansız hava araçları, hava savunma, elektronik harp ve C4ISR sistemleri.",
  keywords: [
    "savunma teknolojileri",
    "insansız hava aracı",
    "hava savunma",
    "drone",
    "elektronik harp",
    "C4ISR",
    "Yıldırım Defence",
    "Türk savunma sanayii",
  ],
  authors: [{ name: "Yıldırım Defence" }],
  creator: "Yıldırım Defence Savunma Teknolojileri A.Ş.",
  openGraph: {
    type: "website",
    locale: "tr_TR",
    title: "Yıldırım Defence | Savunma Teknolojileri",
    description: "Yıldırım hızında savunma teknolojileri. 42+ ülkede operasyonel sistemler.",
    siteName: "Yıldırım Defence",
  },
  twitter: {
    card: "summary_large_image",
    title: "Yıldırım Defence",
    description: "Yıldırım hızında savunma teknolojileri.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" className="dark scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased bg-bg text-white">
        {children}
      </body>
    </html>
  );
}
