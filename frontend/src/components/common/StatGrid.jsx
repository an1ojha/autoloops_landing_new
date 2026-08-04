import React from 'react';
import { motion } from 'framer-motion';
import { revealFade } from '../../lib/motion';
import { cn } from '../../lib/utils';

/**
 * Hairline-separated grid of `[value, label]` metrics.
 */
const StatGrid = ({
  stats,
  className = '',
  cellClassName = '',
  valueClassName = '',
  labelClassName = '',
  motionProps = revealFade(),
}) => (
  <motion.div
    {...motionProps}
    className={cn(
      'grid grid-cols-2 md:grid-cols-4 gap-px bg-white/[0.08] border border-white/[0.08]',
      className
    )}
  >
    {stats.map(([value, label]) => (
      <div key={label} className={cn('bg-ink p-6', cellClassName)}>
        <div
          className={cn(
            'font-mono text-2xl font-light text-white tracking-tight mb-2 lowercase',
            valueClassName
          )}
        >
          {value}
        </div>
        <div
          className={cn(
            'font-mono text-[11px] uppercase tracking-[0.16em] text-white/45',
            labelClassName
          )}
        >
          {label}
        </div>
      </div>
    ))}
  </motion.div>
);

export default StatGrid;
