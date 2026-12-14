import {type ReactNode, useEffect, useRef, useState} from 'react';
import {motion, useInView, useReducedMotion, useScroll, useTransform} from 'motion/react';

const EDITORIAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface RevealBlockProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function RevealBlock({children, className = '', delay = 0}: RevealBlockProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{opacity: 0, y: 20}}
      whileInView={{opacity: 1, y: 0}}
      viewport={{once: true, amount: 0.18}}
      transition={{duration: 0.6, delay, ease: EDITORIAL_EASE}}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ImageMaskRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function ImageMaskReveal({children, className = '', delay = 0.08}: ImageMaskRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{opacity: 0, clipPath: 'inset(6% 0% 6% 0% round 8px)'}}
      whileInView={{opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 8px)'}}
      viewport={{once: true, amount: 0.2}}
      transition={{duration: 0.75, delay, ease: EDITORIAL_EASE}}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface HeroParallaxProps {
  children: ReactNode;
  className?: string;
}

export function HeroParallax({children, className = ''}: HeroParallaxProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const {scrollYProgress} = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const scale = useTransform(scrollYProgress, [0, 1], [1.02, 1.1]);

  if (prefersReducedMotion) {
    return (
      <div ref={containerRef} className={className}>
        {children}
      </div>
    );
  }

  return (
    <div ref={containerRef} className={`overflow-hidden ${className}`}>
      <motion.div style={{y, scale}} className="h-full w-full will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}

interface AnimatedStatValueProps {
  targetNumber: number;
  prefix?: string;
  suffix?: string;
  format?: 'plain' | 'en-US' | 'en-IN';
  fallbackValue: string;
}

export function AnimatedStatValue({
  targetNumber,
  prefix = '',
  suffix = '',
  format = 'plain',
  fallbackValue,
}: AnimatedStatValueProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, {once: true, amount: 0.4});
  const prefersReducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState<string>(fallbackValue);

  useEffect(() => {
    if (!isInView || prefersReducedMotion) {
      setDisplayValue(fallbackValue);
      return;
    }

    let rafId = 0;
    const duration = 900;
    const startTime = performance.now();

    const formatNum = (val: number) => {
      if (format === 'en-IN') {
        return val.toLocaleString('en-IN');
      }
      if (format === 'en-US') {
        return val.toLocaleString('en-US');
      }
      return String(val);
    };

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(targetNumber * eased);
      setDisplayValue(`${prefix}${formatNum(current)}${suffix}`);

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplayValue(fallbackValue);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, prefersReducedMotion, targetNumber, prefix, suffix, format, fallbackValue]);

  return (
    <span ref={ref} aria-label={fallbackValue}>
      {displayValue}
    </span>
  );
}
