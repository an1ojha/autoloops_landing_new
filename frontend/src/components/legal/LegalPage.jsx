import React from 'react';
import Navbar from '../Navbar';
import Footer from '../Footer';
import Eyebrow from '../common/Eyebrow';
import DisplayHeading from '../common/DisplayHeading';

export const LEGAL_LAST_UPDATED = '2026-05-04';

/** Emphasised inline term (domains, memory types) inside legal copy. */
export const Mono = ({ children }) => <span className="font-mono text-white">{children}</span>;

/** Inline link inside legal copy, e.g. contact addresses. */
export const LegalLink = ({ href, children }) => (
  <a
    href={href}
    className="text-white border-b border-white/30 hover:border-white pb-0.5 transition-colors"
  >
    {children}
  </a>
);

/** Numbered clause: label column on the left, prose on the right. */
export const LegalSection = ({ num, label, children }) => (
  <section className="border-t border-white/[0.08] py-12 grid grid-cols-1 md:grid-cols-12 gap-8">
    <div className="md:col-span-3">
      <Eyebrow>
        {num} — {label}
      </Eyebrow>
    </div>
    <div className="md:col-span-9 space-y-4 text-white/70 leading-relaxed text-[15px]">
      {children}
    </div>
  </section>
);

/** Shared chrome for the privacy policy and terms of service pages. */
const LegalPage = ({ title, intro, children }) => (
  <div className="bg-ink text-white min-h-screen">
    <Navbar />
    <main className="pt-32 pb-24">
      <div className="max-w-5xl mx-auto px-6 md:px-12">
        <div className="mb-16 max-w-3xl">
          <Eyebrow className="mb-5">· Legal · last updated {LEGAL_LAST_UPDATED}</Eyebrow>
          <DisplayHeading as="h1" size="page">
            {title}
          </DisplayHeading>
          <p className="mt-6 text-white/60 max-w-xl text-[15px] leading-relaxed">{intro}</p>
        </div>
        {children}
      </div>
    </main>
    <Footer />
  </div>
);

export default LegalPage;
