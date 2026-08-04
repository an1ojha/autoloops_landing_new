import React from 'react';
import { render, screen } from '@testing-library/react';
import UseCasesSection from './UseCasesSection';

describe('UseCasesSection', () => {
  it('renders the anchor target used by the nav', () => {
    const { container } = render(<UseCasesSection />);
    expect(container.querySelector('#use-cases')).toBeInTheDocument();
  });

  it('renders all four capability columns with their claims', () => {
    render(<UseCasesSection />);

    [
      ['/01', 'memory', 'Knows you across sessions.'],
      ['/02', 'skills', 'Procedures it learned by doing.'],
      ['/03', 'scheduling', 'Self-fires.'],
      ['/04', 'integrations', 'One routed connection.'],
    ].forEach(([num, eyebrow, claim]) => {
      expect(screen.getByText(num)).toBeInTheDocument();
      expect(screen.getByText(eyebrow)).toBeInTheDocument();
      expect(screen.getByText(claim)).toBeInTheDocument();
    });
  });

  it('renders the examples for a column', () => {
    render(<UseCasesSection />);

    expect(screen.getByText('user — timezone, role, style')).toBeInTheDocument();
    expect(screen.getByText('every Mon 9am, run standup')).toBeInTheDocument();
    expect(screen.getByText('swap sources, agent unchanged')).toBeInTheDocument();
  });
});
