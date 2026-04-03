import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { products } from "@/lib/data";
import { BoltIcon, ArrowRightIcon, ShieldBoltIcon } from "@/components/icons";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

interface Props {
  params: { slug: string };
}

export async function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = products.find((p) => p.slug === params.slug);
  if (!product) return { title: "Ürün Bulunamadı" };
  return {
    title: product.name,
    description: product.shortDesc,
  };
}

export default function ProductPage({ params }: Props) {
  const product = products.find((p) => p.slug === params.slug);
  if (!product) notFound();

  const related = products.filter((p) => p.id !== product.id).slice(0, 3);

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-bg pt-24">
        {/* Hero */}
        <section className="relative py-20 bg-bg-surface border-b border-primary/10 overflow-hidden">
          <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
          <div
            className="absolute top-0 inset-x-0 h-1/2 pointer-events-none"
            style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(0,212,255,0.08) 0%, transparent 70%)" }}
          />

          <div className="max-w-7xl mx-auto px-6 relative z-10">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 mb-8 text-xs text-muted">
              <Link href="/" className="hover:text-primary transition-colors">Ana Sayfa</Link>
              <span>/</span>
              <Link href="/#products" className="hover:text-primary transition-colors">Ürünler</Link>
              <span>/</span>
              <span className="text-primary">{product.name}</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left: info */}
              <div>
                <p className="section-label mb-3">{product.category}</p>
                <h1 className="font-display text-4xl sm:text-5xl font-black text-white tracking-tight mb-4">
                  {product.name}
                </h1>
                {product.badge && (
                  <span className="inline-block mb-4 text-[10px] font-mono-custom tracking-widest px-3 py-1 rounded border border-primary/40 bg-primary/10 text-primary">
                    {product.badge}
                  </span>
                )}
                <p className="text-text-secondary leading-relaxed mb-8">{product.description}</p>

                <div className="flex flex-wrap gap-3">
                  <Link
                    href="#contact"
                    className="flex items-center gap-2 px-6 py-3 bg-primary text-bg font-display text-xs font-bold tracking-widest rounded hover:shadow-glow-primary transition-all duration-300"
                  >
                    <BoltIcon size={14} color="#050508" />
                    TEKLİF İSTE
                  </Link>
                  <Link
                    href="/#products"
                    className="flex items-center gap-2 px-6 py-3 border border-primary/30 text-primary font-display text-xs tracking-widest rounded hover:bg-primary/10 transition-all duration-300"
                  >
                    Tüm Ürünler
                  </Link>
                </div>
              </div>

              {/* Right: visual */}
              <div className="relative">
                <div
                  className="aspect-video rounded-lg flex items-center justify-center border border-primary/20 overflow-hidden"
                  style={{
                    background: "radial-gradient(ellipse at center, rgba(0,212,255,0.1) 0%, rgba(5,5,8,0.8) 100%)",
                  }}
                >
                  {/* Blueprint grid */}
                  <div
                    className="absolute inset-0 opacity-20"
                    style={{
                      backgroundImage: "linear-gradient(rgba(0,212,255,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.2) 1px, transparent 1px)",
                      backgroundSize: "20px 20px",
                    }}
                  />
                  <div className="relative z-10 flex flex-col items-center gap-4">
                    <BoltIcon size={64} color="#00D4FF" className="opacity-30" />
                    <span className="font-display text-3xl font-black text-primary/20 tracking-widest">
                      {product.name}
                    </span>
                  </div>
                  {/* Scan animation */}
                  <div
                    className="absolute inset-x-0 h-0.5 pointer-events-none"
                    style={{
                      background: "linear-gradient(90deg, transparent, rgba(0,212,255,0.6), transparent)",
                      animation: "scan-line 3s linear infinite",
                      top: 0,
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Specs + Features */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              {/* Specs */}
              <div>
                <h2 className="font-display text-xl font-bold text-white tracking-wider mb-6 flex items-center gap-3">
                  <ShieldBoltIcon size={20} color="#00D4FF" />
                  Teknik Özellikler
                </h2>
                <div className="space-y-3">
                  {product.specs.map((spec, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between py-3 border-b border-primary/10"
                    >
                      <span className="text-sm text-muted">{spec.label}</span>
                      <span className="font-mono-custom text-sm text-primary font-medium">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Features */}
              <div>
                <h2 className="font-display text-xl font-bold text-white tracking-wider mb-6 flex items-center gap-3">
                  <BoltIcon size={20} color="#FFD700" />
                  Temel Özellikler
                </h2>
                <div className="space-y-3">
                  {product.features.map((feat, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-3 p-3 neon-border bg-bg-surface rounded-lg"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                      <span className="text-sm text-text-secondary">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Related products */}
        <section className="py-20 bg-bg-surface border-t border-primary/10">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="font-display text-2xl font-black text-white tracking-wider mb-8">
              Diğer Sistemler
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {related.map((p) => (
                <Link
                  key={p.id}
                  href={`/products/${p.slug}`}
                  className="group neon-border bg-bg rounded-lg p-5 hover:-translate-y-1 transition-transform duration-300 block"
                >
                  <p className="section-label text-[9px] mb-2">{p.category}</p>
                  <h3 className="font-display text-base font-bold text-white tracking-wider mb-2 group-hover:text-primary transition-colors">
                    {p.name}
                  </h3>
                  <p className="text-muted text-xs leading-relaxed line-clamp-2 mb-3">{p.shortDesc}</p>
                  <div className="flex items-center gap-2 text-xs text-primary">
                    İncele
                    <ArrowRightIcon size={12} color="#00D4FF" className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
