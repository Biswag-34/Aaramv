'use client';

import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { fadeUp, staggerContainer } from '@/lib/animations/motion';

type AnimatedRevealProps = {
  children: ReactNode;
  className?: string;
  stagger?: boolean;
};

export function AnimatedReveal({ children, className = '', stagger = false }: AnimatedRevealProps) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={stagger ? staggerContainer : fadeUp}
    >
      {children}
    </motion.div>
  );
}

export const MotionItem = motion.div;
