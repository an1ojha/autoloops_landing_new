import React from 'react';
import { render, screen } from '@testing-library/react';
import UpskillSection from './UpskillSection';

describe('UpskillSection', () => {
  it('renders the anchor target used by the nav', () => {
    const { container } = render(<UpskillSection />);
    expect(container.querySelector('#upskill')).toBeInTheDocument();
  });

  it('renders the registry stats', () => {
    render(<UpskillSection />);

    expect(screen.getByText('10,000+')).toBeInTheDocument();
    expect(screen.getByText('skills indexed')).toBeInTheDocument();
    expect(screen.getByText('1024-d')).toBeInTheDocument();
    expect(screen.getByText('open source')).toBeInTheDocument();
  });

  it('numbers the CLI steps in order', () => {
    render(<UpskillSection />);

    expect(screen.getByText('01')).toBeInTheDocument();
    expect(screen.getByText('02')).toBeInTheDocument();
    expect(screen.getByText('03')).toBeInTheDocument();
    expect(screen.getByText('upskill find')).toBeInTheDocument();
    expect(screen.getByText('"reconcile invoices"')).toBeInTheDocument();
  });

  it('renders the three trust tiers', () => {
    render(<UpskillSection />);

    ['verified', 'reviewed', 'community'].forEach((tier) => {
      expect(screen.getByText(tier)).toBeInTheDocument();
    });
  });

  it('links to the registry and its source repository', () => {
    render(<UpskillSection />);

    expect(screen.getByRole('link', { name: /browse upskill/i })).toHaveAttribute(
      'href',
      'https://upskill.autoloops.ai'
    );
    expect(screen.getByRole('link', { name: /view on github/i })).toHaveAttribute(
      'href',
      'https://github.com/autoloops/upskill'
    );
  });
});
