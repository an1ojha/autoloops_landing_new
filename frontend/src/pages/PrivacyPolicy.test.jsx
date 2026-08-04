import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import PrivacyPolicy from './PrivacyPolicy';

describe('PrivacyPolicy', () => {
  beforeEach(() =>
    render(
      <MemoryRouter>
        <PrivacyPolicy />
      </MemoryRouter>
    )
  );

  it('renders the page heading', () => {
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('privacy policy.');
  });

  it('renders every numbered section label', () => {
    [
      '01 — Workspace data',
      '02 — Conversation history & memory',
      '03 — Tool & integration data',
      '04 — Model providers',
      '05 — upskill (the public registry)',
      "06 — What we don't do",
      '07 — Your controls',
      '08 — Contact',
    ].forEach((label) => {
      expect(screen.getByText(label)).toBeInTheDocument();
    });
  });

  it('renders the chrome shared with the landing page', () => {
    expect(screen.getByTestId('nav-cta-button')).toBeInTheDocument();
    expect(screen.getByTestId('footer-email-link')).toBeInTheDocument();
  });
});
