import React from 'react';
import { render, screen } from '@testing-library/react';
import FinalCTA from './FinalCTA';

describe('FinalCTA', () => {
  beforeEach(() => render(<FinalCTA />));

  it('renders the closing headline', () => {
    const heading = screen.getByRole('heading', { level: 2 });
    expect(heading).toHaveTextContent(/stop hiring agents\./);
    expect(heading).toHaveTextContent(/grow them\./);
  });

  it('renders both CTAs with safe external attributes', () => {
    const primary = screen.getByTestId('final-cta-primary');
    expect(primary).toHaveAttribute('href', 'https://agent.autoloops.ai');
    expect(primary).toHaveAttribute('rel', 'noopener noreferrer');

    const secondary = screen.getByRole('link', { name: /browse upskill/i });
    expect(secondary).toHaveAttribute('href', 'https://upskill.autoloops.ai');
    expect(secondary).toHaveAttribute('rel', 'noopener noreferrer');
  });
});
