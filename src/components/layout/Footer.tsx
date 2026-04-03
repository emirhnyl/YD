"use client";

import Link from "next/link";
import { BoltIcon, MapPinIcon, PhoneIcon, MailIcon } from "@/components/icons";

const footerLinks = {
  "Ürünler": [
    { label: "YD BOLT-1", href: "/products/yd-bolt-1" },
    { label: "THUNDER SHIELD", href: "/products/yd-thunder-shield" },
    { label: "STORM EYE", href: "/products/yd-storm-eye" },
    { label: "LIGHTNING COMM", href: "/products/yd-lightning-comm" },
    { label: "VOLT STRIKE", href: "/products/yd-volt-strike" },
  ],
  "Şirket": [
    { label: "Hakkımızda", href: "#about" },
    { label: "Teknoloji", href: "#technology" },
    { label: "Projeler", href: "#projects" },
    { label: "Haberler", href: "#news" },
    { label: "Kariyer", href: "#kariyer" },
  ],
  "Kaynaklar": [
    { label: "Teknik Dökümanlar", href: "#" },
    { label: "AR-GE Merkezi", href: "#" },
    { label: "Sertifikalar", href: "#" },
    { label: "Gizlilik Politikası", href: "#" },
  ],
};

const socials = [
  {
    name: "LinkedIn",
    href: "#",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    name: "Twitter/X",
    href: "#",
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    href: "#",
    icon: (
      <svg width="18" height="13" viewBox="0 0 24 17" fill="currentColor" aria-hidden>
        <path d="M23.5 2.5S23.2.8 22.5.1C21.6-.8 20.6-.8 20 -.7 16.7 0 12 0 12 0S7.3 0 4 -.7C3.4-.8 2.4-.8 1.5.1.8.8.5 2.5.5 2.5S.2 4.5.2 6.5v1.9c0 2 .3 4 .3 4s.3 1.7 1 2.4c.9.9 2.1.9 2.6 1C5.5 16 12 16 12 16s4.8 0 8-.7c.6-.1 1.6-.1 2.5-1 .7-.7 1-2.4 1-2.4s.3-2 .3-4V6.5c0-2-.3-4-.3-4zM9.7 11V4.8l6.6 3.1L9.7 11z" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer className="relative bg-bg-surface border-t border-primary/10 pt-16 pb-8 overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 bg-grid opacity-30 pointer-events-none" />
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(0,212,255,0.5), transparent)" }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Top grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-primary/10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <BoltIcon size={28} color="#00D4FF" className="drop-shadow-[0_0_8px_rgba(0,212,255,0.7)]" />
              <div>
                <span className="font-display text-base font-bold tracking-widest text-white">YILDIRIM</span>
                <span className="block font-mono-custom text-[10px] tracking-[0.4em] text-primary/80">DEFENCE</span>
              </div>
            </div>
            <p className="text-muted text-sm leading-relaxed max-w-xs mb-6">
              Yıldırım hızında savunma teknolojileri. Hava, kara ve denizde üstünlük için mühendislik.
            </p>

            {/* Contact info */}
            <div className="space-y-2.5">
              {[
                { icon: <MapPinIcon size={14} color="#00D4FF" />, text: "Ankara Teknoloji Geliştirme Bölgesi, Türkiye" },
                { icon: <PhoneIcon size={14} color="#00D4FF" />, text: "+90 312 000 00 00" },
                { icon: <MailIcon size={14} color="#00D4FF" />, text: "info@yildirimdefence.com" },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-2.5">
                  <span className="mt-0.5 shrink-0">{item.icon}</span>
                  <span className="text-xs text-text-secondary">{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="section-label mb-4">{category}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-text-secondary hover:text-primary transition-colors duration-200 hover:translate-x-1 inline-block"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted">
            © {new Date().getFullYear()} Yıldırım Defence Savunma Teknolojileri A.Ş. Tüm hakları saklıdır.
          </p>

          {/* Socials */}
          <div className="flex items-center gap-3">
            {socials.map((s) => (
              <a
                key={s.name}
                href={s.href}
                aria-label={s.name}
                className="w-8 h-8 flex items-center justify-center border border-primary/20 text-muted hover:text-primary hover:border-primary/50 rounded transition-all duration-200"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
