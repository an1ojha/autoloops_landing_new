import React from 'react';
import { cn } from '../../lib/utils';

/** Monospace index followed by an uppercase label, baseline-aligned. */
const NumberedLabel = ({ num, label, className = '' }) => (
  <div className={cn('flex items-baseline gap-3', className)}>
    <span className="font-mono text-xs text-white/40 tracking-[0.16em]">{num}</span>
    <span className="font-mono text-sm uppercase tracking-[0.16em] text-white">{label}</span>
  </div>
);

export default NumberedLabel;
