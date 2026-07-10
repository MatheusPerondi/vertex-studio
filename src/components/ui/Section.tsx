import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface SectionProps {
  id?: string;
  className?: string;
  containerClassName?: string;
  children: ReactNode;
  /** Adds a soft radial glow behind the section content. */
  glow?: boolean;
}

/** Vertical rhythm + centered container in one place. */
export function Section({
  id,
  className,
  containerClassName,
  children,
  glow = false,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn('relative py-20 sm:py-28', className)}
    >
      {glow && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-grid-glow opacity-70"
        />
      )}
      <div className={cn('container-px relative', containerClassName)}>{children}</div>
    </section>
  );
}
