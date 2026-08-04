import React from 'react';
import { motion } from 'framer-motion';
import Eyebrow from './Eyebrow';
import DisplayHeading from './DisplayHeading';
import { revealUp } from '../../lib/motion';
import { cn } from '../../lib/utils';

/**
 * Scroll-revealed section header: monospace eyebrow above a fluid display heading.
 */
const SectionHeading = ({ eyebrow, className = '', children }) => (
  <motion.div {...revealUp()} className={cn('max-w-3xl', className)}>
    <Eyebrow className="text-xs mb-5">{eyebrow}</Eyebrow>
    <DisplayHeading>{children}</DisplayHeading>
  </motion.div>
);

export default SectionHeading;
