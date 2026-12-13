import { useEffect, useState, type ReactNode } from 'react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';

export interface BlurFadeProps {
  delay?: number;
  yOffset?: number;
  className?: string;
  children: ReactNode;
}

function detectReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function BlurFade({
  delay = 0,
  yOffset = 6,
  className,
  children,
}: BlurFadeProps) {
  const [prefersReducedMotion, setPrefersReducedMotion] =
    useState<boolean>(detectReducedMotion);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) {
      return;
    }
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (event: MediaQueryListEvent) =>
      setPrefersReducedMotion(event.matches);
    media.addEventListener?.('change', onChange);
    return () => {
      media.removeEventListener?.('change', onChange);
    };
  }, []);

  if (prefersReducedMotion) {
    return (
      <div data-blur-delay={delay} className={cn(className)}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      data-blur-delay={delay}
      initial={{ opacity: 0, y: yOffset, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{
        delay,
        duration: 0.4,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
