import { MotionConfig } from "framer-motion";
import { ReactNode } from "react";

// Przejścia między stronami robi ClientRouter (View Transitions).
// MotionConfig: wszystkie animacje szanują prefers-reduced-motion.
const PageTransition = ({ children }: { children: ReactNode }) => (
  <MotionConfig reducedMotion="user">
    <div>{children}</div>
  </MotionConfig>
);

export default PageTransition;
