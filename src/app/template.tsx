import type { ReactNode } from "react";

/**
 * Route transition wrapper.
 * `template.tsx` remounts on every navigation, so the CSS `page-enter`
 * animation replays on each new page — pure CSS so the very first paint
 * is animated too (no waiting for hydration), and the reduced-motion
 * block in globals.css disables it for users who opt out.
 */
export default function Template({ children }: { children: ReactNode }) {
  return <div className="page-enter">{children}</div>;
}
