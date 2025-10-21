import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import AccessibleShell from './AccessibleShell';

jest.mock('next/navigation', () => ({
  usePathname: () => '/',
}));

jest.mock('next/link', () => {
  return ({ href, children, ...rest }: any) => <a href={href} {...rest}>{children}</a>;
});

describe('AccessibleShell', () => {
  const navItems = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
  ];

  test('renders landmarks and navigation', () => {
    render(
      <AccessibleShell brand="TestApp" navItems={navItems}>
        <div>Content</div>
      </AccessibleShell>
    );

    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: /primary/i })).toBeInTheDocument();
    expect(screen.getByRole('main')).toBeInTheDocument();
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
  });

  test('marks current page with aria-current and toggles mobile menu via keyboard', () => {
    render(
      <AccessibleShell brand="TestApp" navItems={navItems}>
        <div>Content</div>
      </AccessibleShell>
    );

    const current = screen.getByRole('link', { name: 'Home' });
    expect(current).toHaveAttribute('aria-current', 'page');

    const menuBtn = screen.getByRole('button', { name: /open primary navigation/i });
    expect(menuBtn).toHaveAttribute('aria-expanded', 'false');

    fireEvent.keyDown(menuBtn, { key: 'Enter' });
    expect(menuBtn).toHaveAttribute('aria-expanded', 'true');

    fireEvent.keyDown(menuBtn, { key: ' ' });
    expect(menuBtn).toHaveAttribute('aria-expanded', 'false');
  });

  test('skip link moves focus to main content', () => {
    render(
      <AccessibleShell brand="TestApp" navItems={navItems}>
        <div>Content</div>
      </AccessibleShell>
    );

    const skip = screen.getByRole('link', { name: /skip to main content/i });
    fireEvent.click(skip);

    const main = screen.getByRole('main');
    expect(document.activeElement).toBe(main);
  });

  test('matches snapshot', () => {
    const { container } = render(
      <AccessibleShell brand="TestApp" navItems={navItems}>
        <div>Content</div>
      </AccessibleShell>
    );
    expect(container).toMatchSnapshot();
  });
});
