import React from 'react';
import { motion } from 'framer-motion';
import ActionLink from '../common/ActionLink';
import Panel from '../common/Panel';
import SignalDot from '../common/SignalDot';
import DisplayHeading from '../common/DisplayHeading';
import { enterUp } from '../../lib/motion';

const memoryEntries = [
  {
    type: 'feedback',
    body: 'For PR descriptions: 1-line summary + 3 bullets. (user said "these are too long" on Apr 12)',
  },
  {
    type: 'project',
    body: 'Q2 launch is May 15. Two-week feature freeze starts Apr 30.',
  },
  {
    type: 'user',
    body: 'Founder building an agent platform. Pacific time. Prefers terse, direct answers.',
  },
];

const authoredSkills = [
  { name: 'weekly-recap', when: 'every Mon 9am' },
  { name: 'pr-review', when: '12 runs · 0 corrections' },
  { name: 'invoice-triage', when: '4 runs this week' },
];

const HeroAgents = () => {
  return (
    <section className="relative flex items-center overflow-hidden bg-ink pt-20 md:pt-24 pb-8 md:pb-10 min-h-[calc(100vh-13rem)]">
      {/* Subtle grid backdrop */}
      <div className="absolute inset-0 grid-bg-fine opacity-50 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />

      <div className="relative w-full max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20 items-center">
          {/* LEFT — copy + CTAs */}
          <div className="lg:col-span-7">
            <DisplayHeading
              as={motion.h1}
              {...enterUp(16, { duration: 0.7, delay: 0.1 })}
              size="hero"
              className="leading-[0.95] tracking-[-0.04em] mb-10"
            >
              agents that<br />
              <span className="text-white/55">compound.</span>
            </DisplayHeading>

            <motion.p
              {...enterUp(16, { delay: 0.25 })}
              className="text-base md:text-lg text-white/65 max-w-xl leading-relaxed mb-12"
            >
              Persistent workspace. Memory. Self-authored skills. Every session is sharper than the last.
            </motion.p>

            <motion.div
              {...enterUp(16, { delay: 0.4 })}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
            >
              <ActionLink
                href="https://agent.autoloops.ai"
                data-testid="hero-primary-cta"
                arrowStrokeWidth={2.25}
              >
                Open Agent
              </ActionLink>
              <ActionLink
                href="#how-it-works"
                variant="outline"
                external={false}
                arrow={false}
                data-testid="hero-secondary-cta"
              >
                How it works
              </ActionLink>
            </motion.div>
          </div>

          {/* RIGHT — memory + skills snapshot (replaces terminal) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="lg:col-span-5 flex flex-col gap-3"
            aria-label="What your agent looks like after 30 days"
          >
            {/* MEMORY card */}
            <Panel
              label="/memory · 247 entries"
              meta={
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/30">
                  what it knows about you
                </span>
              }
            >
              {memoryEntries.map((m) => (
                <li key={m.body} className="px-4 py-3 flex gap-3">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/35 shrink-0 pt-0.5 w-16">
                    {m.type}
                  </span>
                  <span className="text-[13px] text-white/75 leading-relaxed">{m.body}</span>
                </li>
              ))}
            </Panel>

            {/* SKILLS card */}
            <Panel
              label="/skills · 12 authored"
              meta={
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-signal flex items-center gap-1.5">
                  <SignalDot />
                  active
                </span>
              }
            >
              {authoredSkills.map((s) => (
                <li
                  key={s.name}
                  className="px-4 py-2.5 flex items-center justify-between font-mono text-[13px]"
                >
                  <span className="text-white">{s.name}</span>
                  <span className="text-[11px] uppercase tracking-[0.12em] text-white/40">
                    {s.when}
                  </span>
                </li>
              ))}
            </Panel>
          </motion.div>
        </div>
      </div>

    </section>
  );
};

export default HeroAgents;
