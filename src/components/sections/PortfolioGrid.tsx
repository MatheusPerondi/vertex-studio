import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion } from 'framer-motion';
import { PROJECTS } from '@/data/projects';
import { useLang } from '@/hooks/useLang';
import { cn } from '@/lib/utils';
import { Reveal } from '@/components/ui/Reveal';
import { ProjectCard } from './ProjectCard';

interface PortfolioGridProps {
  /** Show category filter chips (used on the Projects page). */
  filterable?: boolean;
  /** Limit the number of projects (used on the Home preview). */
  limit?: number;
}

export function PortfolioGrid({ filterable = false, limit }: PortfolioGridProps) {
  const { t } = useTranslation();
  const { pick } = useLang();
  const [active, setActive] = useState<string>('all');

  const categories = useMemo(() => {
    const unique = new Map<string, string>();
    PROJECTS.forEach((p) => unique.set(p.category.pt, pick(p.category)));
    return Array.from(unique, ([id, label]) => ({ id, label }));
  }, [pick]);

  const projects = useMemo(() => {
    let list = PROJECTS;
    if (active !== 'all') list = list.filter((p) => p.category.pt === active);
    if (limit) list = list.slice(0, limit);
    return list;
  }, [active, limit]);

  return (
    <div className="flex flex-col gap-10">
      {filterable && (
        <div className="flex flex-wrap justify-center gap-2">
          <FilterChip active={active === 'all'} onClick={() => setActive('all')}>
            {t('portfolio.all')}
          </FilterChip>
          {categories.map((c) => (
            <FilterChip key={c.id} active={active === c.id} onClick={() => setActive(c.id)}>
              {c.label}
            </FilterChip>
          ))}
        </div>
      )}

      <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {projects.map((project, i) => (
            <motion.div
              key={project.slug}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.4, delay: filterable ? 0 : (i % 3) * 0.06 }}
              className="h-full"
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      <Reveal className="text-center">
        <p className="text-xs text-subtle">{t('portfolio.note')}</p>
      </Reveal>
    </div>
  );
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'rounded-full border px-4 py-2 text-sm font-medium transition-all duration-200',
        active
          ? 'border-primary/50 bg-primary/15 text-white'
          : 'border-white/10 bg-white/[0.03] text-muted hover:border-white/20 hover:text-white'
      )}
    >
      {children}
    </button>
  );
}
