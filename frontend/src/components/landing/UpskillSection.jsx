import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '../common/SectionHeading';
import StatGrid from '../common/StatGrid';
import ActionLink from '../common/ActionLink';
import Eyebrow from '../common/Eyebrow';
import { revealUp, revealFade } from '../../lib/motion';

const cliSteps = [
  { cmd: 'upskill find', arg: '"reconcile invoices"', desc: 'FTS + vector search across 10,000+ skills.' },
  { cmd: 'upskill inspect', arg: '<skill_id>', desc: 'Full SKILL.md + feedback from prior runs.' },
  { cmd: 'upskill report', arg: '<ver> --outcome success', desc: 'Failures sink. Successes rise.' },
];

const tiers = [
  { name: 'verified', desc: 'Vendor-official only.' },
  { name: 'reviewed', desc: 'Verified + curated practitioners.' },
  { name: 'community', desc: 'Every public submission.' },
];

const stats = [
  ['10,000+', 'skills indexed'],
  ['1024-d', 'embedding search'],
  ['3 tiers', 'verified · reviewed · community'],
  ['MIT', 'open source'],
];

const UpskillSection = () => {
  return (
    <section id="upskill" className="relative bg-ink py-32 border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        {/* Section header */}
        <SectionHeading eyebrow="02 — upskill.autoloops.ai" className="mb-16">
          upskill.
        </SectionHeading>

        {/* Stats row */}
        <StatGrid stats={stats} className="mb-20" />

        {/* CLI flow */}
        <motion.div {...revealUp(16, { amount: 0.3 })} className="mb-20">
          <Eyebrow className="mb-6">search → inspect → follow → report</Eyebrow>
          <div className="border border-white/[0.08] divide-y divide-white/[0.08]">
            {cliSteps.map((s, i) => (
              <div
                key={s.cmd}
                className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 p-5 md:p-6 hover:bg-white/[0.02] transition-colors"
              >
                <div className="md:col-span-1 font-mono text-xs text-white/40 tracking-[0.16em]">
                  0{i + 1}
                </div>
                <div className="md:col-span-6 font-mono text-[13px]">
                  <span className="text-signal">$</span> <span className="text-white">{s.cmd}</span>{' '}
                  <span className="text-white/60">{s.arg}</span>
                </div>
                <div className="md:col-span-5 text-sm text-white/65 leading-relaxed">{s.desc}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Trust tiers */}
        <motion.div {...revealUp(16, { amount: 0.3 })} className="mb-16">
          <Eyebrow className="mb-6">three trust tiers · default to safest</Eyebrow>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/[0.08] border border-white/[0.08]">
            {tiers.map((t) => (
              <div key={t.name} className="bg-ink p-6">
                <div className="font-mono text-sm uppercase tracking-[0.16em] text-white mb-3">
                  {t.name}
                </div>
                <p className="text-sm text-white/60 leading-relaxed">{t.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div {...revealFade()} className="flex flex-wrap items-center gap-4">
          <ActionLink href="https://upskill.autoloops.ai" arrowStrokeWidth={2.25}>
            Browse upskill
          </ActionLink>
          <ActionLink
            href="https://github.com/autoloops/upskill"
            variant="underline"
            size="none"
            className="text-xs"
          >
            View on GitHub
          </ActionLink>
        </motion.div>
      </div>
    </section>
  );
};

export default UpskillSection;
