import type { ReactNode } from 'react';
import { motion, type Variants } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { cn } from '@/lib/utils';

type Direction = 'up' | 'down' | 'left' | 'right' | 'none';

const offset: Record<Direction, { x?: number; y?: number }> = {
  up: { y: 28 },
  down: { y: -28 },
  left: { x: 28 },
  right: { x: -28 },
  none: {},
};

interface RevealProps {
  children: ReactNode;
  className?: string;
  direction?: Direction;
  delay?: number;
  /** Renders as a specific tag for correct semantics. */
  as?: 'div' | 'li' | 'span' | 'article' | 'section';
  once?: boolean;
}

/** Scroll-triggered fade/slide. Respects reduced-motion via Framer's global config. */
export function Reveal({
  children,
  className,
  direction = 'up',
  delay = 0,
  as = 'div',
  once = true,
}: RevealProps) {
  const { ref, inView } = useInView({ triggerOnce: once, threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

  const variants: Variants = {
    hidden: { opacity: 0, ...offset[direction] },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const MotionTag = motion[as];

  return (
    <MotionTag
      ref={ref}
      className={cn(className)}
      variants={variants}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
    >
      {children}
    </MotionTag>
  );
}
