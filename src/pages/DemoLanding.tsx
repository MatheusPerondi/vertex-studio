import { useEffect, useState, type CSSProperties } from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Check, Star, ArrowRight, ArrowUpRight, LayoutTemplate, X } from 'lucide-react';
import {
  getDemo,
  getDefaultLayout,
  LAYOUT_VARIANTS,
  type DemoConfig,
  type LayoutVariant,
} from '@/data/demos';
import { unsplash } from '@/data/projects';
import { useScrolled } from '@/hooks/useScrolled';
import { ROUTES } from '@/lib/constants';

/** Section headings align differently depending on the layout style. */
function headingAlign(layout: LayoutVariant): 'left' | 'center' {
  return layout === 'overlay' || layout === 'editorial' ? 'left' : 'center';
}

/**
 * Renders a full, standalone demo landing page from a `DemoConfig`.
 * Rendered outside the Vertex layout — it has its own header/footer and theme.
 */
export default function DemoLanding() {
  const { slug } = useParams<{ slug: string }>();
  const demo = slug ? getDemo(slug) : undefined;
  const [layout, setLayout] = useState<LayoutVariant>(getDefaultLayout(slug ?? ''));

  // Reset to the demo's default layout when navigating between demos.
  useEffect(() => {
    setLayout(getDefaultLayout(slug ?? ''));
  }, [slug]);

  if (!demo) return <Navigate to={ROUTES.projects} replace />;

  const t = demo.theme;
  const rootStyle = {
    background: t.bg,
    color: t.text,
    fontFamily: t.bodyFont,
    ['--accent' as string]: t.accent,
    ['--radius' as string]: t.radius,
  } as CSSProperties;

  const changeLayout = (l: LayoutVariant) => {
    setLayout(l);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div style={rootStyle} className="min-h-screen antialiased">
      <Helmet>
        <title>{demo.business} — Demonstração · Vertex Studio</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <DemoHeader demo={demo} />
      <Hero demo={demo} layout={layout} />
      <Stats demo={demo} layout={layout} />
      <Services demo={demo} layout={layout} />
      <About demo={demo} layout={layout} />
      <Gallery demo={demo} layout={layout} />
      <Testimonial demo={demo} layout={layout} />
      <FinalCta demo={demo} layout={layout} />
      <DemoNotice />
      <DemoFooter demo={demo} />

      <LayoutSwitcher demo={demo} current={layout} onChange={changeLayout} />
    </div>
  );
}

/* ------------------------------- helpers -------------------------------- */

function Heading({
  demo,
  children,
  className = '',
}: {
  demo: DemoConfig;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <h2
      style={{ fontFamily: demo.theme.headingFont }}
      className={`font-semibold tracking-tight ${className}`}
    >
      {children}
    </h2>
  );
}

/** Real photo, framed and tinted to match the brand. */
function Photo({
  demo,
  src,
  alt,
  className = '',
  priority,
}: {
  demo: DemoConfig;
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ borderRadius: demo.theme.radius, border: `1px solid ${demo.theme.border}` }}
    >
      <img
        src={unsplash(src, 900)}
        alt={alt}
        className="h-full w-full object-cover"
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
      />
    </div>
  );
}

