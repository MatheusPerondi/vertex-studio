import { cn } from '@/lib/utils';
import { Reveal } from './Reveal';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
  /** Highlights the last word(s) of the title with the brand gradient. */
  highlight?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  className,
  highlight,
}: SectionHeadingProps) {
  const isCenter = align === 'center';

  const renderTitle = () => {
    if (!highlight || !title.includes(highlight)) return title;
    const [before, after] = title.split(highlight);
    return (
      <>
        {before}
        <span className="heading-gradient">{highlight}</span>
        {after}
      </>
    );
  };

  return (
    <div
      className={cn(
        'flex flex-col gap-4',
        isCenter ? 'mx-auto max-w-2xl items-center text-center' : 'items-start text-left',
        className
      )}
    >
      {eyebrow && (
        <Reveal>
          <span className="eyebrow">{eyebrow}</span>
        </Reveal>
      )}
      <Reveal delay={0.05}>
        <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-white text-balance sm:text-4xl md:text-5xl">
          {renderTitle()}
        </h2>
      </Reveal>
      {subtitle && (
        <Reveal delay={0.1}>
          <p className="max-w-xl text-base leading-relaxed text-muted text-pretty sm:text-lg">
            {subtitle}
          </p>
        </Reveal>
      )}
    </div>
  );
}
