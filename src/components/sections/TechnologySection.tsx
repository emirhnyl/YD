"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { iconMap } from "@/components/icons";
import { technologies } from "@/lib/data";

export default function TechnologySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section id="technology" ref={sectionRef} className="relative py-32 bg-bg overflow-hidden">
      {/* Circuit board background pattern */}
      <div className="absolute inset-0 pointer-events-none opacity-10">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="circuit" x="0" y="0" width="120" height="120" patternUnits="userSpaceOnUse">
              <path
                d="M20 20 L60 20 L60 60 M60 60 L100 60 M80 20 L80 40 L100 40 M20 80 L40 80 L40 100 M60 80 L60 100 M100 80 L80 80 L80 60"
                fill="none"
                stroke="rgba(0,212,255,0.5)"
                strokeWidth="0.8"
              />
              <circle cx="20" cy="20" r="3" fill="rgba(0,212,255,0.4)" />
              <circle cx="60" cy="60" r="3" fill="rgba(0,212,255,0.4)" />
              <circle cx="80" cy="40" r="3" fill="rgba(0,212,255,0.4)" />
              <circle cx="100" cy="60" r="3" fill="rgba(0,212,255,0.4)" />
              <circle cx="40" cy="80" r="3" fill="rgba(0,212,255,0.4)" />
              <circle cx="60" cy="100" r="3" fill="rgba(0,212,255,0.4)" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#circuit)" />
        </svg>
      </div>

      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(0,212,255,0.3), transparent)" }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="section-label mb-4"
          >
            {"// Temel Teknolojiler"}
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl sm:text-5xl font-black text-white mb-4"
          >
            Teknolojiyle{" "}
            <span
              style={{
                background: "linear-gradient(90deg, #00D4FF, #6B21A8)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Üstünlük
            </span>
          </motion.h2>
        </div>

        {/* Tech grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {technologies.map((tech, i) => {
            const Icon = iconMap[tech.icon] || iconMap.bolt;

            return (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 + i * 0.09 }}
                className="group neon-border bg-bg-surface rounded-lg p-6 hover:bg-bg-elevated transition-colors duration-300 cursor-default"
              >
                {/* Icon */}
                <div className="w-12 h-12 mb-4 flex items-center justify-center rounded-lg border border-primary/20 bg-primary/5 group-hover:border-primary/50 group-hover:bg-primary/10 transition-all duration-300">
                  <Icon size={22} color="#00D4FF" />
                </div>

                <h3 className="font-display text-base font-bold text-white tracking-wider mb-2">
                  {tech.name}
                </h3>
                <p className="text-text-secondary text-sm leading-relaxed">
                  {tech.description}
                </p>

                {/* Bottom accent */}
                <div className="mt-4 h-px w-0 group-hover:w-full bg-gradient-to-r from-primary to-transparent transition-all duration-500" />
              </motion.div>
            );
          })}
        </div>

        {/* Center decorative element */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 flex items-center justify-center"
        >
          <div className="relative w-48 h-48">
            {/* Rotating outer ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 rounded-full border border-primary/20 border-dashed"
            />
            {/* Static inner ring */}
            <div className="absolute inset-4 rounded-full border border-primary/30" />
            {/* Core */}
            <div className="absolute inset-8 rounded-full bg-primary/10 border border-primary/50 flex items-center justify-center">
              <div className="text-center">
                <p className="font-display text-xs font-bold text-primary tracking-widest">C4ISR</p>
                <p className="font-mono-custom text-[8px] text-muted mt-0.5">ENTEGRASYON</p>
              </div>
            </div>
            {/* Orbit dots */}
            {[0, 60, 120, 180, 240, 300].map((angle) => (
              <div
                key={angle}
                className="absolute w-2 h-2 rounded-full bg-primary"
                style={{
                  top: `${50 - 45 * Math.cos((angle * Math.PI) / 180)}%`,
                  left: `${50 + 45 * Math.sin((angle * Math.PI) / 180)}%`,
                  transform: "translate(-50%, -50%)",
                  opacity: 0.6,
                }}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