function reveal(delay = 0) {
  return {
    initial: { opacity: 0, y: 22 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-60px' },
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
  };
}

/* -------------------------------- header -------------------------------- */

function DemoHeader({ demo }: { demo: DemoConfig }) {
  const scrolled = useScrolled(20);
  const { surface, border, accent, accentText } = demo.theme;
  return (
    <header
      className="fixed inset-x-0 top-0 z-40 transition-all duration-300"
      style={{
        background: scrolled ? surface : 'transparent',
        borderBottom: scrolled ? `1px solid ${border}` : '1px solid transparent',
        backdropFilter: scrolled ? 'blur(8px)' : 'none',
      }}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <a
          href="#top"
          style={{ fontFamily: demo.theme.headingFont }}
          className="text-xl font-bold tracking-tight"
        >
          {demo.business}
        </a>
        <nav className="hidden items-center gap-7 md:flex">
          {demo.nav.map((item, i) => (
            <a
              key={item}
              href={`#sec-${i}`}
              className="text-sm font-medium opacity-70 transition-opacity hover:opacity-100"
            >
              {item}
            </a>
          ))}
        </nav>
        <a
          href="#contato"
          className="rounded-full px-5 py-2.5 text-sm font-semibold transition-transform hover:-translate-y-0.5"
          style={{ background: accent, color: accentText }}
        >
          {demo.hero.primaryCta}
        </a>
      </div>
    </header>
  );
}

/* --------------------------------- hero --------------------------------- */

function Hero({ demo, layout }: { demo: DemoConfig; layout: LayoutVariant }) {
  switch (layout) {
    case 'overlay':
      return <HeroOverlay demo={demo} />;
    case 'centered':
      return <HeroCentered demo={demo} />;
    case 'editorial':
      return <HeroEditorial demo={demo} />;
    case 'minimal':
      return <HeroMinimal demo={demo} />;
    default:
      return <HeroSplit demo={demo} />;
  }
}

/* -- shared hero pieces -- */

function Eyebrow({ demo, onImage }: { demo: DemoConfig; onImage?: boolean }) {
  const { accent, accentSoft } = demo.theme;
  return (
    <span
      className="w-fit rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider"
      style={onImage ? { background: 'rgba(255,255,255,0.16)', color: '#fff' } : { background: accentSoft, color: accent }}
    >
      {demo.hero.eyebrow}
    </span>
  );
}

function HeroTitle({
  demo,
  className,
  onImage,
}: {
  demo: DemoConfig;
  className: string;
  onImage?: boolean;
}) {
  return (
    <h1 style={{ fontFamily: demo.theme.headingFont, color: onImage ? '#fff' : undefined }} className={className}>
      {demo.hero.title} <span style={{ color: demo.theme.accent }}>{demo.hero.highlight}</span>
    </h1>
  );
}

function HeroCtas({ demo, onImage, center }: { demo: DemoConfig; onImage?: boolean; center?: boolean }) {
  const { accent, accentText, border, surface } = demo.theme;
  return (
    <div className={`flex flex-col gap-3 sm:flex-row ${center ? 'sm:justify-center' : ''}`}>
      <a
        href="#contato"
        className="inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold transition-transform hover:-translate-y-0.5"
        style={{ background: accent, color: accentText }}
      >
        {demo.hero.primaryCta}
        <ArrowRight className="h-4 w-4" />
      </a>
      <a
        href="#sec-1"
        className="inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold transition-transform hover:-translate-y-0.5"
        style={onImage ? { border: '1px solid rgba(255,255,255,0.35)', color: '#fff' } : { border: `1px solid ${border}`, background: surface }}
      >
        {demo.hero.secondaryCta}
      </a>
    </div>
  );
}

function RatingCard({ demo }: { demo: DemoConfig }) {
  const { accent, muted, surface, border } = demo.theme;
  return (
    <div
      className="absolute -left-4 bottom-8 flex items-center gap-3 rounded-2xl px-4 py-3 shadow-xl sm:-left-8"
      style={{ background: surface, border: `1px solid ${border}` }}
    >
      <div className="flex items-center gap-0.5" style={{ color: accent }}>
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className="h-4 w-4 fill-current" />
        ))}
      </div>
      <div className="flex flex-col">
        <span className="text-sm font-bold leading-tight">{demo.stats[2].value}</span>
        <span className="text-xs" style={{ color: muted }}>
          {demo.stats[2].label}
        </span>
      </div>
    </div>
  );
}

function HeroGlow({ demo }: { demo: DemoConfig }) {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 -top-32 h-[520px]"
      style={{ background: `radial-gradient(50% 60% at 50% 0%, ${demo.theme.accent}1f, transparent 70%)` }}
    />
  );
}

