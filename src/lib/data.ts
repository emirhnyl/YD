import type { Product, NewsItem, Stat } from "@/types";

export const stats: Stat[] = [
  { value: "2015", label: "Kuruluş Yılı" },
  { value: "200", label: "Tamamlanan Proje", suffix: "+" },
  { value: "42", label: "Ülkede Operasyon", suffix: "+" },
  { value: "98", label: "Başarı Oranı", suffix: "%" },
];

export const products: Product[] = [
  {
    id: "1",
    slug: "yd-bolt-1",
    name: "YD BOLT-1",
    category: "İnsansız Hava Aracı",
    shortDesc: "Yüksek ivmeli taktik keşif ve hedefleme dronu. Ses ötesi hareket kabiliyeti.",
    description:
      "YD BOLT-1, Yıldırım Defence'in amiral gemisi taktik keşif dronu. Ses ötesi hızda manevra kabiliyeti, AI destekli hedef tanıma ve gerçek zamanlı veri iletimi sunar.",
    specs: [
      { label: "Menzil", value: "250 km" },
      { label: "Hız", value: "Mach 1.2" },
      { label: "Yük Kapasitesi", value: "12 kg" },
      { label: "Uçuş Süresi", value: "4 saat" },
      { label: "Görüntü Çözünürlüğü", value: "4K/60fps" },
    ],
    features: [
      "AI destekli otonom navigasyon",
      "Elektronik harp modülü",
      "Şifreli veri iletimi",
      "Stealth kaplaması",
      "Çoklu sensör füzyonu",
    ],
    image: "/images/products/bolt1.jpg",
    badge: "Yeni Nesil",
  },
  {
    id: "2",
    slug: "yd-thunder-shield",
    name: "YD THUNDER SHIELD",
    category: "Hava Savunma Sistemi",
    shortDesc: "360° radar kapsamlı, çok katmanlı hava savunma ve erken uyarı sistemi.",
    description:
      "THUNDER SHIELD, düşman hava araçlarına ve balistik tehditlere karşı gelişmiş çok katmanlı savunma sağlar. 360° phased array radar ve AI tehdit sınıflandırması ile donatılmıştır.",
    specs: [
      { label: "Tespit Menzili", value: "400 km" },
      { label: "Eşzamanlı Hedef", value: "128" },
      { label: "Yanıt Süresi", value: "< 0.8 sn" },
      { label: "Irtifa Kapsamı", value: "35 km" },
      { label: "Güç Tüketimi", value: "250 kW" },
    ],
    features: [
      "Phased array radar teknolojisi",
      "Hipersonik hedef takibi",
      "NATO uyumlu veri bağlantısı",
      "Mobil platform desteği",
      "AI tehdit önceliklendirme",
    ],
    image: "/images/products/thunder-shield.jpg",
    badge: "Çok Katmanlı",
  },
  {
    id: "3",
    slug: "yd-storm-eye",
    name: "YD STORM EYE",
    category: "Gözetleme Sistemi",
    shortDesc: "Yapay zeka destekli, 24/7 sürekli gözetleme ve sınır güvenliği platformu.",
    description:
      "STORM EYE, sabit ve mobil gözetleme platformlarını birleştiren entegre bir C4ISR sistemidir. Termal görüntüleme, radar ve elektro-optik sensörleri tek komuta merkezi altında toplar.",
    specs: [
      { label: "Görüş Mesafesi", value: "80 km" },
      { label: "Thermal Hassasiyet", value: "< 20 mK" },
      { label: "Operasyon Süresi", value: "72+ saat" },
      { label: "Veri Aktarımı", value: "Şifreli AES-256" },
      { label: "Ortam Koşulları", value: "-40°C / +70°C" },
    ],
    features: [
      "Yapay zeka nesne tanıma",
      "Gerçek zamanlı izleme",
      "Otonom tehdit uyarısı",
      "Çok sensörlü veri füzyonu",
      "Bulut tabanlı komuta entegrasyonu",
    ],
    image: "/images/products/storm-eye.jpg",
  },
  {
    id: "4",
    slug: "yd-lightning-comm",
    name: "YD LIGHTNING COMM",
    category: "İletişim Sistemi",
    shortDesc: "Kuantum şifreli, jamming-dayanıklı taktik iletişim ve komuta sistemi.",
    description:
      "LIGHTNING COMM, savaş alanı koşullarında kesintisiz ve güvenli iletişim sağlayan gelişmiş bir taktik haberleşme platformudur. Kuantum anahtar dağıtımı (QKD) ile NATO standartlarını aşan güvenlik sunar.",
    specs: [
      { label: "Frekans Aralığı", value: "30 MHz – 2 GHz" },
      { label: "Şifreleme", value: "Kuantum + AES-512" },
      { label: "Hop Hızı", value: "5000 hop/sn" },
      { label: "Menzil", value: "500 km (LOS)" },
      { label: "Kapasite", value: "1024 kanal" },
    ],
    features: [
      "Kuantum anahtar dağıtımı",
      "Anti-jamming FHSS",
      "Şifreli voice & data",
      "Mesh ağ topolojisi",
      "EMP dayanıklı tasarım",
    ],
    image: "/images/products/lightning-comm.jpg",
  },
  {
    id: "5",
    slug: "yd-volt-strike",
    name: "YD VOLT STRIKE",
    category: "Elektronik Harp",
    shortDesc: "Geniş bantlı sinyal jamming ve siber elektromagnetik saldırı sistemi.",
    description:
      "VOLT STRIKE, düşman elektronik sistemlerini etkisiz kılan güçlü bir elektronik harp platformudur. Geniş spektrum jamming, spoof ve DRFM teknolojileriyle tam spektrum hakim olma sağlar.",
    specs: [
      { label: "Frekans Kapsamı", value: "0.1 – 40 GHz" },
      { label: "ERP Gücü", value: "10 kW" },
      { label: "Tepki Süresi", value: "< 1 ms" },
      { label: "Platform", value: "Kara / Hava / Deniz" },
      { label: "Çalışma Ömrü", value: "MTBF > 5000 saat" },
    ],
    features: [
      "Geniş spektrum jamming",
      "DRFM kandırma teknolojisi",
      "Otonom tehdit cevabı",
      "Çoklu platform entegrasyonu",
      "Gerçek zamanlı spektrum analizi",
    ],
    image: "/images/products/volt-strike.jpg",
    badge: "EW Sistemi",
  },
  {
    id: "6",
    slug: "yd-flash-uav",
    name: "YD FLASH UAV",
    category: "Sürü Dronu",
    shortDesc: "Koordineli 200+ drone sürüsü ile alan hakimiyeti sağlayan otonom platform.",
    description:
      "FLASH UAV, 200'den fazla otonom dronun koordineli hareket ettiği dağıtık bir sürü sistemidir. Merkezi komuta gerektirmeden görev icra edebilir, gerçek zamanlı durum paylaşımı yapar.",
    specs: [
      { label: "Sürü Kapasitesi", value: "200+ birim" },
      { label: "Koordinasyon Gecikmesi", value: "< 5 ms" },
      { label: "Birim Uçuş Süresi", value: "90 dakika" },
      { label: "Hız", value: "180 km/h" },
      { label: "Payload", value: "Modüler" },
    ],
    features: [
      "Merkezi komuta bağımsız AI",
      "Gerçek zamanlı sürü iletişimi",
      "Dinamik görev yeniden planlama",
      "Düşman savunma dağıtma",
      "Miniaturized EW modülü",
    ],
    image: "/images/products/flash-uav.jpg",
    badge: "Sürü Teknolojisi",
  },
];

