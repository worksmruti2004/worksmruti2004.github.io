import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

/** Quiet entrance: opacity only, once. MotionConfig(reducedMotion="user") in main.tsx disables it for reduced-motion users. */
export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.5 }}>
      {children}
    </motion.div>
  );
}
