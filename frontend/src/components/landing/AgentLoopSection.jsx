import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '../common/SectionHeading';
import StatGrid from '../common/StatGrid';
import NumberedLabel from '../common/NumberedLabel';
import { revealUp, revealFade } from '../../lib/motion';

const steps = [
  {
    num: '01',
    label: 'use',
    body: 'Persistent workspace. One routed connection to Gmail, Slack, GitHub, Linear, Notion.',
  },
  {
    num: '02',
    label: 'learn',
    body: 'Procedural skills. Declarative memory. Confidence-scored at every session close.',
  },
  {
    num: '03',
    label: 'improve',
    body: 'Auto-write at ≥0.95. Loads into the next session. No retraining.',
  },
];

const mechanism = [
  ['≥0.95', 'auto-write confidence'],
  ['0.7–0.95', 'pending review'],
  ['4 types', 'user · project · feedback · ref'],
  ['0', 'retraining required'],
];

const AgentLoopSection = () => {
  return (
    <section id="how-it-works" className="relative bg-ink py-32 border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <SectionHeading eyebrow="01 — How it works" className="mb-20">
          the loop that closes itself.
        </SectionHeading>

        {/* Steps grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-white/[0.08]">
          {steps.map((step, i) => (
            <motion.div
              key={step.label}
              {...revealUp(24, { amount: 0.3, delay: i * 0.1 })}
              className={`p-8 md:p-10 border-b md:border-b-0 border-white/[0.08] ${
                i < steps.length - 1 ? 'md:border-r' : ''
              }`}
            >
              <NumberedLabel num={step.num} label={step.label} className="gap-4 mb-6" />
              <p className="text-white/65 leading-relaxed text-[14px]">{step.body}</p>
            </motion.div>
          ))}
        </div>

        {/* Mechanism strip */}
        <StatGrid
          stats={mechanism}
          motionProps={revealFade({ delay: 0.4 })}
          className="mt-16"
          cellClassName="p-5"
          valueClassName="text-lg md:text-xl"
          labelClassName="text-[10px] leading-snug"
        />
      </div>
    </section>
  );
};

export default AgentLoopSection;
