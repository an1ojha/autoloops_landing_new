import React from 'react';
import { cn } from '../../lib/utils';

/**
 * Bulleted list rendered with the monospace `→` marker used throughout the site.
 */
const ArrowList = ({ items, className = '', itemClassName = '' }) => (
  <ul className={cn('space-y-2.5', className)}>
    {items.map((item) => (
      <li
        key={item}
        className={cn('flex gap-3 text-white/65 text-sm leading-relaxed', itemClassName)}
      >
        <span className="font-mono text-white/30 shrink-0">→</span>
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

export default ArrowList;
