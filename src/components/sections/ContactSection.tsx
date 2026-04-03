"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { BoltIcon, MapPinIcon, PhoneIcon, MailIcon, ArrowRightIcon } from "@/components/icons";

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px" });
  const [formState, setFormState] = useState({ name: "", org: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1400));
    setLoading(false);
    setSubmitted(true);
  };

  const inputCls =
    "w-full bg-bg border border-primary/20 rounded px-4 py-3 text-sm text-white placeholder:text-muted focus:outline-none focus:border-primary/60 focus:bg-bg-elevated transition-all duration-200 font-body";

  return (
    <section id="contact" ref={sectionRef} className="relative py-32 bg-bg-surface overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />

      {/* Lightning decorations */}
      <div
        className="absolute left-0 top-1/2 -translate-y-1/2 w-64 h-64 pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(107,33,168,0.08) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />
      <div
        className="absolute right-0 top-1/4 w-80 h-80 pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(0,212,255,0.06) 0%, transparent 70%)",
          filter: "blur(50px)",
        }}
      />

      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(0,212,255,0.3), transparent)" }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left: Info */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              className="section-label mb-4"
            >
              {"// İletişim"}
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 }}
              className="font-display text-4xl sm:text-5xl font-black text-white mb-4 leading-tight"
            >
              Birlikte{" "}
              <span
                style={{
                  background: "linear-gradient(90deg, #00D4FF, #FFD700)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Güçlenelim
              </span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 }}
              className="text-text-secondary text-sm leading-relaxed mb-10"
            >
              Savunma ihtiyaçlarınız için uzman ekibimizle iletişime geçin. Güvenli iletişim kanallarımız
              üzerinden operasyonel gereksinimlerinizi değerlendiriyor, size özel çözümler sunuyoruz.
            </motion.p>

            {/* Contact cards */}
            <div className="space-y-4">
              {[
                {
                  icon: <MapPinIcon size={20} color="#00D4FF" />,
                  title: "Genel Merkez",
                  value: "Ankara Teknoloji Geliştirme Bölgesi\nBilkent, 06800 Ankara, Türkiye",
                },
                {
                  icon: <PhoneIcon size={20} color="#00D4FF" />,
                  title: "Güvenli Hat",
                  value: "+90 312 000 00 00",
                },
                {
                  icon: <MailIcon size={20} color="#00D4FF" />,
                  title: "Şifreli E-posta",
                  value: "ops@yildirimdefence.com",
                },
              ].map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="flex gap-4 neon-border bg-bg rounded-lg p-4"
                >
                  <div className="w-10 h-10 shrink-0 flex items-center justify-center border border-primary/25 rounded-lg bg-primary/5">
                    {item.icon}
                  </div>
                  <div>
                    <p className="section-label text-[9px] mb-1">{item.title}</p>
                    <p className="text-sm text-white whitespace-pre-line">{item.value}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Security notice */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.7 }}
              className="mt-6 flex items-start gap-3 p-4 border border-secondary/20 bg-secondary/5 rounded-lg"
            >
              <BoltIcon size={16} color="#FFD700" className="shrink-0 mt-0.5" />
              <p className="text-xs text-text-secondary leading-relaxed">
                Tüm iletişimlerimiz <span className="text-secondary">AES-256 şifreleme</span> ile
                korunmaktadır. Gizli bilgileri standart formlar yerine şifreli kanallar üzerinden
                iletmenizi öneririz.
              </p>
            </motion.div>
          </div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.25 }}
          >
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center gap-4 neon-border bg-bg rounded-lg p-10 text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <BoltIcon size={56} color="#00D4FF" />
                </motion.div>
                <h3 className="font-display text-xl font-bold text-white">Mesajınız Alındı</h3>
                <p className="text-text-secondary text-sm">
                  Ekibimiz en kısa sürede güvenli kanallar aracılığıyla sizinle iletişime geçecektir.
                </p>
                <p className="section-label text-[9px] text-primary">{"// ŞİFRELİ KANAL AKTİF"}</p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="neon-border bg-bg rounded-lg p-6 sm:p-8 space-y-4"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="section-label block mb-2 text-[9px]">Ad Soyad *</label>
                    <input
                      type="text"
                      required
                      placeholder="Ad Soyad"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className="section-label block mb-2 text-[9px]">Kurum / Birim</label>
                    <input
                      type="text"
                      placeholder="Kurum adı"
                      value={formState.org}
                      onChange={(e) => setFormState({ ...formState, org: e.target.value })}
                      className={inputCls}
                    />
                  </div>
                </div>

                <div>
                  <label className="section-label block mb-2 text-[9px]">E-posta *</label>
                  <input
                    type="email"
                    required
                    placeholder="ornek@kurum.gov.tr"
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    className={inputCls}
                  />
                </div>

                <div>
                  <label className="section-label block mb-2 text-[9px]">Konu *</label>
                  <select
                    required
                    value={formState.subject}
                    onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                    className={`${inputCls} cursor-pointer`}
                  >
                    <option value="" disabled>Konu seçin</option>
                    <option>Ürün Bilgisi Talebi</option>
                    <option>Teknik Destek</option>
                    <option>İş Birliği Teklifi</option>
                    <option>Tedarik & Satın Alma</option>
                    <option>AR-GE İş Birliği</option>
                    <option>Diğer</option>
                  </select>
                </div>

                <div>
                  <label className="section-label block mb-2 text-[9px]">Mesaj *</label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Operasyonel gereksinimlerinizi veya sorunuzu buraya yazın..."
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    className={`${inputCls} resize-none`}
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-3 py-4 bg-primary text-bg font-display text-sm font-bold tracking-widest rounded hover:shadow-glow-primary transition-all duration-300 disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <div className="w-4 h-4 border border-bg/40 border-t-bg rounded-full animate-spin" />
                      GÜVENLİ KANAL BAĞLANIYOR...
                    </>
                  ) : (
                    <>
                      <BoltIcon size={16} color="#050508" />
                      MESAJ GÖNDER
                      <ArrowRightIcon size={16} color="#050508" />
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
