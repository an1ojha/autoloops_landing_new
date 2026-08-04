import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '../common/SectionHeading';
import NumberedLabel from '../common/NumberedLabel';
import ArrowList from '../common/ArrowList';
import { revealUp } from '../../lib/motion';

const columns = [
  {
    num: '/01',
    eyebrow: 'memory',
    claim: 'Knows you across sessions.',
    examples: [
      'user — timezone, role, style',
      'project — deadlines, stakeholders',
      'feedback — corrections, with reasons',
    ],
  },
  {
    num: '/02',
    eyebrow: 'skills',
    claim: 'Procedures it learned by doing.',
    examples: [
      'email-triage',
      'pr-review',
      'weekly-recap',
    ],
  },
  {
    num: '/03',
    eyebrow: 'scheduling',
    claim: 'Self-fires.',
    examples: [
      'every Mon 9am, run standup',
      'in 2h, remind me about deploy',
      'after every merge, regenerate changelog',
    ],
  },
  {
    num: '/04',
    eyebrow: 'integrations',
    claim: 'One routed connection.',
    examples: [
      'gmail · slack · github · linear',
      'notion · calendar · telegram',
      'swap sources, agent unchanged',
    ],
  },
];

const UseCasesSection = () => {
  return (
    <section id="use-cases" className="relative bg-ink py-32 border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <SectionHeading eyebrow="03 — Inside the agent" className="mb-20">
          general-purpose,<br />
          <span className="text-white/55">not generic.</span>
        </SectionHeading>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/[0.08] border border-white/[0.08]">
          {columns.map((col, i) => (
            <motion.div
              key={col.eyebrow}
              {...revealUp(24, { amount: 0.3, delay: i * 0.08 })}
              className="bg-ink p-7 md:p-8"
            >
              <NumberedLabel num={col.num} label={col.eyebrow} className="mb-6" />
              <h3 className="text-lg font-medium text-white leading-snug mb-6 tracking-tight">
                {col.claim}
              </h3>
              <ArrowList
                items={col.examples}
                itemClassName="gap-2.5 text-white/60 text-[13px]"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UseCasesSection;
