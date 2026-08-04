import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import TermsOfService from './TermsOfService';

describe('TermsOfService', () => {
  beforeEach(() =>
    render(
      <MemoryRouter>
        <TermsOfService />
      </MemoryRouter>
    )
  );

  it('renders the page heading', () => {
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('terms of service.');
  });

  it('renders all ten numbered section labels', () => {
    [
      '01 — What we provide',
      '02 — Your account',
      '03 — What the agent does',
      '04 — Acceptable use',
      '05 — Your content',
      '06 — Service availability',
      '07 — Limitation of liability',
      '08 — Termination',
      '09 — Changes',
      '10 — Contact',
    ].forEach((label) => {
      expect(screen.getByText(label)).toBeInTheDocument();
    });
  });

  it('renders bullet lists inside sections', () => {
    expect(
      screen.getByText("You're responsible for keeping your credentials safe.")
    ).toBeInTheDocument();
    expect(screen.getByText('Send spam, phishing, or malware.')).toBeInTheDocument();
  });

  it('links the legal contact address', () => {
    expect(screen.getByRole('link', { name: 'legal@autoloops.ai' })).toHaveAttribute(
      'href',
      'mailto:legal@autoloops.ai'
    );
  });
});
