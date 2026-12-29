import { m } from 'framer-motion';
import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { useReducedMotionSafe } from '../lib/useReducedMotionSafe';

export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

function useClientMotionReady() {
  const reduced = useReducedMotionSafe();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return mounted && !reduced;
}

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

/**
 * Smooth scroll-triggered entrance that stays visible in prerendered HTML
 * (no JS required) and respects reduced-motion preferences.
 */
export function Reveal({ children, className = '', delay = 0, y = 24 }: RevealProps) {
  const animate = useClientMotionReady();

  if (!animate) {
    return <div className={className}>{children}</div>;
  }

  return (
    <m.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, delay, ease: EASE_OUT }}
      className={className}
    >
      {children}
    </m.div>
  );
}

interface StaggerItemProps {
  children: ReactNode;
  className?: string;
  index?: number;
  step?: number;
  y?: number;
}

/** Staggered scroll-triggered reveal for grids and card collections. */
export function StaggerItem({ children, className = '', index = 0, step = 0.08, y = 22 }: StaggerItemProps) {
  const animate = useClientMotionReady();

  if (!animate) {
    return <div className={className}>{children}</div>;
  }

  return (
    <m.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.5, delay: index * step, ease: EASE_OUT }}
      className={className}
    >
      {children}
    </m.div>
  );
}
