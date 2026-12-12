import { ViewTransition, type ReactNode } from "react";

// Wraps each page so a route change fades the old page up and out and settles the
// new one in (styles in globals.css). The first load and unsupported browsers
// simply show the page.
export default function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition update="page" default="none">
      {children}
    </ViewTransition>
  );
}
