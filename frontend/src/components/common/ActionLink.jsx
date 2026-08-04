import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '../../lib/utils';

const VARIANTS = {
  primary: 'bg-white text-ink hover:bg-white/90',
  outline: 'border border-white/20 text-white hover:bg-white/[0.04]',
  underline:
    'text-white/65 hover:text-white border-b border-white/20 hover:border-white pb-1',
};

const SIZES = {
  sm: 'h-9 px-5 text-[11px] gap-1.5',
  md: 'h-10 px-5 text-[11px]',
  lg: 'h-12 px-7 text-xs',
  none: '',
};

const ARROW_SIZES = {
  sm: 'w-3 h-3',
  md: 'w-3 h-3',
  lg: 'w-3.5 h-3.5',
  none: 'w-3.5 h-3.5',
};

/**
 * Call-to-action anchor shared across the nav, hero, banners and footers.
 * Renders an external link (new tab, `noopener noreferrer`) unless `external` is false,
 * with an optional trailing ArrowUpRight glyph.
 */
const ActionLink = ({
  href,
  variant = 'primary',
  size = 'lg',
  external = true,
  arrow = true,
  arrowClassName = '',
  arrowStrokeWidth,
  className = '',
  children,
  ...props
}) => (
  <a
    href={href}
    {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    className={cn(
      'group font-mono uppercase tracking-[0.14em] inline-flex items-center justify-center gap-2 transition-colors',
      VARIANTS[variant],
      SIZES[size],
      className
    )}
    {...props}
  >
    {children}
    {arrow && (
      <ArrowUpRight
        className={cn(ARROW_SIZES[size], arrowClassName)}
        strokeWidth={arrowStrokeWidth}
      />
    )}
  </a>
);

export default ActionLink;
