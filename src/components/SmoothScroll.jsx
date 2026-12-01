import { useEffect } from 'react';

function hasScrollableParent(target, deltaY) {
  let node = target instanceof Element ? target : null;
  while (node && node !== document.documentElement) {
    if (
      node.hasAttribute('data-lenis-prevent') ||
      node.hasAttribute('data-lenis-prevent-wheel')
    ) {
      return true;
    }
    const style = window.getComputedStyle(node);
    const overflowY = style.overflowY;
    if (overflowY === 'auto' || overflowY === 'scroll') {
      const canScrollDown = deltaY > 0 && node.scrollTop + node.clientHeight < node.scrollHeight - 1;
      const canScrollUp = deltaY < 0 && node.scrollTop > 0;
      if (canScrollDown || canScrollUp) {
        return true;
      }
    }
    node = node.parentElement;
  }
  return false;
}

export default function SmoothScroll({ intensity = 60 }) {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const isTouchPrimary = window.matchMedia('(pointer: coarse)').matches;
    const root = document.documentElement;
    if (!isTouchPrimary) {
      root.classList.add('lenis', 'lenis-smooth');
    }

    // Frame-rate-independent damping factor; higher intensity = slightly softer glide without multi-second lag
    const lambda = Math.max(5.5, Math.min(14, 12 - (intensity || 60) * 0.05));

    let animatedScroll = window.scrollY;
    let targetScroll = window.scrollY;
    let isAnimating = false;
    let rafId = 0;
    let lastTime = performance.now();
    let preventNextNative = false;

    const getMaxScroll = () =>
      Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    const clamp = (v) => Math.max(0, Math.min(getMaxScroll(), v));

    const stopAnimation = () => {
      isAnimating = false;
    };

    const syncToNative = () => {
      stopAnimation();
      animatedScroll = window.scrollY;
      targetScroll = window.scrollY;
    };

    const scrollToTarget = (nextTarget, immediate = false) => {
      const clamped = clamp(nextTarget);
      if (immediate) {
        stopAnimation();
        animatedScroll = clamped;
        targetScroll = clamped;
        preventNextNative = true;
        window.scrollTo(0, clamped);
        return;
      }
      if (!isAnimating) {
        animatedScroll = window.scrollY;
        lastTime = performance.now();
      }
      targetScroll = clamped;
      isAnimating = true;
    };

    const onWheel = (e) => {
      if (isTouchPrimary) return;
      if (e.ctrlKey || e.deltaY === 0) return;
      if (root.style.overflow === 'hidden') return;
      if (hasScrollableParent(e.target, e.deltaY)) return;

      e.preventDefault();
      let delta = e.deltaY;
      if (e.deltaMode === 1) delta *= 33;
      else if (e.deltaMode === 2) delta *= window.innerHeight;

      scrollToTarget(targetScroll + delta, false);
    };

    const onNativeScroll = () => {
      if (preventNextNative) {
        preventNextNative = false;
        return;
      }
      // User scrolled natively (touch swipe, scrollbar drag, find-in-page, etc.)
      syncToNative();
    };

    const onTouchStart = () => {
      syncToNative();
    };

    const onMouseDown = (e) => {
      if (e.button !== 0) return;
      if (e.clientX >= root.clientWidth && root.clientWidth < window.innerWidth) {
        syncToNative();
      }
    };

    const onKeyDown = (e) => {
      if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(e.key)) {
        syncToNative();
      }
    };

    const onAnchorClick = (e) => {
      const anchor = e.target instanceof Element ? e.target.closest('a[href*="#"]') : null;
      if (!anchor) return;
      const href = anchor.getAttribute('href') || '';
      if (!href.startsWith('#') && !href.startsWith(`${window.location.pathname}#`)) return;
      const hash = `#${href.split('#').pop()}`;
      if (hash.length <= 1) return;
      try {
        const el = document.querySelector(hash);
        if (el) {
          e.preventDefault();
          const margin = parseInt(window.getComputedStyle(el).scrollMarginTop, 10) || 0;
          const top = el.getBoundingClientRect().top + window.scrollY - margin;
          if (isTouchPrimary) {
            window.scrollTo({ top: clamp(top), behavior: 'smooth' });
          } else {
            scrollToTarget(top, false);
          }
        }
      } catch {
        // Ignore invalid selector
      }
    };

    const raf = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (isAnimating) {
        const alpha = 1 - Math.exp(-lambda * dt);
        const next = animatedScroll + (targetScroll - animatedScroll) * alpha;
        animatedScroll = next;

        if (Math.abs(targetScroll - next) < 0.5) {
          animatedScroll = targetScroll;
          preventNextNative = true;
          window.scrollTo(0, targetScroll);
          stopAnimation();
        } else {
          preventNextNative = true;
          window.scrollTo(0, next);
        }
      }
      rafId = requestAnimationFrame(raf);
    };

    rafId = requestAnimationFrame(raf);
    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchStart, { passive: true });
    window.addEventListener('scroll', onNativeScroll, { passive: true });
    window.addEventListener('mousedown', onMouseDown, true);
    window.addEventListener('keydown', onKeyDown, { passive: true });
    document.addEventListener('click', onAnchorClick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchStart);
      window.removeEventListener('scroll', onNativeScroll);
      window.removeEventListener('mousedown', onMouseDown, true);
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('click', onAnchorClick);
      root.classList.remove('lenis', 'lenis-smooth');
    };
  }, [intensity]);

  return null;
}
