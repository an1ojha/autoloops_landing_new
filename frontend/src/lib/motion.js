/**
 * Shared framer-motion presets for the landing page sections.
 * Each helper returns the props spread onto a `motion.*` element.
 */

export const revealUp = (distance = 16, { duration = 0.6, delay = 0, amount = 0.4 } = {}) => ({
  initial: { opacity: 0, y: distance },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount },
  transition: { duration, delay },
});

export const revealFade = ({ duration = 0.6, delay = 0, amount = 0.4 } = {}) => ({
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true, amount },
  transition: { duration, delay },
});

export const enterUp = (distance = 16, { duration = 0.6, delay = 0 } = {}) => ({
  initial: { opacity: 0, y: distance },
  animate: { opacity: 1, y: 0 },
  transition: { duration, delay },
});
