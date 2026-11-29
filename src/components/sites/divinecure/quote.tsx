"use client";

import { cn } from "@/lib/utils";

export const QUOTE_EVENT = "divinecure:quote";

/** Asks the contact form to prefill a requirement and scroll into view. */
export function requestQuote(product?: string) {
  window.dispatchEvent(new CustomEvent<string>(QUOTE_EVENT, { detail: product ?? "" }));
}

export function QuoteButton({
  product,
  className,
  children = "Get Quote",
}: {
  product?: string;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <button type="button" onClick={() => requestQuote(product)} className={cn("dc-btn", className)}>
      {children}
    </button>
  );
}
