import { Link } from 'react-router-dom';
import { ROUTES } from '@/lib/constants';
import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      to={ROUTES.home}
      className={cn('group inline-flex items-center gap-2.5', className)}
      aria-label="Vertex Studio — início"
    >
      <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-white/5 ring-1 ring-white/10 transition-transform duration-300 group-hover:scale-105">
        <svg viewBox="0 0 64 64" className="h-6 w-6" aria-hidden>
          <defs>
            <linearGradient id="logo-grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#3B82F6" />
              <stop offset="1" stopColor="#8B5CF6" />
            </linearGradient>
          </defs>
          <path
            d="M18 16 L32 46 L46 16"
            fill="none"
            stroke="url(#logo-grad)"
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="font-display text-lg font-bold tracking-tight text-white">
        Vertex<span className="text-muted"> Studio</span>
      </span>
    </Link>
  );
}
