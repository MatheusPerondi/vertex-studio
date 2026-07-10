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
        <svg viewBox="0 0 64 64" className="h-5 w-5" aria-hidden>
          <path
            d="M18 16 L32 46 L46 16"
            fill="none"
            stroke="#FAFAFA"
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="font-display text-[17px] font-semibold tracking-tight text-white">
        Vertex<span className="text-subtle"> Studio</span>
      </span>
    </Link>
  );
}
