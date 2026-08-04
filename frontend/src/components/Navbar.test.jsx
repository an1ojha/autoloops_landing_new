import React from 'react';
import { act, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Navbar from './Navbar';

const navLabels = ['how it works', 'upskill', 'what they do'];

describe('Navbar', () => {
  afterEach(() => {
    window.scrollY = 0;
  });

  it('renders the desktop nav links and CTA', () => {
    render(<Navbar />);

    navLabels.forEach((label) => {
      expect(screen.getByRole('link', { name: label })).toBeInTheDocument();
    });

    const cta = screen.getByTestId('nav-cta-button');
    expect(cta).toHaveAttribute('href', 'https://agent.autoloops.ai');
    expect(cta).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('starts transparent and gains a background once scrolled past 30px', () => {
    render(<Navbar />);
    const nav = screen.getByRole('navigation');
    expect(nav).toHaveClass('bg-transparent');

    act(() => {
      window.scrollY = 100;
      fireEvent.scroll(window);
    });

    expect(nav).not.toHaveClass('bg-transparent');
  });

  it('stays transparent for a small scroll', () => {
    render(<Navbar />);

    act(() => {
      window.scrollY = 10;
      fireEvent.scroll(window);
    });

    expect(screen.getByRole('navigation')).toHaveClass('bg-transparent');
  });

  it('toggles the mobile menu and reflects it in aria-expanded', async () => {
    const user = userEvent.setup();
    render(<Navbar />);
    const button = screen.getByTestId('mobile-menu-button');

    expect(button).toHaveAttribute('aria-expanded', 'false');
    expect(screen.getAllByRole('link', { name: 'upskill' })).toHaveLength(1);

    await user.click(button);
    expect(button).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getAllByRole('link', { name: 'upskill' })).toHaveLength(2);

    await user.click(button);
    expect(button).toHaveAttribute('aria-expanded', 'false');
    expect(screen.getAllByRole('link', { name: 'upskill' })).toHaveLength(1);
  });

  it('closes the mobile menu when a link is clicked', async () => {
    const user = userEvent.setup();
    render(<Navbar />);

    await user.click(screen.getByTestId('mobile-menu-button'));
    const [, mobileLink] = screen.getAllByRole('link', { name: 'upskill' });
    await user.click(mobileLink);

    expect(screen.getByTestId('mobile-menu-button')).toHaveAttribute('aria-expanded', 'false');
  });

  it('closes the mobile menu when the backdrop is clicked', async () => {
    const user = userEvent.setup();
    const { container } = render(<Navbar />);

    await user.click(screen.getByTestId('mobile-menu-button'));
    const backdrop = container.querySelector('.bg-black\\/50');
    expect(backdrop).toBeInTheDocument();

    await user.click(backdrop);
    expect(screen.getByTestId('mobile-menu-button')).toHaveAttribute('aria-expanded', 'false');
  });

  it('removes the scroll listener on unmount', () => {
    const removeSpy = jest.spyOn(window, 'removeEventListener');
    const { unmount } = render(<Navbar />);
    unmount();

    expect(removeSpy).toHaveBeenCalledWith('scroll', expect.any(Function));
    removeSpy.mockRestore();
  });
});