/* -- variant: split -- */
function HeroSplit({ demo }: { demo: DemoConfig }) {
  return (
    <section id="top" className="relative overflow-hidden px-5 pb-16 pt-32 sm:px-8 sm:pt-40">
      <HeroGlow demo={demo} />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <motion.div {...reveal()} className="flex flex-col gap-6">
          <Eyebrow demo={demo} />
          <HeroTitle demo={demo} className="text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl" />
          <p className="max-w-lg text-base leading-relaxed sm:text-lg" style={{ color: demo.theme.muted }}>
            {demo.hero.subtitle}
          </p>
          <HeroCtas demo={demo} />
        </motion.div>
        <motion.div {...reveal(0.15)} className="relative">
          <Photo demo={demo} src={demo.images.hero} alt={`${demo.business} — ${demo.hero.eyebrow}`} className="aspect-[4/5] w-full" priority />
          <RatingCard demo={demo} />
        </motion.div>
      </div>
    </section>
  );
}

/* -- variant: overlay (full-bleed image) -- */
function HeroOverlay({ demo }: { demo: DemoConfig }) {
  return (
    <section id="top" className="relative min-h-[90vh] w-full overflow-hidden">
      <img
        src={unsplash(demo.images.hero, 1600)}
        alt={`${demo.business} — ${demo.hero.eyebrow}`}
        className="absolute inset-0 h-full w-full object-cover"
        loading="eager"
        decoding="async"
      />
      <div aria-hidden className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.35) 55%, rgba(0,0,0,0.55) 100%)' }} />
      <div className="relative z-10 mx-auto flex min-h-[90vh] max-w-6xl flex-col justify-end px-5 pb-20 pt-40 sm:px-8">
        <motion.div {...reveal()} className="flex max-w-2xl flex-col gap-6">
          <Eyebrow demo={demo} onImage />
          <HeroTitle demo={demo} onImage className="text-5xl font-bold leading-[1.02] tracking-tight sm:text-7xl" />
          <p className="max-w-xl text-lg leading-relaxed text-white/80">{demo.hero.subtitle}</p>
          <HeroCtas demo={demo} onImage />
        </motion.div>
      </div>
    </section>
  );
}

/* -- variant: centered -- */
function HeroCentered({ demo }: { demo: DemoConfig }) {
  return (
    <section id="top" className="relative overflow-hidden px-5 pb-16 pt-32 text-center sm:px-8 sm:pt-40">
      <HeroGlow demo={demo} />
      <motion.div {...reveal()} className="relative mx-auto flex max-w-3xl flex-col items-center gap-6">
        <Eyebrow demo={demo} />
        <HeroTitle demo={demo} className="text-5xl font-bold leading-[1.04] tracking-tight sm:text-7xl" />
        <p className="mx-auto max-w-xl text-base leading-relaxed sm:text-lg" style={{ color: demo.theme.muted }}>
          {demo.hero.subtitle}
        </p>
        <HeroCtas demo={demo} center />
      </motion.div>
      <motion.div {...reveal(0.15)} className="relative mx-auto mt-14 max-w-5xl">
        <Photo demo={demo} src={demo.images.hero} alt={`${demo.business} — ${demo.hero.eyebrow}`} className="aspect-[16/9] w-full" priority />
      </motion.div>
    </section>
  );
}

/* -- variant: editorial (asymmetric, oversized type) -- */
function HeroEditorial({ demo }: { demo: DemoConfig }) {
  return (
    <section id="top" className="relative overflow-hidden px-5 pb-16 pt-32 sm:px-8 sm:pt-40">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <motion.div {...reveal()} className="flex flex-col gap-5 lg:col-span-7">
            <Eyebrow demo={demo} />
            <HeroTitle demo={demo} className="text-5xl font-bold leading-[0.98] tracking-tight sm:text-7xl lg:text-8xl" />
          </motion.div>
          <motion.div {...reveal(0.1)} className="flex flex-col gap-5 lg:col-span-5 lg:pb-2">
            <p className="text-lg leading-relaxed" style={{ color: demo.theme.muted }}>
              {demo.hero.subtitle}
            </p>
            <HeroCtas demo={demo} />
          </motion.div>
        </div>
        <motion.div {...reveal(0.15)} className="mt-12">
          <Photo demo={demo} src={demo.images.hero} alt={`${demo.business} — ${demo.hero.eyebrow}`} className="aspect-[21/9] w-full" priority />
        </motion.div>
      </div>
    </section>
  );
}

