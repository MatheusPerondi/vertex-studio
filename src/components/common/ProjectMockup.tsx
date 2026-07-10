import { cn } from '@/lib/utils';
import type { Project } from '@/data/projects';

type Variant = Project['gallery'][number];

interface ProjectMockupProps {
  project: Project;
  variant?: Variant;
  className?: string;
  /** Show the browser chrome (address bar). */
  browser?: boolean;
}

/**
 * Renders a themed, code-generated UI mockup for a project — no external images.
 * Each project's theme colors drive a distinct look, satisfying the
 * "completely different identity" requirement while staying performant.
 */
export function ProjectMockup({
  project,
  variant = 'hero',
  className,
  browser = true,
}: ProjectMockupProps) {
  const { from, to, accent } = project.theme;
  const gradient = `linear-gradient(135deg, ${from}, ${to})`;

  return (
    <div
      className={cn(
        'overflow-hidden rounded-xl border border-white/10 bg-[#0b1220] shadow-card',
        className
      )}
      role="img"
      aria-label={`${project.name} — ${variant}`}
    >
      {browser && (
        <div className="flex items-center gap-1.5 border-b border-white/10 bg-white/[0.03] px-3 py-2">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-green-400/70" />
          <div className="ml-2 flex-1 truncate rounded-md bg-white/5 px-2 py-1 text-[10px] text-subtle">
            {project.slug}.com.br
          </div>
        </div>
      )}
      <div className="relative aspect-[16/10] w-full">
        <div
          aria-hidden
          className="absolute inset-0 opacity-90"
          style={{ background: `radial-gradient(120% 90% at 15% 0%, ${from}22, transparent 60%)` }}
        />
        <MockContent variant={variant} gradient={gradient} accent={accent} name={project.name} />
      </div>
    </div>
  );
}

function Bar({ w, o = 1, color }: { w: string; o?: number; color?: string }) {
  return (
    <span
      className="block h-2 rounded-full"
      style={{ width: w, opacity: o, background: color ?? 'rgba(255,255,255,0.18)' }}
    />
  );
}

function MockContent({
  variant,
  gradient,
  accent,
  name,
}: {
  variant: Variant;
  gradient: string;
  accent: string;
  name: string;
}) {
  const pill = (
    <span
      className="inline-block rounded-full px-2 py-1 text-[9px] font-semibold"
      style={{ background: gradient, color: '#fff' }}
    >
      {name}
    </span>
  );

  if (variant === 'hero') {
    return (
      <div className="relative flex h-full flex-col justify-center gap-3 p-6">
        {pill}
        <div className="flex flex-col gap-2">
          <Bar w="70%" color="rgba(255,255,255,0.85)" />
          <Bar w="52%" color={accent} />
        </div>
        <div className="flex flex-col gap-1.5 pt-1">
          <Bar w="80%" o={0.5} />
          <Bar w="64%" o={0.4} />
        </div>
        <div className="flex gap-2 pt-2">
          <span className="rounded-full px-3 py-2 text-[9px] font-semibold text-white" style={{ background: gradient }}>
            CTA
          </span>
          <span className="rounded-full border border-white/20 px-3 py-2 text-[9px]" />
        </div>
      </div>
    );
  }

  if (variant === 'features') {
    return (
      <div className="grid h-full grid-cols-3 gap-2 p-5">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="flex flex-col gap-2 rounded-lg bg-white/[0.04] p-2.5">
            <span className="h-5 w-5 rounded-md" style={{ background: gradient }} />
            <Bar w="80%" o={0.6} />
            <Bar w="55%" o={0.35} />
          </div>
        ))}
      </div>
    );
  }

  if (variant === 'pricing') {
    return (
      <div className="grid h-full grid-cols-3 items-center gap-2 p-5">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className={cn(
              'flex flex-col gap-2 rounded-lg p-3',
              i === 1 ? 'ring-1' : 'bg-white/[0.04]'
            )}
            style={i === 1 ? { background: `${accent}14`, borderColor: accent } : undefined}
          >
            <Bar w="60%" o={0.5} />
            <span className="text-sm font-bold text-white/80">$$</span>
            <Bar w="90%" o={0.3} />
            <Bar w="75%" o={0.3} />
            <span className="mt-1 rounded-full py-1.5 text-center text-[8px] text-white" style={{ background: gradient }}>
              Plano
            </span>
          </div>
        ))}
      </div>
    );
  }

  if (variant === 'gallery') {
    return (
      <div className="grid h-full grid-cols-4 grid-rows-2 gap-2 p-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="rounded-md"
            style={{
              background: i % 3 === 0 ? gradient : 'rgba(255,255,255,0.06)',
              opacity: i % 3 === 0 ? 0.85 : 1,
            }}
          />
        ))}
      </div>
    );
  }

  if (variant === 'stats') {
    return (
      <div className="flex h-full flex-col justify-center gap-4 p-6">
        <div className="grid grid-cols-3 gap-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex flex-col gap-2 rounded-lg bg-white/[0.04] p-3">
              <span className="h-4 w-4 rounded" style={{ background: gradient, opacity: 0.85 }} />
              <Bar w="80%" o={0.5} />
              <Bar w="55%" o={0.3} />
            </div>
          ))}
        </div>
        <div className="flex h-16 items-end gap-1.5">
          {[40, 60, 45, 80, 70, 95, 88].map((h, i) => (
            <span
              key={i}
              className="flex-1 rounded-t"
              style={{
                height: `${h}%`,
                background: i === 5 ? gradient : 'rgba(255,255,255,0.12)',
                opacity: i === 5 ? 0.85 : 1,
              }}
            />
          ))}
        </div>
      </div>
    );
  }

  // contact
  return (
    <div className="flex h-full items-center justify-center p-6">
      <div className="w-full max-w-[220px] rounded-xl bg-white/[0.05] p-4">
        <Bar w="50%" color={accent} />
        <div className="mt-3 flex flex-col gap-2">
          <span className="h-6 rounded-md bg-white/[0.06]" />
          <span className="h-6 rounded-md bg-white/[0.06]" />
          <span className="h-14 rounded-md bg-white/[0.06]" />
          <span className="h-7 rounded-md text-center text-[9px] leading-7 text-white" style={{ background: gradient }}>
            Enviar
          </span>
        </div>
      </div>
    </div>
  );
}
