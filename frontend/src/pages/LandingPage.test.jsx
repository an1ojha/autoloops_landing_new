import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import LandingPage from './LandingPage';

describe('LandingPage', () => {
  beforeEach(() =>
    render(
      <MemoryRouter>
        <LandingPage />
      </MemoryRouter>
    )
  );

  it('renders the nav, main content and footer', () => {
    expect(screen.getByRole('navigation')).toBeInTheDocument();
    expect(screen.getByRole('main')).toBeInTheDocument();
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
  });

  it('renders every section in order', () => {
    const main = screen.getByRole('main');
    const anchors = ['#how-it-works', '#upskill', '#use-cases'].map((id) => main.querySelector(id));

    expect(screen.getByTestId('hero-primary-cta')).toBeInTheDocument();
    expect(screen.getByRole('region', { name: 'Launch announcement' })).toBeInTheDocument();
    anchors.forEach((section) => expect(section).toBeInTheDocument());
    expect(screen.getByTestId('final-cta-primary')).toBeInTheDocument();
  });
});
