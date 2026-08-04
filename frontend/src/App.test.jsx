import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

const setPath = (path) => window.history.pushState({}, '', path);

describe('App routing', () => {
  afterEach(() => setPath('/'));

  it('renders the landing page at the root path', () => {
    setPath('/');
    render(<App />);

    expect(screen.getByTestId('nav-cta-button')).toBeInTheDocument();
    expect(screen.getByRole('main')).toBeInTheDocument();
  });

  it('renders the privacy policy route', () => {
    setPath('/privacy');
    render(<App />);

    expect(screen.getByRole('heading', { name: /privacy policy/i })).toBeInTheDocument();
  });

  it('renders the terms of service route', () => {
    setPath('/terms');
    render(<App />);

    expect(screen.getByRole('heading', { name: /terms of service/i })).toBeInTheDocument();
  });
});
