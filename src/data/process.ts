import {
  Compass,
  ClipboardList,
  PenTool,
  Code2,
  RefreshCw,
  Rocket,
  type LucideIcon,
} from 'lucide-react';

export interface ProcessStep {
  key: string;
  icon: LucideIcon;
}

/** Text lives in i18n under process.steps.<key>. */
export const PROCESS_STEPS: ProcessStep[] = [
  { key: 'discovery', icon: Compass },
  { key: 'planning', icon: ClipboardList },
  { key: 'design', icon: PenTool },
  { key: 'development', icon: Code2 },
  { key: 'revisions', icon: RefreshCw },
  { key: 'delivery', icon: Rocket },
];
