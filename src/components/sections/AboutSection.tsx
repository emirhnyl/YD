"use client";

import { useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { BoltIcon, ShieldBoltIcon } from "@/components/icons";
import { stats } from "@/lib/data";

function CountUp({ value, suffix = "" }: { value: string; suffix?: string }) {
  const numStr = value.replace(/\D/g, "");
  const num = parseInt(numStr, 10);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView || !ref.current || isNaN(num)) return;
    const duration = 1800;
    const step = (timestamp: number) => {
      if (!ref.current) return;
      const progress = Math.min(timestamp / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(eased * num);
      ref.current.textContent = value.startsWith("2015")
        ? String(2015)
        : `${current}${suffix}`;
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, num, value, suffix]);

  return (
    <span ref={ref} className="font-display text-4xl font-black text-primary">
      {value.startsWith("2015") ? "2015" : `0${suffix}`}
    </span>
  );
}

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section id="about" ref={sectionRef} className="relative py-32 bg-bg overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-grid opacity-30 pointer-events-none" />
      <div
        className="absolute right-0 top-0 w-1/2 h-full pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at 100% 50%, rgba(0,212,255,0.04) 0%, transparent 60%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: text */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="section-label mb-4"
            >
              {"// Hakkımızda"}
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-display text-4xl sm:text-5xl font-black text-white leading-tight mb-6"
            >
              Savunmanın{" "}
              <span
                style={{
                  background: "linear-gradient(90deg, #00D4FF, #FFD700)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Yıldırım Gücü
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-text-secondary text-base leading-relaxed mb-4"
            >
              2015 yılında Ankara&apos;da kurulan Yıldırım Defence, hava savunma, insansız hava araçları,
              elektronik harp ve C4ISR sistemleri alanında Türkiye&apos;nin öncü savunma teknolojisi şirketidir.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="text-text-secondary text-base leading-relaxed mb-8"
            >
              40&apos;tan fazla ülkede operasyonel sistemlerimiz, savunma güçlerine gerçek zamanlı,
              güvenilir ve yıldırım hızında çözümler sunmaktadır. Her ürünümüz en zorlu savaş alanı
              koşullarında test edilmiş, NATO standartlarıyla uyumlu ve gelecek tehditlere karşı
              hazır şekilde tasarlanmıştır.
            </motion.p>

            {/* Feature list */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="space-y-3"
            >
              {[
                "NATO uyumlu sistem entegrasyonu",
                "Yerli ve özgün teknoloji geliştirme",
                "7/24 teknik destek ve bakım",
                "Kuantum kriptografi tabanlı güvenlik",
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-5 h-5 shrink-0 flex items-center justify-center">
                    <BoltIcon size={14} color="#00D4FF" />
                  </div>
                  <span className="text-sm text-text-secondary">{item}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: stats grid */}
          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                className="neon-border bg-bg-surface rounded-lg p-6 flex flex-col gap-2"
              >
                <CountUp value={stat.value} suffix={stat.suffix} />
                <span className="text-xs text-muted tracking-wide uppercase">{stat.label}</span>
              </motion.div>
            ))}

            {/* Mission card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="col-span-2 neon-border bg-bg-surface rounded-lg p-6 flex gap-4"
            >
              <ShieldBoltIcon size={36} color="#00D4FF" className="shrink-0 mt-1" />
              <div>
                <h4 className="font-display text-sm font-bold text-white tracking-wider mb-1">
                  MİSYONUMUZ
                </h4>
                <p className="text-xs text-text-secondary leading-relaxed">
                  Türkiye&apos;nin savunma kapasitesini yıldırım hızında büyütmek. Her sistemimiz bağımsız
                  karar verme, anlık tepki ve mutlak güvenlik üzerine inşa edilmiştir.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
