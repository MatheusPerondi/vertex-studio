import { useParams, Navigate, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Target, AlertCircle, Lightbulb, TrendingUp, ExternalLink } from 'lucide-react';
import { getProject, getAdjacentProject, getProjectImages, unsplash } from '@/data/projects';
import { hasDemo } from '@/data/demos';
import { useLang } from '@/hooks/useLang';
import { ROUTES, SITE } from '@/lib/constants';
import { SEO } from '@/components/common/SEO';
import { Section } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';
import { Button } from '@/components/ui/Button';
import { ProjectCover } from '@/components/common/ProjectCover';

export default function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  const { t } = useTranslation();
  const { pick } = useLang();

  const project = slug ? getProject(slug) : undefined;
  if (!project) return <Navigate to={ROUTES.projects} replace />;

  const next = getAdjacentProject(project.slug);

  const detailBlocks = [
    { icon: Target, label: t('portfolio.objective'), value: pick(project.objective) },
    { icon: AlertCircle, label: t('portfolio.problem'), value: pick(project.problem) },
    { icon: Lightbulb, label: t('portfolio.solution'), value: pick(project.solution) },
    { icon: TrendingUp, label: t('portfolio.result'), value: pick(project.result) },
  ];

  return (
    <>
      <SEO
        title={`${project.name} — ${SITE.name}`}
        description={pick(project.tagline)}
        path={`/projetos/${project.slug}`}
        type="article"
      />

      {/* Hero */}
      <header className="relative overflow-hidden pt-16 sm:pt-24">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 -top-20 h-[460px]"
          style={{
            background: `radial-gradient(60% 60% at 50% 0%, ${project.theme.from}22, transparent 70%)`,
          }}
        />
        <div className="container-px relative">
          <Link
            to={ROUTES.projects}
            className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            {t('cta.backToProjects')}
          </Link>

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-[1fr_1.1fr]">
            <div className="flex flex-col gap-5">
              <span
                className="w-fit rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide"
                style={{ background: `${project.theme.from}1f`, color: project.theme.accent }}
              >
                {pick(project.category)}
              </span>
              <h1 className="font-display text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl">
                {project.name}
              </h1>
              <p className="max-w-lg text-lg leading-relaxed text-muted text-pretty">
                {pick(project.tagline)}
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-muted"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {hasDemo(project.slug) && (
                <div className="flex flex-col gap-2 pt-3">
                  <Button
                    href={`/demos/${project.slug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink className="h-4 w-4" />
                    {t('portfolio.liveDemo')}
                  </Button>
                  <span className="text-xs text-subtle">{t('portfolio.demoHint')}</span>
                </div>
              )}
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <ProjectCover project={project} priority />
            </motion.div>
          </div>
        </div>
      </header>

      {/* Case details */}
      <Section>
        <div className="grid gap-5 sm:grid-cols-2">
          {detailBlocks.map(({ icon: Icon, label, value }, i) => (
            <Reveal key={label} delay={(i % 2) * 0.08}>
              <article className="card-surface flex h-full flex-col gap-3 p-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-primary">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h2 className="font-display text-lg font-semibold text-white">{label}</h2>
                </div>
                <p className="text-sm leading-relaxed text-muted">{value}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Process */}
      <Section glow>
        <Reveal>
          <h2 className="text-center font-display text-2xl font-bold text-white sm:text-3xl">
            {t('portfolio.processTitle')}
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {project.process.map((step, i) => (
            <Reveal key={i} delay={(i % 4) * 0.06}>
              <div className="card-surface flex h-full flex-col gap-3 p-6">
                <span className="font-display text-3xl font-extrabold text-white/15">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="font-display text-base font-semibold text-white">
                  {pick(step.title)}
                </h3>
                <p className="text-sm leading-relaxed text-muted">{pick(step.desc)}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Gallery */}
      <Section>
        <Reveal>
          <h2 className="text-center font-display text-2xl font-bold text-white sm:text-3xl">
            {t('portfolio.gallery')}
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {getProjectImages(project.slug).gallery.map((id, i) => (
            <Reveal key={id + i} delay={(i % 2) * 0.08}>
              <div
                className="overflow-hidden rounded-xl border border-white/[0.08] shadow-card"
                style={{ aspectRatio: '4 / 3' }}
              >
                <img
                  src={unsplash(id, 800)}
                  alt={`${project.name} — ${i + 1}`}
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Next + CTA */}
      <Section>
        <div className="flex flex-col items-center gap-8">
          <Reveal className="w-full">
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-surface/60 px-6 py-12 text-center shadow-card sm:px-12">
              <div aria-hidden className="absolute inset-0 bg-grid-glow opacity-60" />
              <div className="relative flex flex-col items-center gap-4">
                <h2 className="font-display text-2xl font-bold text-white sm:text-4xl">
                  {t('portfolio.ctaTitle')}
                </h2>
                <p className="max-w-lg text-muted">{t('portfolio.ctaSubtitle')}</p>
                <Button to={ROUTES.contact} size="lg" className="mt-2">
                  {t('cta.quote')}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </div>
            </div>
          </Reveal>

          <Link
            to={ROUTES.project(next.slug)}
            className="group inline-flex items-center gap-3 text-sm text-muted transition-colors hover:text-white"
          >
            <span className="uppercase tracking-widest text-subtle">{t('portfolio.nextProject')}</span>
            <span className="font-display text-lg font-semibold text-white">{next.name}</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </Section>
    </>
  );
}
