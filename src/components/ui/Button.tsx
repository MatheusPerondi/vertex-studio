import { forwardRef } from 'react';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

type Variant = 'primary' | 'secondary' | 'ghost' | 'outline';
type Size = 'sm' | 'md' | 'lg';

const base =
  'group relative inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-60 whitespace-nowrap';

const variants: Record<Variant, string> = {
  primary:
    'bg-brand-gradient text-white shadow-glow hover:shadow-glow-secondary hover:-translate-y-0.5 active:translate-y-0',
  secondary:
    'bg-white/[0.06] text-white border border-white/10 backdrop-blur-md hover:bg-white/[0.1] hover:border-white/20 hover:-translate-y-0.5',
  outline:
    'border border-primary/40 text-white hover:bg-primary/10 hover:border-primary/60 hover:-translate-y-0.5',
  ghost: 'text-muted hover:text-white',
};

const sizes: Record<Size, string> = {
  sm: 'h-9 px-4 text-sm',
  md: 'h-11 px-6 text-sm',
  lg: 'h-14 px-8 text-base',
};

interface CommonProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
}

type ButtonAsButton = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { to?: undefined; href?: undefined };

type ButtonAsLink = CommonProps & {
  to: string;
  href?: undefined;
};

type ButtonAsAnchor = CommonProps & {
  href: string;
  to?: undefined;
  target?: string;
  rel?: string;
};

type ButtonProps = ButtonAsButton | ButtonAsLink | ButtonAsAnchor;

export const Button = forwardRef<HTMLElement, ButtonProps>(function Button(
  { variant = 'primary', size = 'md', className, children, ...props },
  ref
) {
  const classes = cn(base, variants[variant], sizes[size], className);

  if ('to' in props && props.to) {
    const { to, ...rest } = props;
    return (
      <Link
        to={to}
        className={classes}
        ref={ref as React.Ref<HTMLAnchorElement>}
        {...rest}
      >
        {children}
      </Link>
    );
  }

  if ('href' in props && props.href) {
    return (
      <a className={classes} ref={ref as React.Ref<HTMLAnchorElement>} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button
      className={classes}
      ref={ref as React.Ref<HTMLButtonElement>}
      {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {children}
    </button>
  );
});