/* -- variant: minimal -- */
function HeroMinimal({ demo }: { demo: DemoConfig }) {
  const { muted, accent } = demo.theme;
  return (
    <section id="top" className="relative px-5 pb-16 pt-36 text-center sm:px-8 sm:pt-44">
      <motion.div {...reveal()} className="mx-auto flex max-w-2xl flex-col items-center gap-5">
        <span className="text-xs font-semibold uppercase tracking-[0.25em]" style={{ color: muted }}>
          {demo.hero.eyebrow}
        </span>
        <HeroTitle demo={demo} className="text-4xl font-semibold leading-tight tracking-tight sm:text-6xl" />
        <p className="mx-auto max-w-lg text-base leading-relaxed sm:text-lg" style={{ color: muted }}>
          {demo.hero.subtitle}
        </p>
        <a href="#contato" className="mt-1 inline-flex items-center gap-2 text-sm font-semibold" style={{ color: accent }}>
          {demo.hero.primaryCta}
          <ArrowRight className="h-4 w-4" />
        </a>
      </motion.div>
      <motion.div {...reveal(0.15)} className="mx-auto mt-16 max-w-5xl">
        <Photo demo={demo} src={demo.images.hero} alt={`${demo.business} — ${demo.hero.eyebrow}`} className="aspect-[16/8] w-full" priority />
      </motion.div>
    </section>
  );
}

/* --------------------------------- stats -------------------------------- */

