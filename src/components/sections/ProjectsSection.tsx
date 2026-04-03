"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { TargetIcon } from "@/components/icons";

const projects = [
  {
    id: "1",
    code: "YD-OP-2024-A",
    name: "KUZEY KALKANı",
    category: "Hava Savunma",
    country: "Orta Asya",
    year: "2024",
    status: "Tamamlandı",
    description:
      "6 THUNDER SHIELD sistemi ile 180.000 km² alan hava savunması. %100 tespit başarısı.",
    highlight: "180.000 km² Alan",
    color: "#00D4FF",
  },
  {
    id: "2",
    code: "YD-OP-2024-B",
    name: "DENIZ YILDIRIMI",
    category: "Deniz Gözetleme",
    country: "Karadeniz Havzası",
    year: "2024",
    status: "Aktif",
    description:
      "12 STORM EYE platformu ile sürekli 24/7 deniz sınırı gözetleme ve erken uyarı.",
    highlight: "7/24 Sürekli İzleme",
    color: "#FFD700",
  },
  {
    id: "3",
    code: "YD-OP-2023-C",
    name: "ŞIMŞEK SÜRÜSÜ",
    category: "Sürü Operasyonu",
    country: "Güney Cephesi",
    year: "2023",
    status: "Tamamlandı",
    description:
      "150 FLASH UAV ile koordineli sürü operasyonu. Tespit-etkisizleştirme süresi 8 saniye.",
    highlight: "150 Eş Zamanlı Drone",
    color: "#6B21A8",
  },
  {
    id: "4",
    code: "YD-OP-2023-D",
    name: "SİBER KALKAN",
    category: "Elektronik Harp",
    country: "NATO Tatbikatı",
    year: "2023",
    status: "Tamamlandı",
    description:
      "VOLT STRIKE sistemi ile 48 saatlik NATO tatbikatında tam spektrum EW başarısı.",
    highlight: "NATO Sertifikalı",
    color: "#FF6B35",
  },
  {
    id: "5",
    code: "YD-OP-2025-A",
    name: "GECE ŞAHINI",
    category: "Keşif Operasyonu",
    country: "Sınır Hattı",
    year: "2025",
    status: "Aktif",
    description:
      "YD BOLT-1 filo ile gece operasyonları. Termal + optik + radar üçlü sensör füzyonu.",
    highlight: "Çok Sensör Füzyonu",
    color: "#00D4FF",
  },
  {
    id: "6",
    code: "YD-OP-2025-B",
    name: "KUANTUM AĞI",
    category: "Güvenli İletişim",
    country: "Yurt İçi",
    year: "2025",
    status: "Geliştirme",
    description:
      "LIGHTNING COMM altyapısıyla 12 üs arasında kuantum şifreli taktik ağ kurulumu.",
    highlight: "Kuantum QKD",
    color: "#00D4FF",
  },
];

const FILTERS = ["Tümü", "Hava Savunma", "Deniz Gözetleme", "Sürü Operasyonu", "Elektronik Harp", "Keşif Operasyonu", "Güvenli İletişim"];

export default function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px" });
  const [filter, setFilter] = useState("Tümü");

  const filtered = filter === "Tümü" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" ref={sectionRef} className="relative py-32 bg-bg-surface overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(0,212,255,0.3), transparent)" }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="section-label mb-4"
          >
            {"// Tamamlanan & Aktif Projeler"}
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="font-display text-4xl sm:text-5xl font-black text-white mb-4"
          >
            Savaş Alanında{" "}
            <span
              style={{
                background: "linear-gradient(90deg, #FFD700, #00D4FF)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Kanıtlanmış
            </span>
          </motion.h2>
        </div>

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap justify-center gap-2 mb-10"
        >
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 text-xs font-mono-custom tracking-wider rounded border transition-all duration-200 ${
                filter === f
                  ? "bg-primary/15 border-primary text-primary"
                  : "border-primary/20 text-muted hover:border-primary/40 hover:text-text-secondary"
              }`}
            >
              {f}
            </button>
          ))}
        </motion.div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((project, i) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="group bg-bg neon-border rounded-lg overflow-hidden hover:-translate-y-2 transition-transform duration-300"
            >
              {/* Top bar */}
              <div
                className="h-0.5"
                style={{ background: `linear-gradient(90deg, transparent, ${project.color}, transparent)` }}
              />

              <div className="p-5">
                {/* Header row */}
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p
                      className="font-mono-custom text-[9px] tracking-widest"
                      style={{ color: project.color }}
                    >
                      {project.code}
                    </p>
                    <h3 className="font-display text-base font-black text-white tracking-wider mt-0.5">
                      {project.name}
                    </h3>
                  </div>
                  <span
                    className="text-[9px] px-2 py-1 rounded font-mono-custom tracking-wider shrink-0"
                    style={{
                      border: `1px solid ${project.color}40`,
                      background: `${project.color}10`,
                      color: project.color,
                    }}
                  >
                    {project.status}
                  </span>
                </div>

                {/* Meta */}
                <div className="flex gap-3 mb-3">
                  <span className="text-[10px] text-muted">{project.category}</span>
                  <span className="text-muted">·</span>
                  <span className="text-[10px] text-muted">{project.country}</span>
                  <span className="text-muted">·</span>
                  <span className="text-[10px] text-muted">{project.year}</span>
                </div>

                <p className="text-text-secondary text-xs leading-relaxed mb-4">
                  {project.description}
                </p>

                {/* Highlight badge */}
                <div className="flex items-center gap-2">
                  <TargetIcon size={12} color={project.color} />
                  <span
                    className="text-[10px] font-mono-custom tracking-wider"
                    style={{ color: project.color }}
                  >
                    {project.highlight}
                  </span>
                </div>

                {/* Progress line */}
                <div className="mt-4 h-px w-0 group-hover:w-full transition-all duration-500"
                  style={{ background: `linear-gradient(90deg, ${project.color}, transparent)` }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
