import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Footer from './Footer';

const renderFooter = () =>
  render(
    <MemoryRouter>
      <Footer />
    </MemoryRouter>
  );

describe('Footer', () => {
  it('renders the external product links with safe rel attributes', () => {
    renderFooter();

    const links = [
      ['agent platform', 'https://agent.autoloops.ai'],
      ['upskill', 'https://upskill.autoloops.ai'],
    ];

    links.forEach(([name, href]) => {
      const link = screen.getByRole('link', { name });
      expect(link).toHaveAttribute('href', href);
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    });
  });

  it('links the legal pages to their routes', () => {
    renderFooter();

    expect(screen.getByRole('link', { name: 'privacy policy' })).toHaveAttribute('href', '/privacy');
    expect(screen.getByRole('link', { name: 'terms of service' })).toHaveAttribute('href', '/terms');
  });

  it('renders labelled social links', () => {
    renderFooter();

    expect(screen.getByTestId('footer-linkedin-link')).toHaveAttribute(
      'href',
      'https://www.linkedin.com/company/auto-loops'
    );
    expect(screen.getByTestId('footer-email-link')).toHaveAttribute(
      'href',
      'mailto:anirudh@autoloops.ai'
    );
    expect(screen.getByLabelText('Visit Autoloops on LinkedIn')).toBeInTheDocument();
    expect(screen.getByLabelText('Contact Autoloops via email')).toBeInTheDocument();
  });

  it('shows the current year in the copyright line', () => {
    jest.useFakeTimers().setSystemTime(new Date('2031-06-15T00:00:00Z'));
    renderFooter();

    expect(screen.getByText(/© 2031 Autoloops/)).toBeInTheDocument();
    jest.useRealTimers();
  });
});
