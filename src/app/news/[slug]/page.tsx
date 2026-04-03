import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { news } from "@/lib/data";
import { BoltIcon, CalendarIcon, ArrowRightIcon } from "@/components/icons";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

interface Props {
  params: { slug: string };
}

export async function generateStaticParams() {
  return news.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const item = news.find((n) => n.slug === params.slug);
  if (!item) return { title: "Haber Bulunamadı" };
  return { title: item.title, description: item.excerpt };
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("tr-TR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function NewsPage({ params }: Props) {
  const item = news.find((n) => n.slug === params.slug);
  if (!item) notFound();

  const related = news.filter((n) => n.id !== item.id).slice(0, 3);
  const color =
    item.category === "İş Birliği" ? "#FFD700" : item.category === "AR-GE" ? "#6B21A8" : "#00D4FF";

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-bg pt-24">
        {/* Hero */}
        <section className="relative py-20 bg-bg-surface border-b border-primary/10 overflow-hidden">
          <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
          <div className="max-w-4xl mx-auto px-6 relative z-10">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 mb-8 text-xs text-muted">
              <Link href="/" className="hover:text-primary transition-colors">Ana Sayfa</Link>
              <span>/</span>
              <Link href="/#news" className="hover:text-primary transition-colors">Haberler</Link>
              <span>/</span>
              <span className="text-primary truncate max-w-xs">{item.title}</span>
            </div>

            {/* Category & date */}
            <div className="flex items-center gap-4 mb-4">
              <span
                className="text-[10px] font-mono-custom tracking-widest px-3 py-1 rounded"
                style={{
                  border: `1px solid ${color}40`,
                  background: `${color}10`,
                  color,
                }}
              >
                {item.category}
              </span>
              <div className="flex items-center gap-1.5 text-muted text-xs">
                <CalendarIcon size={12} color="#475569" />
                {formatDate(item.date)}
              </div>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight">
              {item.title}
            </h1>
          </div>
        </section>

        {/* Article body */}
        <section className="py-20">
          <div className="max-w-4xl mx-auto px-6">
            {/* Featured image placeholder */}
            <div
              className="w-full aspect-video rounded-lg mb-10 flex items-center justify-center border border-primary/15 overflow-hidden"
              style={{
                background: `radial-gradient(ellipse at center, ${color}10 0%, rgba(5,5,8,0.9) 100%)`,
              }}
            >
              <div
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage: `linear-gradient(${color}20 1px, transparent 1px), linear-gradient(90deg, ${color}20 1px, transparent 1px)`,
                  backgroundSize: "20px 20px",
                }}
              />
              <BoltIcon size={64} color={color} className="opacity-20" />
            </div>

            {/* Excerpt lead */}
            <p className="text-lg text-text-secondary leading-relaxed mb-8 font-medium border-l-2 border-primary pl-4">
              {item.excerpt}
            </p>

            {/* Placeholder body content */}
            <div className="prose prose-invert prose-sm max-w-none space-y-4 text-text-secondary leading-relaxed">
              <p>
                Yıldırım Defence, savunma teknolojileri alanındaki çalışmalarını kesintisiz sürdürmeye devam
                etmektedir. Bu gelişme, şirketin teknolojik üstünlük sağlama vizyonunun önemli bir parçasını
                oluşturmaktadır.
              </p>
              <p>
                Gerçekleştirilen çalışmalar kapsamında, mevcut sistemlerin performansı optimize edilmiş ve
                yeni operasyonel yetenekler sisteme entegre edilmiştir. Mühendislik ekipleri, bu süreçte
                uluslararası standartları aşan çözümler geliştirmiştir.
              </p>
              <p>
                Yıldırım Defence, bu alandaki liderliğini pekiştirmeye ve müşterilerine en yüksek operasyonel
                değeri sunmaya kararlıdır. Gelecek dönemde de bu alanda önemli adımlar atılması planlanmaktadır.
              </p>
            </div>
          </div>
        </section>

        {/* Related news */}
        <section className="py-20 bg-bg-surface border-t border-primary/10">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="font-display text-2xl font-black text-white tracking-wider mb-8">
              Diğer Haberler
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {related.map((n) => {
                const c =
                  n.category === "İş Birliği"
                    ? "#FFD700"
                    : n.category === "AR-GE"
                    ? "#6B21A8"
                    : "#00D4FF";
                return (
                  <Link
                    key={n.id}
                    href={`/news/${n.slug}`}
                    className="group neon-border bg-bg rounded-lg p-5 hover:-translate-y-1 transition-transform duration-300 block"
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <span
                        className="text-[9px] font-mono-custom tracking-wider px-2 py-0.5 rounded"
                        style={{ border: `1px solid ${c}40`, background: `${c}10`, color: c }}
                      >
                        {n.category}
                      </span>
                    </div>
                    <h3 className="font-display text-sm font-bold text-white leading-snug mb-2 group-hover:text-primary transition-colors line-clamp-2">
                      {n.title}
                    </h3>
                    <div className="flex items-center gap-2 text-xs text-primary">
                      Oku
                      <ArrowRightIcon
                        size={12}
                        color="#00D4FF"
                        className="group-hover:translate-x-1 transition-transform"
                      />
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
