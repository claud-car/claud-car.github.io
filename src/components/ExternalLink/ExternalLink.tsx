import type { ComponentPropsWithoutRef } from 'react';

interface ExternalLinkProps extends Omit<ComponentPropsWithoutRef<'a'>, 'target' | 'rel'> {
  href: string;
  /** Screen-reader hint that the link opens a new tab, in the page language. */
  newTabLabel: string;
}

export function ExternalLink({ children, newTabLabel, ...props }: ExternalLinkProps) {
  return (
    <a {...props} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="visually-hidden"> ({newTabLabel})</span>
    </a>
  );
}