export const news: NewsItem[] = [
  {
    id: "1",
    slug: "yd-bolt-1-test-basarisi",
    title: "YD BOLT-1, Ses Ötesi Uçuş Testini Başarıyla Tamamladı",
    excerpt:
      "Yıldırım Defence'in amiral gemisi keşif dronu YD BOLT-1, kontrollü test ortamında Mach 1.2 hızına ulaşarak ses ötesi kategoriye girdi.",
    content: "...",
    date: "2026-03-28",
    category: "Test & Geliştirme",
    image: "/images/news/bolt1-test.jpg",
  },
  {
    id: "2",
    slug: "nato-ibirligi-protokolu",
    title: "NATO Uyum Protokolü İmzalandı",
    excerpt:
      "Yıldırım Defence, THUNDER SHIELD sisteminin NATO standartlarıyla tam uyumunu belgeleyen protokolü imzaladı. Sistem 12 NATO üyesi ülkeye ihraç onayı aldı.",
    content: "...",
    date: "2026-03-15",
    category: "İş Birliği",
    image: "/images/news/nato.jpg",
  },
  {
    id: "3",
    slug: "flash-uav-surusu-200-drone",
    title: "200 Drone ile Tarihi Sürü Testi Gerçekleştirildi",
    excerpt:
      "Yıldırım Defence, açık alanda 200 adet FLASH UAV'ı eş zamanlı koordinasyonla uçurarak Türkiye'nin en büyük drone sürüsü testini başarıyla tamamladı.",
    content: "...",
    date: "2026-02-20",
    category: "Test & Geliştirme",
    image: "/images/news/flash-swarm.jpg",
  },
  {
    id: "4",
    slug: "kuantum-sifreleme-ar-ge",
    title: "Kuantum Şifreleme AR-GE Merkezi Açıldı",
    excerpt:
      "Yıldırım Defence, Ankara'da kuantum kriptografi tabanlı iletişim sistemleri geliştirmek üzere 50 araştırmacılık yeni AR-GE merkezini faaliyete aldı.",
    content: "...",
    date: "2026-01-10",
    category: "AR-GE",
    image: "/images/news/quantum-rd.jpg",
  },
];

export const technologies = [
  {
    name: "Yapay Zeka & ML",
    description: "Gerçek zamanlı nesne tanıma, tehdit sınıflandırma ve otonom karar verme sistemleri.",
    icon: "signal",
  },
  {
    name: "Kuantum Kriptografi",
    description: "Kırılamaz iletişim güvenliği için QKD protokolleri ve post-kuantum şifreleme.",
    icon: "lock",
  },
  {
    name: "Phased Array Radar",
    description: "Elektronik yönlendirmeli anten sistemleri ile çok hedefli, yüksek çözünürlüklü izleme.",
    icon: "radar",
  },
  {
    name: "Sürü Otonomisi",
    description: "Dağıtık AI ile merkezi komuta bağımsız, dinamik sürü koordinasyonu.",
    icon: "drone",
  },
  {
    name: "Elektronik Harp",
    description: "Tam spektrum EW; jamming, spoof, DRFM ve siber-elektromagnetik saldırı-savunma.",
    icon: "bolt",
  },
  {
    name: "C4ISR Entegrasyonu",
    description: "Komuta, kontrol, iletişim, bilgisayar, istihbarat, gözetleme ve keşif füzyonu.",
    icon: "target",
  },
];

export const navLinks = [
  { label: "Ana Sayfa", href: "#hero" },
  { label: "Hakkımızda", href: "#about" },
  { label: "Ürünler", href: "#products" },
  { label: "Teknoloji", href: "#technology" },
  { label: "Projeler", href: "#projects" },
  { label: "Haberler", href: "#news" },
  { label: "İletişim", href: "#contact" },
];
