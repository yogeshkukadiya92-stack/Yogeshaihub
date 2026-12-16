import { motion as Motion, useScroll, useSpring, useReducedMotion } from 'framer-motion';

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 160, damping: 30, restDelta: 0.001 });
  const reducedMotion = useReducedMotion();
  return <Motion.div aria-hidden="true" className="scroll-progress" style={{ scaleX: reducedMotion ? scrollYProgress : smoothProgress }} />;
}
