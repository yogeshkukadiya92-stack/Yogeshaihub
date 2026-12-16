import { motion as Motion, useReducedMotion } from 'framer-motion';

export default function Reveal({ children }) {
  const reducedMotion = useReducedMotion();
  return <Motion.div
    initial={reducedMotion ? false : { opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.08 }}
    transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
  >{children}</Motion.div>;
}
