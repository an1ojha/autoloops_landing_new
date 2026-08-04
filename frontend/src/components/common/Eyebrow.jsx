import React from 'react';
import { cn } from '../../lib/utils';

const Eyebrow = ({ as: Tag = 'p', className = '', children, ...props }) => (
  <Tag
    className={cn(
      'font-mono text-[11px] uppercase tracking-[0.18em] text-white/40',
      className
    )}
    {...props}
  >
    {children}
  </Tag>
);

export default Eyebrow;
