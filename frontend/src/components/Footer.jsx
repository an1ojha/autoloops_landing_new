import React from 'react';
import { Link } from 'react-router-dom';
import { Linkedin, Mail, ArrowUpRight } from 'lucide-react';
import Logo from './Logo';
import Eyebrow from './common/Eyebrow';
import SignalDot from './common/SignalDot';

const socials = [
  {
    href: 'https://www.linkedin.com/company/auto-loops',
    label: 'Visit Autoloops on LinkedIn',
    testId: 'footer-linkedin-link',
    external: true,
    Icon: Linkedin,
  },
  {
    href: 'mailto:anirudh@autoloops.ai',
    label: 'Contact Autoloops via email',
    testId: 'footer-email-link',
    external: false,
    Icon: Mail,
  },
];

const productLinks = [
  { href: 'https://agent.autoloops.ai', label: 'agent platform' },
  { href: 'https://upskill.autoloops.ai', label: 'upskill' },
];

const legalLinks = [
  { to: '/privacy', label: 'privacy policy' },
  { to: '/terms', label: 'terms of service' },
];

const Footer = () => {
  return (
    <footer className="bg-ink text-white border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
          <div className="md:col-span-6">
            <div className="mb-5">
              <Logo size={22} />
            </div>
            <p className="text-white/55 text-sm leading-relaxed mb-8 max-w-md">
              General-purpose agents that improve with every use. The closest thing to AGI you can deploy today.
            </p>
            <div className="flex gap-2">
              {socials.map(({ href, label, testId, external, Icon }) => (
                <a
                  key={href}
                  href={href}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  aria-label={label}
                  className="w-10 h-10 border border-white/10 hover:border-white/30 hover:bg-white/[0.04] flex items-center justify-center transition-colors min-w-[44px] min-h-[44px]"
                  data-testid={testId}
                >
                  <Icon className="w-4 h-4" aria-hidden="true" strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-3">
            <Eyebrow className="mb-5">Product</Eyebrow>
            <ul className="space-y-3 text-sm">
              {productLinks.map(({ href, label }) => (
                <li key={href}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/70 hover:text-white transition-colors inline-flex items-center gap-1.5"
                  >
                    {label}
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <Eyebrow className="mb-5">Legal</Eyebrow>
            <ul className="space-y-3 text-sm">
              {legalLinks.map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className="text-white/70 hover:text-white transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/[0.06] pt-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <Eyebrow className="tracking-[0.16em] text-white/35">
            © {new Date().getFullYear()} Autoloops · all rights reserved
          </Eyebrow>
          <Eyebrow className="tracking-[0.16em] text-white/35 flex items-center gap-2">
            <SignalDot />
            agents online
          </Eyebrow>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
