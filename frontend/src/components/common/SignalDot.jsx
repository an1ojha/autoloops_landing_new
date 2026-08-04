import React from 'react';
import { cn } from '../../lib/utils';

const SignalDot = ({ className = '' }) => (
  <span className={cn('signal-dot inline-block w-1.5 h-1.5 rounded-full bg-signal', className)} />
);

export default SignalDot;
