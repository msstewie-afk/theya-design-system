import * as React from 'react';

const RESERVE =
  "inline-flex flex-col after:invisible after:h-0 after:overflow-hidden after:font-semibold after:select-none after:content-[attr(data-text)_/_'']";

/**
 * Text children get a hidden semibold copy (a ::after with empty alt text, so
 * it is neither in the DOM nor in the accessible name): the label is as wide
 * as its bold self from the start, so turning on doesn't shift the row.
 */
export function reserveBoldWidth(children: React.ReactNode, asChild?: boolean): React.ReactNode {
  if (asChild) return children;
  return React.Children.map(children, (child) =>
    typeof child === 'string' || typeof child === 'number' ? (
      <span data-text={String(child)} className={RESERVE}>
        {child}
      </span>
    ) : (
      child
    ),
  );
}
