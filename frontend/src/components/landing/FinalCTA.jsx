import React from 'react';
import { motion } from 'framer-motion';
import ActionLink from '../common/ActionLink';
import Eyebrow from '../common/Eyebrow';
import DisplayHeading from '../common/DisplayHeading';
import { revealUp } from '../../lib/motion';

const FinalCTA = () => {
  return (
    <section className="relative bg-ink py-32 border-t border-white/[0.06] overflow-hidden">
      {/* Faint grid */}
      <div className="absolute inset-0 grid-bg opacity-30 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />

      <div className="relative max-w-4xl mx-auto px-6 md:px-12">
        <Eyebrow as={motion.p} {...revealUp(12)} className="text-xs mb-6">
          04 — Get started
        </Eyebrow>
        <DisplayHeading
          as={motion.h2}
          {...revealUp(24, { duration: 0.7 })}
          size="cta"
          className="leading-[0.98] tracking-[-0.04em] mb-8"
        >
          stop hiring agents.<br />
          <span className="text-white/55">grow them.</span>
        </DisplayHeading>
        <motion.p
          {...revealUp(16, { delay: 0.15 })}
          className="text-white/65 mb-12 max-w-xl text-[15px] leading-relaxed"
        >
          The first task is the slowest one your agent ever runs.
        </motion.p>
        <motion.div
          {...revealUp(16, { delay: 0.3 })}
          className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
        >
          <ActionLink
            href="https://agent.autoloops.ai"
            className="px-8"
            data-testid="final-cta-primary"
            arrowStrokeWidth={2.25}
          >
            Open Agent
          </ActionLink>
          <ActionLink href="https://upskill.autoloops.ai" variant="outline" className="px-8">
            Browse upskill
          </ActionLink>
        </motion.div>
      </div>
    </section>
  );
};

export default FinalCTA;
