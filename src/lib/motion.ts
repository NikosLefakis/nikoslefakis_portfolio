import type { Transition, Variants } from "framer-motion";

/* One motion vocabulary for the whole site.
   Springs are critically damped (bounce 0): they settle without overshoot, start
   from the value on screen, and can be redirected mid-flight. Bounce is reserved
   for motion that carries momentum, which this page does not have. */
const SPRING: Transition = { type: "spring", bounce: 0, duration: 0.55 };

/* Full transform strings, so the animation runs on the compositor under load */
export const reveal: Variants = {
  hidden: { opacity: 0, transform: "translateY(16px)" },
  visible: { opacity: 1, transform: "translateY(0px)", transition: SPRING },
};
