import React from 'react';
import { render, screen } from '@testing-library/react';
import HeroAgents from './HeroAgents';

describe('HeroAgents', () => {
  beforeEach(() => render(<HeroAgents />));

  it('renders the headline', () => {
    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading).toHaveTextContent(/agents that/);
    expect(heading).toHaveTextContent(/compound\./);
  });

  it('points the CTAs at the agent app and the how-it-works anchor', () => {
    const primary = screen.getByTestId('hero-primary-cta');
    expect(primary).toHaveAttribute('href', 'https://agent.autoloops.ai');
    expect(primary).toHaveAttribute('rel', 'noopener noreferrer');
    expect(screen.getByTestId('hero-secondary-cta')).toHaveAttribute('href', '#how-it-works');
  });

  it('lists every memory entry with its type', () => {
    ['feedback', 'project', 'user'].forEach((type) => {
      expect(screen.getByText(type)).toBeInTheDocument();
    });
    expect(screen.getByText(/Q2 launch is May 15/)).toBeInTheDocument();
    expect(screen.getByText('/memory · 247 entries')).toBeInTheDocument();
  });

  it('lists every authored skill with its cadence', () => {
    expect(screen.getByText('weekly-recap')).toBeInTheDocument();
    expect(screen.getByText('every Mon 9am')).toBeInTheDocument();
    expect(screen.getByText('pr-review')).toBeInTheDocument();
    expect(screen.getByText('12 runs · 0 corrections')).toBeInTheDocument();
    expect(screen.getByText('invoice-triage')).toBeInTheDocument();
    expect(screen.getByText('4 runs this week')).toBeInTheDocument();
  });
});
