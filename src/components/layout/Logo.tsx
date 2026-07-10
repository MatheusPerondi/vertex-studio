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
      <span className="relative flex h-9 w-9 items-center justify-center rounded-lg bg-white/[0.04] ring-1 ring-white/10 transition-colors duration-300 group-hover:ring-white/20">
        <svg viewBox="0 0 64 64" className="h-[22px] w-[22px]" aria-hidden>
          {/* Vertex mark: ascending peaks (apex / elevation) */}
          <path
            d="M11 48 L32 15 L53 48"
            fill="none"
            stroke="#FAFAFA"
            strokeWidth="6.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M24 48 L32 35 L40 48"
            fill="none"
            stroke="#FAFAFA"
            strokeWidth="6.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.45"
          />
        </svg>
      </span>
      <span className="font-display text-[17px] font-semibold tracking-tight text-white">
        Vertex<span className="text-subtle"> Studio</span>
      </span>
    </Link>
  );
}
