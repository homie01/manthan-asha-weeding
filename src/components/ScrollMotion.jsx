import { useEffect, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

/**
 * Matches Framer's `__framer__parallaxTransformEnabled` + `__framer__speed`:
 * y = -scrollY * (speed / 100 - 1)
 */
export function ParallaxLayer({ speed = 100, className = '', style, children }) {
  const shouldReduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const factor = speed / 100 - 1;
  const y = useTransform(scrollY, (latest) =>
    shouldReduceMotion || factor === 0 ? 0 : -latest * factor
  );

  return (
    <motion.div
      style={{ ...style, y }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}

/**
 * Matches Framer's `__framer__transformTrigger: "onScrollTarget"` using a target ref
 * (e.g. `Ignore Opening Hero Banner`) to interpolate opacity, rotate, and scale as the user scrolls past it.
 */
export function ScrollTargetTransform({
  targetRef,
  toOpacity = 1,
  toRotate = 0,
  toScale = 1,
  className = '',
  style,
  children,
}) {
  const shouldReduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const [range, setRange] = useState([0, 600]);

  useEffect(() => {
    const measure = () => {
      const el = targetRef?.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const top = Math.max(0, rect.top + window.scrollY);
      const height = Math.max(100, rect.height);
      setRange([top, top + height]);
    };

    measure();
    const rafId = requestAnimationFrame(measure);
    document.fonts?.ready?.then(measure).catch(() => {});
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null;
    if (ro && targetRef?.current) ro.observe(targetRef.current);
    window.addEventListener('resize', measure);
    return () => {
      cancelAnimationFrame(rafId);
      ro?.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [targetRef]);

  const opacity = useTransform(scrollY, range, shouldReduceMotion ? [1, 1] : [1, toOpacity], {
    clamp: true,
  });
  const rotate = useTransform(scrollY, range, shouldReduceMotion ? [0, 0] : [0, toRotate], {
    clamp: true,
  });
  const scale = useTransform(scrollY, range, shouldReduceMotion ? [1, 1] : [1, toScale], {
    clamp: true,
  });

  return (
    <motion.div
      style={{ ...style, opacity, rotate, scale }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}
