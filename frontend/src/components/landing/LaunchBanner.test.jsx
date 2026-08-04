import React from 'react';
import { render, screen } from '@testing-library/react';
import LaunchBanner from './LaunchBanner';

describe('LaunchBanner', () => {
  it('is exposed as a labelled launch announcement region', () => {
    render(<LaunchBanner />);
    expect(screen.getByRole('region', { name: 'Launch announcement' })).toBeInTheDocument();
    expect(screen.getByText('just shipped')).toBeInTheDocument();
  });

  it('links to upskill safely', () => {
    render(<LaunchBanner />);
    const cta = screen.getByRole('link', { name: /visit upskill/i });

    expect(cta).toHaveAttribute('href', 'https://upskill.autoloops.ai');
    expect(cta).toHaveAttribute('target', '_blank');
    expect(cta).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('duplicates the vendor list so the marquee loops seamlessly', () => {
    render(<LaunchBanner />);

    expect(screen.getAllByText('Anthropic')).toHaveLength(2);
    expect(screen.getAllByText('ClickHouse')).toHaveLength(2);
  });
});
