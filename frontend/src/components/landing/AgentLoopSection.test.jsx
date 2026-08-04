import React from 'react';
import { render, screen } from '@testing-library/react';
import AgentLoopSection from './AgentLoopSection';

describe('AgentLoopSection', () => {
  it('renders the anchor target used by the nav', () => {
    const { container } = render(<AgentLoopSection />);
    expect(container.querySelector('#how-it-works')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('the loop that closes itself.');
  });

  it('renders the three numbered loop steps', () => {
    render(<AgentLoopSection />);

    [
      ['01', 'use'],
      ['02', 'learn'],
      ['03', 'improve'],
    ].forEach(([num, label]) => {
      expect(screen.getByText(num)).toBeInTheDocument();
      expect(screen.getByText(label)).toBeInTheDocument();
    });

    expect(screen.getByText(/Auto-write at ≥0.95/)).toBeInTheDocument();
  });

  it('renders the mechanism stats', () => {
    render(<AgentLoopSection />);

    expect(screen.getByText('auto-write confidence')).toBeInTheDocument();
    expect(screen.getByText('0.7–0.95')).toBeInTheDocument();
    expect(screen.getByText('retraining required')).toBeInTheDocument();
  });
});