function Stats({ demo, layout }: { demo: DemoConfig; layout: LayoutVariant }) {
  const { border, accent, muted, surface } = demo.theme;
  const font = demo.theme.headingFont;

  // minimal: a single subtle inline line
  if (layout === 'minimal') {
    return (
      <section className="px-5 sm:px-8">
        <div
          className="mx-auto flex max-w-4xl flex-wrap items-center justify-center gap-x-8 gap-y-3 py-10 text-center"
          style={{ borderTop: `1px solid ${border}` }}
        >
          {demo.stats.map((s, i) => (
            <span key={s.label} className="flex items-center gap-2 text-sm" style={{ color: muted }}>
              <strong style={{ color: accent, fontFamily: font }} className="text-lg font-bold">
                {s.value}
              </strong>
              {s.label}
              {i < demo.stats.length - 1 && <span className="ml-6 opacity-30">·</span>}
            </span>
          ))}
        </div>
      </section>
    );
  }

  // editorial: large, left-aligned, in a bordered band
  if (layout === 'editorial') {
    return (
      <section className="px-5 py-8 sm:px-8">
        <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-3">
          {demo.stats.map((s) => (
            <div
              key={s.label}
              className="flex flex-col gap-1 py-5"
              style={{ borderTop: `2px solid ${accent}` }}
            >
              <span style={{ fontFamily: font, color: accent }} className="text-5xl font-bold leading-none">
                {s.value}
              </span>
              <span className="mt-2 text-sm" style={{ color: muted }}>
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </section>
    );
  }

  // overlay: a solid surface band that overlaps the full-bleed hero
  const banded = layout === 'overlay';
  return (
    <section className="px-5 sm:px-8" style={banded ? { marginTop: '-3rem', position: 'relative', zIndex: 20 } : undefined}>
      <div
        className="mx-auto grid max-w-6xl grid-cols-1 gap-8 py-10 sm:grid-cols-3"
        style={
          banded
            ? { background: surface, border: `1px solid ${border}`, borderRadius: demo.theme.radius, padding: '2rem' }
            : { borderTop: `1px solid ${border}`, borderBottom: `1px solid ${border}` }
        }
      >
        {demo.stats.map((s) => (
          <div key={s.label} className="flex flex-col items-center gap-1 text-center">
            <span style={{ fontFamily: font, color: accent }} className="text-4xl font-bold">
              {s.value}
            </span>
            <span className="text-sm" style={{ color: muted }}>
              {s.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------- services ------------------------------- */

function Services({ demo, layout }: { demo: DemoConfig; layout: LayoutVariant }) {
  const { surface, border, muted, accent } = demo.theme;
  const align = headingAlign(layout);
  const font = demo.theme.headingFont;

  return (
    <section id="sec-1" className="px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <motion.div {...reveal()} className={`max-w-2xl ${align === 'center' ? 'mx-auto text-center' : 'text-left'}`}>
          <Heading demo={demo} className="text-3xl sm:text-5xl">
            {demo.servicesTitle}
          </Heading>
          <p className="mt-4 text-base sm:text-lg" style={{ color: muted }}>
            {demo.servicesSubtitle}
          </p>
        </motion.div>

        {layout === 'editorial' ? (
          // Editorial: big-index numbered list, no cards
          <div className="mt-12 flex flex-col">
            {demo.services.map((s, i) => (
              <motion.div
                {...reveal((i % 3) * 0.06)}
                key={s.title}
                className="grid grid-cols-[auto_1fr] items-start gap-5 py-6 sm:grid-cols-[6rem_1fr_1.2fr] sm:gap-8"
                style={{ borderTop: `1px solid ${border}` }}
              >
                <span style={{ fontFamily: font, color: accent }} className="text-4xl font-bold leading-none opacity-90 sm:text-5xl">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 style={{ fontFamily: font }} className="text-xl font-semibold sm:text-2xl">
                  {s.title}
                </h3>
                <p className="col-span-2 text-sm leading-relaxed sm:col-span-1" style={{ color: muted }}>
                  {s.desc}
                </p>
              </motion.div>
            ))}
          </div>
        ) : layout === 'minimal' ? (
          // Minimal: clean 2-col grid, thin top border, no card fill
          <div className="mt-14 grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {demo.services.map((s, i) => (
              <motion.div {...reveal((i % 2) * 0.06)} key={s.title} className="flex flex-col gap-2 pt-5" style={{ borderTop: `1px solid ${border}` }}>
                <h3 style={{ fontFamily: font }} className="text-lg font-semibold">
                  {s.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: muted }}>
                  {s.desc}
                </p>
              </motion.div>
            ))}
          </div>
        ) : (
          // Default: numbered cards
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {demo.services.map((s, i) => (
              <motion.article
                {...reveal((i % 3) * 0.08)}
                key={s.title}
                className="flex flex-col gap-3 p-7 transition-transform hover:-translate-y-1"
                style={{ background: surface, border: `1px solid ${border}`, borderRadius: demo.theme.radius }}
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full text-sm font-bold" style={{ background: demo.theme.accentSoft, color: accent }}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 style={{ fontFamily: font }} className="text-xl font-semibold">
                  {s.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: muted }}>
                  {s.desc}
                </p>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

/* --------------------------------- about -------------------------------- */

function About({ demo, layout }: { demo: DemoConfig; layout: LayoutVariant }) {
  const { muted, accent } = demo.theme;
  const imageRight = layout === 'editorial' || layout === 'centered';
  return (
    <section id="sec-2" className="px-5 py-20 sm:px-8 sm:py-28" style={{ background: demo.theme.surface }}>
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
        <motion.div {...reveal()} className={imageRight ? 'lg:order-2' : ''}>
          <Photo
            demo={demo}
            src={demo.images.about}
            alt={`${demo.business} — ${demo.aboutTitle}`}
            className="aspect-[4/3] w-full"
          />
        </motion.div>
        <motion.div {...reveal(0.1)} className={`flex flex-col gap-5 ${imageRight ? 'lg:order-1' : ''}`}>
          <Heading demo={demo} className="text-3xl sm:text-4xl">
            {demo.aboutTitle}
          </Heading>
          <p className="text-base leading-relaxed" style={{ color: muted }}>
            {demo.aboutText}
          </p>
          <ul className="mt-2 grid gap-3 sm:grid-cols-2">
            {demo.aboutPoints.map((p) => (
              <li key={p} className="flex items-start gap-2.5 text-sm">
                <span
                  className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
                  style={{ background: accent, color: demo.theme.accentText }}
                >
                  <Check className="h-3 w-3" />
                </span>
                {p}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}

/* -------------------------------- gallery ------------------------------- */

function Gallery({ demo, layout }: { demo: DemoConfig; layout: LayoutVariant }) {
  const align = headingAlign(layout);
  const imgs = demo.images.gallery;
  const alt = (i: number) => `${demo.business} — ${demo.galleryTitle} ${i + 1}`;

  return (
    <section id="sec-3" className="px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <motion.div {...reveal()}>
          <Heading demo={demo} className={`text-3xl sm:text-5xl ${align === 'center' ? 'text-center' : 'text-left'}`}>
            {demo.galleryTitle}
          </Heading>
        </motion.div>

        {layout === 'minimal' ? (
          // Minimal: two large images
          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {imgs.slice(0, 2).map((src, i) => (
              <motion.div {...reveal(i * 0.08)} key={src + i}>
                <Photo demo={demo} src={src} alt={alt(i)} className="aspect-[4/3] w-full" />
              </motion.div>
            ))}
          </div>
        ) : layout === 'editorial' ? (
          // Editorial: asymmetric masonry via CSS columns
          <div className="mt-12 [column-gap:1rem] sm:columns-3">
            {imgs.map((src, i) => (
              <motion.div {...reveal((i % 3) * 0.06)} key={src + i} className="mb-4 break-inside-avoid">
                <Photo demo={demo} src={src} alt={alt(i)} className={i % 3 === 0 ? 'aspect-[3/4] w-full' : 'aspect-square w-full'} />
              </motion.div>
            ))}
          </div>
        ) : layout === 'centered' ? (
          // Centered: uniform grid
          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3">
            {imgs.map((src, i) => (
              <motion.div {...reveal((i % 3) * 0.06)} key={src + i}>
                <Photo demo={demo} src={src} alt={alt(i)} className="aspect-square w-full" />
              </motion.div>
            ))}
          </div>
        ) : (
          // Default / overlay: feature-first grid
          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3">
            {imgs.map((src, i) => (
              <motion.div {...reveal((i % 3) * 0.06)} key={src + i}>
                <Photo
                  demo={demo}
                  src={src}
                  alt={alt(i)}
                  className={i % 5 === 0 ? 'aspect-square sm:col-span-2 sm:aspect-[2/1]' : 'aspect-square'}
                />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

/* ------------------------------ testimonial ----------------------------- */

function Testimonial({ demo, layout }: { demo: DemoConfig; layout: LayoutVariant }) {
  const { surface, border, muted, accent } = demo.theme;
  const font = demo.theme.headingFont;
  const bare = layout === 'editorial' || layout === 'minimal';
  const leftAligned = layout === 'editorial';

  if (bare) {
    return (
      <section id="sec-4" className="px-5 py-20 sm:px-8 sm:py-28">
        <motion.blockquote
          {...reveal()}
          className={`mx-auto flex max-w-3xl flex-col gap-6 ${leftAligned ? 'items-start text-left' : 'items-center text-center'}`}
        >
          <div className="flex items-center gap-1" style={{ color: accent }}>
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-5 w-5 fill-current" />
            ))}
          </div>
          <p style={{ fontFamily: font }} className="text-3xl font-medium leading-snug sm:text-4xl">
            “{demo.testimonial.quote}”
          </p>
          <footer className={`flex flex-col gap-0.5 ${leftAligned ? 'items-start' : 'items-center'}`}>
            <span className="font-semibold">{demo.testimonial.author}</span>
            <span className="text-sm" style={{ color: muted }}>
              {demo.testimonial.role}
            </span>
          </footer>
        </motion.blockquote>
      </section>
    );
  }

  return (
    <section id="sec-4" className="px-5 py-20 sm:px-8">
      <motion.blockquote
        {...reveal()}
        className="mx-auto flex max-w-3xl flex-col items-center gap-6 px-8 py-14 text-center"
        style={{ background: surface, border: `1px solid ${border}`, borderRadius: demo.theme.radius }}
      >
        <div className="flex items-center gap-1" style={{ color: accent }}>
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="h-5 w-5 fill-current" />
          ))}
        </div>
        <p style={{ fontFamily: font }} className="text-2xl font-medium leading-snug sm:text-3xl">
          “{demo.testimonial.quote}”
        </p>
        <footer className="flex flex-col items-center gap-0.5">
          <span className="font-semibold">{demo.testimonial.author}</span>
          <span className="text-sm" style={{ color: muted }}>
            {demo.testimonial.role}
          </span>
        </footer>
      </motion.blockquote>
    </section>
  );
}

/* -------------------------------- final cta ----------------------------- */

function FinalCta({ demo, layout }: { demo: DemoConfig; layout: LayoutVariant }) {
  const { accent, accentText, muted, border } = demo.theme;
  const font = demo.theme.headingFont;

  // minimal: no filled band — plain, centered, outline button
  if (layout === 'minimal') {
    return (
      <section id="contato" className="px-5 py-24 sm:px-8 sm:py-32">
        <motion.div {...reveal()} className="mx-auto flex max-w-2xl flex-col items-center gap-5 text-center">
          <h2 style={{ fontFamily: font }} className="text-4xl font-semibold tracking-tight sm:text-5xl">
            {demo.ctaTitle}
          </h2>
          <p className="max-w-xl text-base sm:text-lg" style={{ color: muted }}>
            {demo.ctaSubtitle}
          </p>
          <a
            href="#top"
            className="mt-2 inline-flex items-center gap-2 rounded-full px-8 py-4 text-sm font-semibold transition-transform hover:-translate-y-0.5"
            style={{ background: accent, color: accentText }}
          >
            {demo.ctaButton}
            <ArrowRight className="h-4 w-4" />
          </a>
        </motion.div>
      </section>
    );
  }

  // editorial: split band — title left, button right
  if (layout === 'editorial') {
    return (
      <section id="contato" className="px-5 py-20 sm:px-8 sm:py-28">
        <motion.div
          {...reveal()}
          className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 border-y py-14 lg:flex-row lg:items-center"
          style={{ borderColor: border }}
        >
          <div className="max-w-2xl">
            <h2 style={{ fontFamily: font }} className="text-4xl font-bold leading-tight sm:text-6xl">
              {demo.ctaTitle}
            </h2>
            <p className="mt-4 text-base sm:text-lg" style={{ color: muted }}>
              {demo.ctaSubtitle}
            </p>
          </div>
          <a
            href="#top"
            className="inline-flex shrink-0 items-center gap-2 rounded-full px-8 py-4 text-sm font-semibold transition-transform hover:-translate-y-0.5"
            style={{ background: accent, color: accentText }}
          >
            {demo.ctaButton}
            <ArrowRight className="h-4 w-4" />
          </a>
        </motion.div>
      </section>
    );
  }

  // default / overlay / centered: filled accent band
  return (
    <section id="contato" className="px-5 py-20 sm:px-8 sm:py-28">
      <motion.div
        {...reveal()}
        className="relative mx-auto max-w-5xl overflow-hidden px-8 py-16 text-center sm:px-16 sm:py-20"
        style={{ background: accent, color: accentText, borderRadius: demo.theme.radius }}
      >
        <h2 style={{ fontFamily: font }} className="text-3xl font-bold sm:text-5xl">
          {demo.ctaTitle}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base opacity-90 sm:text-lg">{demo.ctaSubtitle}</p>
        <a
          href="#top"
          className="mt-8 inline-flex items-center gap-2 rounded-full px-8 py-4 text-sm font-semibold transition-transform hover:-translate-y-0.5"
          style={{ background: accentText, color: accent }}
        >
          {demo.ctaButton}
          <ArrowRight className="h-4 w-4" />
        </a>
      </motion.div>
    </section>
  );
}

/* -------------------------------- footer -------------------------------- */

function DemoFooter({ demo }: { demo: DemoConfig }) {
  const { border, muted } = demo.theme;
  return (
    <footer className="px-5 py-12 sm:px-8" style={{ borderTop: `1px solid ${border}` }}>
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">
        <div className="flex flex-col gap-1">
          <span style={{ fontFamily: demo.theme.headingFont }} className="text-lg font-bold">
            {demo.business}
          </span>
          <span className="text-sm" style={{ color: muted }}>
            {demo.footerNote}
          </span>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-5 text-sm" style={{ color: muted }}>
          {demo.nav.map((item, i) => (
            <a key={item} href={`#sec-${i}`} className="transition-opacity hover:opacity-70">
              {item}
            </a>
          ))}
        </div>
      </div>
      <p className="mx-auto mt-8 max-w-6xl text-center text-xs sm:text-left" style={{ color: muted }}>
        © {new Date().getFullYear()} {demo.business}. {demo.domain}
      </p>
    </footer>
  );
}

/* --------------- Demo disclaimer (Vertex meta-message) ------------------ */

function DemoNotice() {
  return (
    <section className="px-5 py-14 sm:px-8" style={{ background: '#0A0A0B', color: '#FAFAFA', fontFamily: "'Inter', system-ui, sans-serif" }}>
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-5 text-center">
        <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-white/[0.04] ring-1 ring-white/10">
          <svg viewBox="0 0 64 64" className="h-6 w-6" aria-hidden>
            <path d="M11 48 L32 15 L53 48" fill="none" stroke="#FAFAFA" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M24 48 L32 35 L40 48" fill="none" stroke="#FAFAFA" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" opacity="0.45" />
          </svg>
        </span>
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-white/50">
          Demonstração · Vertex Studio
        </span>
        <h2 className="max-w-2xl text-2xl font-bold tracking-tight sm:text-3xl">
          Isto é apenas uma demonstração — o seu site é feito do seu jeito.
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-white/70">
          Este layout é ilustrativo, criado pela Vertex Studio para mostrar o nosso padrão de
          qualidade. O <strong className="text-white">seu site é 100% sob medida</strong>: você
          escolhe as cores, o conteúdo, as imagens, as páginas e as funcionalidades. Podemos criar
          exatamente como você imagina — do zero e com a cara da sua marca.
        </p>
        <div className="mt-2 flex flex-col gap-3 sm:flex-row">
          <Link
            to={ROUTES.contact}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#0A0A0B] transition-transform hover:-translate-y-0.5"
          >
            Quero um site como este
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to={ROUTES.projects}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/[0.06]"
          >
            Ver outros projetos
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ----------------- Live layout switcher (Vertex demo tool) -------------- */

function LayoutSwitcher({
  demo,
  current,
  onChange,
}: {
  demo: DemoConfig;
  current: LayoutVariant;
  onChange: (l: LayoutVariant) => void;
}) {
  const [open, setOpen] = useState(true);

  return (
    <div className="fixed inset-x-0 bottom-4 z-50 flex justify-center px-3">
      {open ? (
        <div className="flex max-w-full items-center gap-1 overflow-x-auto rounded-full border border-white/15 bg-[#0A0A0B]/95 p-1.5 text-white shadow-2xl backdrop-blur-md">
          <span className="flex shrink-0 items-center gap-1.5 pl-2 pr-1 text-[11px] font-semibold text-white/60">
            <svg viewBox="0 0 64 64" className="h-3.5 w-3.5" aria-hidden>
              <path d="M11 48 L32 15 L53 48" fill="none" stroke="#FAFAFA" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="hidden sm:inline">Layout</span>
          </span>
          {LAYOUT_VARIANTS.map((v) => (
            <button
              key={v.id}
              type="button"
              onClick={() => onChange(v.id)}
              aria-pressed={current === v.id}
              className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                current === v.id ? 'bg-white text-[#0A0A0B]' : 'text-white/70 hover:bg-white/10'
              }`}
            >
              {v.label}
            </button>
          ))}
          <Link
            to={ROUTES.project(demo.slug)}
            title="Voltar ao portfólio"
            className="ml-0.5 flex shrink-0 items-center rounded-full p-2 text-white/55 transition-colors hover:text-white"
          >
            <ArrowUpRight className="h-4 w-4" />
          </Link>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Fechar seletor de layout"
            className="flex shrink-0 items-center rounded-full p-2 text-white/45 transition-colors hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex items-center gap-2 rounded-full border border-white/15 bg-[#0A0A0B]/95 px-4 py-2.5 text-xs font-semibold text-white shadow-2xl backdrop-blur-md"
        >
          <LayoutTemplate className="h-4 w-4" />
          Trocar layout
        </button>
      )}
    </div>
  );
}
