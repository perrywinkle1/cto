import React from 'react';

export type VisuallyHiddenProps = React.HTMLAttributes<HTMLSpanElement> & {
  as?: keyof JSX.IntrinsicElements;
};

/**
 * Hides content visually but keeps it accessible to screen readers.
 */
export function VisuallyHidden({ as: Comp = 'span', className = '', children, ...rest }: VisuallyHiddenProps) {
  const classes = ['sr-only', className].filter(Boolean).join(' ');
  return (
    // @ts-expect-error - allow dynamic element type
    <Comp className={classes} {...rest}>
      {children}
    </Comp>
  );
}

export default VisuallyHidden;
