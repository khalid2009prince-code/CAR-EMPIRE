import { useEffect, useRef } from 'react';
import { computePageScrollProgress, stepDampedProgress } from '../utils/scrollSync';

export function ScrollProgressBar() {
  const barRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const currentRef = useRef(0);
  const targetRef = useRef(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let rafId: number | null = null;
    let lastTime = performance.now();

    const applyProgress = (value: number) => {
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${value.toFixed(4)})`;
      }
      if (trackRef.current) {
        const pct = Math.round(value * 100);
        trackRef.current.setAttribute('aria-valuenow', String(pct));
        trackRef.current.dataset.progress = value.toFixed(3);
      }
    };

    const tick = (now: number) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;

      const target = targetRef.current;
      const next = prefersReducedMotion
        ? target
        : stepDampedProgress(currentRef.current, target, dt, 18);

      currentRef.current = next;
      applyProgress(next);

      if (Math.abs(target - next) >= 0.0005) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    const updateTarget = () => {
      const doc = document.documentElement;
      const scrollHeight = Math.max(doc.scrollHeight, document.body.scrollHeight);
      targetRef.current = computePageScrollProgress(
        window.scrollY,
        scrollHeight,
        window.innerHeight
      );

      if (prefersReducedMotion) {
        currentRef.current = targetRef.current;
        applyProgress(currentRef.current);
        return;
      }

      if (rafId === null) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    updateTarget();
    window.addEventListener('scroll', updateTarget, { passive: true });
    window.addEventListener('resize', updateTarget, { passive: true });

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('scroll', updateTarget);
      window.removeEventListener('resize', updateTarget);
    };
  }, []);

  return (
    <div
      ref={trackRef}
      role="progressbar"
      aria-label="Page scroll depth"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={0}
      data-testid="scroll-progress-bar"
      data-progress="0.000"
      className="pointer-events-none fixed top-0 inset-x-0 z-[60] h-[2.5px] bg-transparent"
    >
      <div
        ref={barRef}
        className="h-full w-full origin-left will-change-transform"
        style={{
          transform: 'scaleX(0)',
          background:
            'linear-gradient(90deg, #7A5C28 0%, #C9A45C 38%, #F4E1B6 76%, #D7B46A 100%)',
          boxShadow:
            '0 0 10px rgba(229, 201, 139, 0.55), 0 0 3px rgba(201, 164, 92, 0.85)',
        }}
      />
    </div>
  );
}
