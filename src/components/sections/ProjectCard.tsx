import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowUpRight, Play } from 'lucide-react';
import type { Project } from '@/data/projects';
import { ROUTES } from '@/lib/constants';
import { useLang } from '@/hooks/useLang';
import { hasDemo } from '@/data/demos';
import { ProjectCover } from '@/components/common/ProjectCover';

export function ProjectCard({ project }: { project: Project }) {
  const { t } = useTranslation();
  const { pick } = useLang();

  return (
    <Link
      to={ROUTES.project(project.slug)}
      className="group card-surface relative flex flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/30 hover:shadow-glow"
    >
      <div className="relative overflow-hidden p-4 pb-0">
        {hasDemo(project.slug) && (
          <span className="absolute right-6 top-6 z-10 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-background/80 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur-md">
            <Play className="h-3 w-3 fill-current" />
            {t('portfolio.liveDemoBadge')}
          </span>
        )}
        <div className="transition-transform duration-500 group-hover:scale-[1.02]">
          <ProjectCover project={project} />
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-5">
        <span
          className="w-fit rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide"
          style={{
            background: `${project.theme.from}1f`,
            color: project.theme.accent,
          }}
        >
          {pick(project.category)}
        </span>
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-lg font-semibold text-white">{project.name}</h3>
          <ArrowUpRight className="h-5 w-5 shrink-0 text-subtle transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
        </div>
        <p className="text-sm leading-relaxed text-muted">{pick(project.tagline)}</p>
        <span className="mt-2 text-sm font-medium text-primary opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          {t('portfolio.viewCase')} →
        </span>
      </div>
    </Link>
  );
}
