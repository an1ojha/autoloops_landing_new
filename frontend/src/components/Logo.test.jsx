import React from 'react';
import { render, screen } from '@testing-library/react';
import Logo, { LogoMark } from './Logo';

describe('Logo', () => {
  it('renders the wordmark by default', () => {
    render(<Logo />);
    expect(screen.getByText('autoloops')).toBeInTheDocument();
  });

  it('hides the wordmark when disabled', () => {
    render(<Logo wordmark={false} />);
    expect(screen.queryByText('autoloops')).not.toBeInTheDocument();
  });

  it('applies the given size to the mark and merges the class name', () => {
    const { container } = render(<Logo className="custom-class" size={40} />);
    const svg = container.querySelector('svg');

    expect(container.firstChild).toHaveClass('custom-class');
    expect(svg).toHaveAttribute('width', '40');
    expect(svg).toHaveAttribute('height', '40');
  });

  it('hides the decorative mark from assistive technology', () => {
    const { container } = render(<LogoMark />);
    const svg = container.querySelector('svg');

    expect(svg).toHaveAttribute('aria-hidden', 'true');
    expect(svg).toHaveAttribute('width', '24');
  });
});
