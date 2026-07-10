import {
  MousePointerClick,
  Layout,
  Paintbrush,
  Search,
  Server,
  Wrench,
  type LucideIcon,
} from 'lucide-react';

export interface Service {
  key: string;
  icon: LucideIcon;
  /** Starting price in BRL, shown as "A partir de R$ X". null hides the price. */
  priceFrom: number | null;
  featured?: boolean;
  /** i18n feature keys under services.items.<key>. */
  features: string[];
}

export const SERVICES: Service[] = [
  {
    key: 'landing',
    icon: MousePointerClick,
    priceFrom: 800,
    featured: true,
    features: ['f1', 'f2', 'f3', 'f4'],
  },
  {
    key: 'institutional',
    icon: Layout,
    priceFrom: 1500,
    features: ['f1', 'f2', 'f3', 'f4'],
  },
  {
    key: 'redesign',
    icon: Paintbrush,
    priceFrom: 1200,
    features: ['f1', 'f2', 'f3', 'f4'],
  },
  {
    key: 'seo',
    icon: Search,
    priceFrom: 600,
    features: ['f1', 'f2', 'f3', 'f4'],
  },
  {
    key: 'hosting',
    icon: Server,
    priceFrom: null,
    features: ['f1', 'f2', 'f3', 'f4'],
  },
  {
    key: 'maintenance',
    icon: Wrench,
    priceFrom: null,
    features: ['f1', 'f2', 'f3', 'f4'],
  },
];
