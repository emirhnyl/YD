"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { ArrowRightIcon, CalendarIcon } from "@/components/icons";
import { news } from "@/lib/data";

const CATEGORY_COLORS: Record<string, string> = {
  "Test & Geliştirme": "#00D4FF",
  "İş Birliği": "#FFD700",
  "AR-GE": "#6B21A8",
};

function formatDate(dateStr: string) {
  const d = new Date(dateStr);
  return d.toLocaleDateString("tr-TR", { year: "numeric", month: "long", day: "numeric" });
}

export default function NewsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px" });

  const [featured, ...rest] = news;
  const featuredColor = CATEGORY_COLORS[featured.category] || "#00D4FF";

  return (
    <section id="news" ref={sectionRef} className="relative py-32 bg-bg overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-25 pointer-events-none" />
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(0,212,255,0.3), transparent)" }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              className="section-label mb-4"
            >
              {"// Son Haberler"}
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 }}
              className="font-display text-4xl sm:text-5xl font-black text-white"
            >
              Yenilik &{" "}
              <span
                style={{
                  background: "linear-gradient(90deg, #00D4FF, #FFD700)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Gelişmeler
              </span>
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3 }}
          >
            <Link
              href="/news"
              className="flex items-center gap-2 text-sm text-primary border border-primary/30 px-4 py-2 rounded hover:bg-primary/10 transition-colors duration-200 font-display tracking-wider"
            >
              Tüm Haberler
              <ArrowRightIcon size={14} color="#00D4FF" />
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Featured news */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="lg:col-span-2"
          >
            <Link href={`/news/${featured.slug}`} className="block h-full">
              <div
                className="h-full neon-border bg-bg-surface rounded-lg overflow-hidden group hover:-translate-y-1 transition-transform duration-300"
                style={{
                  boxShadow: `0 0 0 0px ${featuredColor}30`,
                }}
              >
                {/* Image placeholder */}
                <div
                  className="relative h-56 flex items-center justify-center"
                  style={{
                    background: `radial-gradient(ellipse at center, ${featuredColor}12 0%, rgba(13,13,26,0.9) 100%)`,
                  }}
                >
                  <div
                    className="absolute inset-0 opacity-10"
                    style={{
                      backgroundImage: `linear-gradient(${featuredColor}20 1px, transparent 1px), linear-gradient(90deg, ${featuredColor}20 1px, transparent 1px)`,
                      backgroundSize: "25px 25px",
                    }}
                  />
                  <span
                    className="relative z-10 font-display text-5xl font-black opacity-10"
                    style={{ color: featuredColor }}
                  >
                    YD
                  </span>
                  <span
                    className="absolute top-4 left-4 text-[10px] font-mono-custom tracking-widest px-2.5 py-1.5 rounded"
                    style={{
                      border: `1px solid ${featuredColor}40`,
                      background: `${featuredColor}15`,
                      color: featuredColor,
                    }}
                  >
                    {featured.category}
                  </span>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3 text-muted">
                    <CalendarIcon size={12} color="#475569" />
                    <span className="text-xs font-mono-custom">{formatDate(featured.date)}</span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-white mb-3 leading-tight group-hover:text-primary transition-colors duration-200">
                    {featured.title}
                  </h3>
                  <p className="text-text-secondary text-sm leading-relaxed mb-4">
                    {featured.excerpt}
                  </p>
                  <div className="flex items-center gap-2 text-primary text-xs font-display tracking-wider">
                    Devamını Oku
                    <ArrowRightIcon size={12} color="#00D4FF" className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>

          {/* Secondary news */}
          <div className="flex flex-col gap-4">
            {rest.map((item, i) => {
              const color = CATEGORY_COLORS[item.category] || "#00D4FF";
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: 30 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.1 }}
                >
                  <Link href={`/news/${item.slug}`} className="block">
                    <div className="neon-border bg-bg-surface rounded-lg p-4 group hover:-translate-y-0.5 transition-transform duration-300">
                      <div className="flex items-center gap-2 mb-2">
                        <span
                          className="text-[9px] font-mono-custom tracking-widest px-2 py-0.5 rounded"
                          style={{
                            border: `1px solid ${color}40`,
                            background: `${color}10`,
                            color: color,
                          }}
                        >
                          {item.category}
                        </span>
                        <span className="text-[10px] text-muted font-mono-custom">{formatDate(item.date)}</span>
                      </div>
                      <h4 className="font-display text-sm font-bold text-white leading-snug group-hover:text-primary transition-colors duration-200 mb-1">
                        {item.title}
                      </h4>
                      <p className="text-muted text-xs leading-relaxed line-clamp-2">
                        {item.excerpt}
                      </p>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
