import type { Project } from '@/data/projects';
import { getProjectImages, unsplash } from '@/data/projects';
import { useLang } from '@/hooks/useLang';
import { cn } from '@/lib/utils';

interface ProjectCoverProps {
  project: Project;
  className?: string;
  priority?: boolean;
}

/**
 * Renders a realistic "website screenshot" for a project: a browser frame
 * around a real hero photo with the site's nav, headline and CTA — so it
 * reads unmistakably as an actual website, not an abstract mockup.
 */
export function ProjectCover({ project, className, priority }: ProjectCoverProps) {
  const { pick } = useLang();
  const { hero } = getProjectImages(project.slug);
  const accent = project.theme.from;
  const domain = `${project.slug.replace(/-/g, '')}.com.br`;

  return (
    <div
      className={cn(
        'overflow-hidden rounded-xl border border-white/[0.08] bg-[#0e0e10] shadow-card',
        className
      )}
    >
      {/* Browser chrome */}
      <div className="flex items-center gap-1.5 border-b border-white/[0.08] bg-white/[0.03] px-3 py-2">
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        <div className="ml-2 flex-1 truncate rounded-md bg-white/5 px-2 py-1 text-[10px] text-white/40">
          {domain}
        </div>
      </div>

      {/* Rendered "site" hero */}
      <div className="relative aspect-[16/10] w-full">
        <img
          src={unsplash(hero, 900)}
          alt={`Site ${project.name} — ${pick(project.category)}`}
          className="absolute inset-0 h-full w-full object-cover"
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
        />
        {/* Legibility overlays */}
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to top, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.25) 45%, rgba(0,0,0,0.45) 100%)',
          }}
        />
        <div
          aria-hidden
          className="absolute inset-x-0 top-0 h-16"
          style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.5), transparent)' }}
        />

        {/* Site top nav */}
        <div className="absolute inset-x-0 top-0 flex items-center justify-between px-4 py-3">
          <span className="text-xs font-bold tracking-tight text-white drop-shadow">
            {project.name}
          </span>
          <div className="hidden items-center gap-3 text-[10px] font-medium text-white/70 sm:flex">
            <span>Início</span>
            <span>Serviços</span>
            <span>Contato</span>
          </div>
          <span
            className="rounded-full px-2.5 py-1 text-[10px] font-semibold text-white shadow-sm"
            style={{ background: accent }}
          >
            Orçamento
          </span>
        </div>

        {/* Hero copy */}
        <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 p-4 sm:p-5">
          <span
            className="w-fit rounded-full px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-white"
            style={{ background: `${accent}cc` }}
          >
            {pick(project.category)}
          </span>
          <p className="max-w-[90%] text-sm font-semibold leading-snug text-white drop-shadow sm:text-[15px]">
            {pick(project.tagline)}
          </p>
          <span className="mt-1 inline-flex w-fit items-center gap-1 rounded-full bg-white px-3 py-1.5 text-[10px] font-semibold text-black">
            Fale conosco →
          </span>
        </div>
      </div>
    </div>
  );
}
