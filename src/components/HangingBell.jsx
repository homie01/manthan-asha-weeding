import { useEffect, useRef } from 'react';
import { motion, useAnimationFrame, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

const BELL_CHIME_URL = 'https://framerusercontent.com/assets/h45eKdEQgEZsNQLY8z9lrI3tuY.mp3';

export default function HangingBell({
  src,
  className = '',
  delay = 0.7,
  duration = 2,
  swayDelay = 0,
  maxAngle = 18,
  stiffness = 40,
  damping = 6,
  mass = 1.5,
  idleAmplitude = 2.5,
  idlePeriod = 5,
  tapImpulseMs = 180,
  soundCooldown = 500,
  volume = 0.6,
}) {
  const shouldReduceMotion = useReducedMotion();
  const containerRef = useRef(null);
  const inViewRef = useRef(true);
  const audioRef = useRef(null);
  const audioUnlockedRef = useRef(false);
  const lastSoundAtRef = useRef(0);
  const insideProximityRef = useRef(false);
  const tapTimerRef = useRef(null);
  const impulseRef = useRef(0);

  const targetAngle = useMotionValue(0);
  const springRotate = useSpring(targetAngle, { stiffness, damping, mass });

  useAnimationFrame((time) => {
    if (shouldReduceMotion || !inViewRef.current) return;
    const periodMs = Math.max(idlePeriod, 0.5) * 1000;
    const phase = ((time + swayDelay * 1000) % periodMs) / periodMs;
    const idle = Math.sin(phase * Math.PI * 2) * idleAmplitude;
    targetAngle.set(idle + impulseRef.current);
  });

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      inViewRef.current = true;
      return;
    }
    const obs = new IntersectionObserver(
      ([entry]) => {
        inViewRef.current = entry.isIntersecting;
      },
      { rootMargin: '200px' }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const audio = new Audio(BELL_CHIME_URL);
    audio.preload = 'none';
    audioRef.current = audio;

    const unlock = (e) => {
      if ('pointerType' in e && e.pointerType === 'touch') return;
      if (audioUnlockedRef.current || !audioRef.current) return;
      const a = audioRef.current;
      a.muted = true;
      a.play()
        .then(() => {
          a.pause();
          a.currentTime = 0;
          a.muted = false;
          audioUnlockedRef.current = true;
        })
        .catch(() => {
          a.muted = false;
        });
    };

    window.addEventListener('pointerdown', unlock, { passive: true });
    window.addEventListener('keydown', unlock, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
      audioRef.current = null;
    };
  }, []);

  const playChime = () => {
    if (!audioRef.current) return;
    const now = performance.now();
    if (now - lastSoundAtRef.current < soundCooldown) return;
    lastSoundAtRef.current = now;
    try {
      const clone = audioRef.current.cloneNode(true);
      clone.volume = volume;
      clone.play().catch(() => {});
    } catch {
      // Ignore audio errors
    }
  };

  useEffect(() => {
    if (shouldReduceMotion) return;
    const onPointerMove = (e) => {
      if (!inViewRef.current || (e.pointerType && e.pointerType !== 'mouse')) return;
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height * 0.55;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.sqrt(dx * dx + dy * dy);

      // Scales from 57px on 430px mobile proportionally with viewport width
      const vw = document.documentElement.clientWidth || 430;
      const radius = (57 * vw) / 430;

      if (dist < radius) {
        const strength = 1 - dist / radius;
        const dir = dx === 0 ? 0 : dx / Math.abs(dx);
        impulseRef.current = dir * strength * maxAngle;
        if (!insideProximityRef.current) playChime();
        insideProximityRef.current = true;
      } else {
        impulseRef.current = 0;
        insideProximityRef.current = false;
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, [maxAngle, shouldReduceMotion, soundCooldown, volume]);

  useEffect(() => {
    return () => {
      if (tapTimerRef.current) clearTimeout(tapTimerRef.current);
    };
  }, []);

  const handlePointerDown = (e) => {
    const el = containerRef.current;
    if (!el || shouldReduceMotion) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const dx = e.clientX - cx;
    const dir = dx === 0 ? 1 : dx / Math.abs(dx);
    impulseRef.current = dir * maxAngle;
    playChime();
    if (tapTimerRef.current) clearTimeout(tapTimerRef.current);
    tapTimerRef.current = setTimeout(() => {
      impulseRef.current = 0;
    }, tapImpulseMs);
  };

  return (
    <motion.div
      initial={{ opacity: 0.001 }}
      animate={{ opacity: 1 }}
      transition={{ type: 'spring', bounce: 0, delay, duration }}
      className={className}
    >
      <div
        ref={containerRef}
        role="img"
        aria-label="Hanging bell with flowers"
        onPointerDown={handlePointerDown}
        className="w-full h-full flex justify-center items-start cursor-pointer touch-manipulation"
      >
        <motion.div
          style={{ rotate: shouldReduceMotion ? 0 : springRotate }}
          className="w-full h-full origin-top will-change-transform"
        >
          <img
            src={src}
            alt="Hanging bell"
            draggable={false}
            className="w-full h-full object-contain select-none pointer-events-none"
          />
        </motion.div>
      </div>
    </motion.div>
  );
}
