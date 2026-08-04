import React from 'react';
import { cn } from '../../lib/utils';

export const DISPLAY_SIZES = {
  section: 'clamp(2rem, 4.5vw, 3.5rem)',
  page: 'clamp(2.5rem, 5.5vw, 4.5rem)',
  hero: 'clamp(2.5rem, 6.5vw, 5.5rem)',
  cta: 'clamp(2.5rem, 6vw, 5rem)',
};

/**
 * Fluid monospace display heading used for page and section titles.
 */
const DisplayHeading = ({
  as: Tag = 'h2',
  size = 'section',
  className = '',
  style,
  children,
  ...props
}) => (
  <Tag
    className={cn('font-mono font-light text-white leading-[1.05] tracking-[-0.03em]', className)}
    style={{ fontSize: DISPLAY_SIZES[size] || size, ...style }}
    {...props}
  >
    {children}
  </Tag>
);

export default DisplayHeading;
