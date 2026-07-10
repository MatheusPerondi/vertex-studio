import {
  Sparkles,
  Search,
  Gauge,
  Smartphone,
  MessageCircle,
  Zap,
  Code2,
  Wrench,
  type LucideIcon,
} from 'lucide-react';

export interface Benefit {
  key: string;
  icon: LucideIcon;
}

/** Text lives in i18n under benefits.items.<key>. Icons stay in code. */
export const BENEFITS: Benefit[] = [
  { key: 'design', icon: Sparkles },
  { key: 'seo', icon: Search },
  { key: 'performance', icon: Gauge },
  { key: 'responsive', icon: Smartphone },
  { key: 'whatsapp', icon: MessageCircle },
  { key: 'fast', icon: Zap },
  { key: 'clean', icon: Code2 },
  { key: 'maintenance', icon: Wrench },
];
