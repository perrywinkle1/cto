'use client';

import React from 'react';

export type SkipLinkProps = {
  targetId?: string;
  label?: string;
  className?: string;
};

/**
 * A skip link that moves focus to the main content area.
 */
export function SkipLink({ targetId = 'main-content', label = 'Skip to main content', className = '' }: SkipLinkProps) {
  const onActivate = React.useCallback(
    (e: React.MouseEvent<HTMLAnchorElement> | React.KeyboardEvent<HTMLAnchorElement>) => {
      const el = document.getElementById(targetId);
      if (el) {
        // Ensure target can receive focus
        const prevTabIndex = (el as HTMLElement).getAttribute('tabindex');
        (el as HTMLElement).setAttribute('tabindex', '-1');
        (el as HTMLElement).focus();
        // Restore any previous tabindex after a tick
        setTimeout(() => {
          if (prevTabIndex === null) {
            (el as HTMLElement).removeAttribute('tabindex');
          } else {
            (el as HTMLElement).setAttribute('tabindex', prevTabIndex);
          }
        }, 0);
      }
    },
    [targetId]
  );

  return (
    <a
      href={`#${targetId}`}
      className={[
        'skip-link',
        'focus:outline-none focus-visible:outline-2 focus-visible:outline-dashed focus-visible:outline-offset-2',
        className,
      ].join(' ')}
      onClick={onActivate}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') onActivate(e);
      }}
    >
      {label}
    </a>
  );
}

export default SkipLink;
