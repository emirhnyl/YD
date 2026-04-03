"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { BoltIcon, ArrowRightIcon } from "@/components/icons";
import { products } from "@/lib/data";

const CATEGORY_COLORS: Record<string, string> = {
  "İnsansız Hava Aracı": "#00D4FF",
  "Hava Savunma Sistemi": "#FFD700",
  "Gözetleme Sistemi": "#6B21A8",
  "İletişim Sistemi": "#00D4FF",
  "Elektronik Harp": "#FF6B35",
  "Sürü Dronu": "#00D4FF",
};

export default function ProductsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px" });
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section id="products" ref={sectionRef} className="relative py-32 bg-bg-surface overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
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
            {"// Ürün & Sistemler"}
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl sm:text-5xl font-black text-white mb-4"
          >
            Üstün{" "}
            <span
              style={{
                background: "linear-gradient(90deg, #00D4FF, #FFD700)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Savunma
            </span>{" "}
            Sistemleri
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-text-secondary max-w-xl mx-auto text-sm leading-relaxed"
          >
            Her sistem, en zorlu operasyonel koşullar için tasarlanmış. Yıldırım hızında tepki,
            kesintisiz güvenlik ve tam entegrasyon.
          </motion.p>
        </div>

        {/* Products grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {products.map((product, i) => {
            const color = CATEGORY_COLORS[product.category] || "#00D4FF";
            const isHovered = hovered === product.id;

            return (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 + i * 0.08 }}
              >
                <Link href={`/products/${product.slug}`} className="block h-full">
                  <div
                    className="product-card h-full bg-bg neon-border rounded-lg overflow-hidden cursor-pointer relative"
                    onMouseEnter={() => setHovered(product.id)}
                    onMouseLeave={() => setHovered(null)}
                    style={{
                      boxShadow: isHovered
                        ? `0 20px 60px ${color}20, 0 0 0 1px ${color}40`
                        : undefined,
                    }}
                  >
                    {/* Card top color bar */}
                    <div
                      className="h-0.5 w-full"
                      style={{ background: `linear-gradient(90deg, transparent, ${color}, transparent)` }}
                    />

                    {/* Placeholder image area */}
                    <div
                      className="relative h-48 flex items-center justify-center overflow-hidden"
                      style={{
                        background: `radial-gradient(ellipse at center, ${color}12 0%, rgba(5,5,8,0.8) 100%)`,
                      }}
                    >
                      {/* Blueprint grid */}
                      <div
                        className="absolute inset-0 opacity-20"
                        style={{
                          backgroundImage: `linear-gradient(${color}20 1px, transparent 1px), linear-gradient(90deg, ${color}20 1px, transparent 1px)`,
                          backgroundSize: "20px 20px",
                        }}
                      />

                      {/* Product icon placeholder */}
                      <div className="relative z-10 flex flex-col items-center gap-3">
                        <div
                          className="w-16 h-16 rounded-lg flex items-center justify-center"
                          style={{
                            border: `1px solid ${color}40`,
                            background: `${color}10`,
                            boxShadow: `0 0 30px ${color}20`,
                          }}
                        >
                          <BoltIcon size={32} color={color} />
                        </div>
                      </div>

                      {/* Badge */}
                      {product.badge && (
                        <div
                          className="absolute top-3 right-3 px-2.5 py-1 rounded text-[9px] font-mono-custom tracking-widest font-medium"
                          style={{
                            border: `1px solid ${color}50`,
                            background: `${color}15`,
                            color: color,
                          }}
                        >
                          {product.badge}
                        </div>
                      )}

                      {/* Scan line on hover */}
                      {isHovered && (
                        <motion.div
                          initial={{ top: "0%" }}
                          animate={{ top: "100%" }}
                          transition={{ duration: 1.2, ease: "linear", repeat: Infinity }}
                          className="absolute left-0 right-0 h-0.5 pointer-events-none"
                          style={{
                            background: `linear-gradient(90deg, transparent, ${color}80, transparent)`,
                          }}
                        />
                      )}
                    </div>

                    {/* Card content */}
                    <div className="p-5">
                      <p
                        className="font-mono-custom text-[9px] tracking-[0.3em] uppercase mb-2"
                        style={{ color: color }}
                      >
                        {product.category}
                      </p>
                      <h3 className="font-display text-lg font-bold text-white mb-2 tracking-wider">
                        {product.name}
                      </h3>
                      <p className="text-text-secondary text-xs leading-relaxed mb-4">
                        {product.shortDesc}
                      </p>

                      {/* Specs preview */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {product.specs.slice(0, 2).map((spec) => (
                          <div
                            key={spec.label}
                            className="text-[10px] px-2 py-1 rounded"
                            style={{
                              border: `1px solid ${color}25`,
                              background: `${color}08`,
                              color: `${color}CC`,
                            }}
                          >
                            {spec.label}: <span className="text-white">{spec.value}</span>
                          </div>
                        ))}
                      </div>

                      {/* CTA */}
                      <div
                        className="flex items-center gap-2 text-xs font-display tracking-wider transition-all duration-200 group"
                        style={{ color: color }}
                      >
                        Detaylı İncele
                        <ArrowRightIcon
                          size={14}
                          color={color}
                          className="transition-transform duration-300 group-hover:translate-x-1"
                        />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
