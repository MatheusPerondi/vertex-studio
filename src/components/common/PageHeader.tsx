import { motion } from 'framer-motion';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  highlight?: string;
}

/** Consistent hero band for inner pages. */
export function PageHeader({ eyebrow, title, subtitle, highlight }: PageHeaderProps) {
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
    <header className="relative overflow-hidden pt-20 sm:pt-28">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 -top-24 h-[420px] bg-grid-glow" />
      <div className="container-px relative">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-5 text-center">
          <motion.span
            className="eyebrow"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {eyebrow}
          </motion.span>
          <motion.h1
            className="font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-white text-balance sm:text-5xl md:text-6xl"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
          >
            {renderTitle()}
          </motion.h1>
          {subtitle && (
            <motion.p
              className="max-w-2xl text-base leading-relaxed text-muted text-pretty sm:text-lg"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.12 }}
            >
              {subtitle}
            </motion.p>
          )}
        </div>
      </div>
    </header>
  );
}
