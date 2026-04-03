"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { BoltIcon, ArrowRightIcon, ChevronDownIcon } from "@/components/icons";

export default function HeroSection() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (!gridRef.current) return;
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      const xPct = (clientX / innerWidth - 0.5) * 20;
      const yPct = (clientY / innerHeight - 0.5) * 20;
      gridRef.current.style.transform = `translate(${xPct}px, ${yPct}px)`;
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  const scrollDown = () => {
    const el = document.getElementById("about");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-bg"
    >
      {/* Parallax grid */}
      <div
        ref={gridRef}
        className="absolute inset-[-5%] bg-grid pointer-events-none transition-transform duration-75 ease-out"
        style={{ backgroundSize: "40px 40px" }}
      />

      {/* Radial glow top */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[60vh] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, rgba(0,212,255,0.1) 0%, transparent 65%)",
        }}
      />

      {/* Side glows */}
      <div
        className="absolute left-0 top-1/3 w-72 h-72 rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(107,33,168,0.12) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />
      <div
        className="absolute right-0 top-1/2 w-80 h-80 rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(0,212,255,0.08) 0%, transparent 70%)",
          filter: "blur(50px)",
        }}
      />

      {/* Corner brackets */}
      {[
        "top-8 left-8 border-l-2 border-t-2",
        "top-8 right-8 border-r-2 border-t-2",
        "bottom-8 left-8 border-l-2 border-b-2",
        "bottom-8 right-8 border-r-2 border-b-2",
      ].map((cls, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 + i * 0.1, duration: 0.5 }}
          className={`absolute w-10 h-10 border-primary/30 ${cls}`}
        />
      ))}

      {/* Scan line */}
      <div
        className="absolute left-0 right-0 h-px pointer-events-none animate-scan-line"
        style={{
          background: "linear-gradient(90deg, transparent, rgba(0,212,255,0.4), transparent)",
          top: 0,
        }}
      />

      {/* Main content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 border border-primary/30 bg-primary/5 rounded-full mb-8"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse-glow" />
          <span className="section-label text-[11px]">Savunma Teknolojilerinde Yeni Nesil</span>
        </motion.div>

        {/* Main heading with glitch */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mb-4"
        >
          <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl font-black text-white tracking-tight leading-none">
            <span className="glitch" data-text="YILDIRIM">
              YILDIRIM
            </span>
          </h1>
          <h2
            className="font-display text-5xl sm:text-7xl lg:text-8xl font-black tracking-tight leading-none"
            style={{
              background: "linear-gradient(90deg, #00D4FF, #FFD700)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            DEFENCE
          </h2>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.7 }}
          className="text-text-secondary text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed mb-10"
        >
          Hava, kara ve denizde üstünlük için tasarlanmış{" "}
          <span className="text-primary font-medium">yıldırım hızında</span> savunma teknolojileri.
          Geleceğin savaş alanı için bugün mühendislik.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            onClick={() => {
              const el = document.getElementById("products");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            className="group flex items-center gap-3 px-8 py-4 bg-primary text-bg font-display text-sm font-bold tracking-widest rounded hover:shadow-glow-primary transition-all duration-300 hover:-translate-y-0.5"
          >
            <BoltIcon size={16} color="#050508" />
            SİSTEMLERİ KEŞFET
            <ArrowRightIcon
              size={16}
              color="#050508"
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </button>

          <button
            onClick={() => {
              const el = document.getElementById("contact");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            className="flex items-center gap-3 px-8 py-4 border border-primary/30 text-white font-display text-sm font-bold tracking-widest rounded hover:border-primary hover:bg-primary/10 transition-all duration-300 hover:-translate-y-0.5"
          >
            İLETİŞİME GEÇ
          </button>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="mt-16 flex flex-wrap items-center justify-center gap-8 sm:gap-16"
        >
          {[
            { value: "200+", label: "Tamamlanan Proje" },
            { value: "42+", label: "Operasyon Ülkesi" },
            { value: "98%", label: "Başarı Oranı" },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="font-display text-2xl font-bold text-primary">{stat.value}</div>
              <div className="text-xs text-muted tracking-wider mt-0.5">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.6 }}
        onClick={scrollDown}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted hover:text-primary transition-colors duration-300"
        aria-label="Aşağı kaydır"
      >
        <span className="section-label text-[9px]">KEŞFET</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDownIcon size={20} />
        </motion.div>
      </motion.button>

      {/* Decorative bottom border */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(0,212,255,0.4), transparent)",
        }}
      />
    </section>
  );
}
