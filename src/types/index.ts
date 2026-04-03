export interface Product {
  id: string;
  slug: string;
  name: string;
  category: string;
  shortDesc: string;
  description: string;
  specs: { label: string; value: string }[];
  features: string[];
  image: string;
  badge?: string;
}

export interface NewsItem {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  category: string;
  image: string;
}

export interface Stat {
  value: string;
  label: string;
  suffix?: string;
}

export interface Technology {
  name: string;
  description: string;
  icon: string;
}

export interface NavLink {
  label: string;
  href: string;
}
