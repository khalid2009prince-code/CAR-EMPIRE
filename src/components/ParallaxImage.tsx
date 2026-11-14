import { useEffect, useRef } from 'react';
import { computeParallaxOffset } from '../utils/scrollSync';

interface ParallaxImageProps {
  src: string;
  alt: string;
  maxShiftPx?: number;
  className?: string;
  imgClassName?: string;
}

export function ParallaxImage({
  src,
  alt,
  maxShiftPx = 28,
  className = '',
  imgClassName = '',
}: ParallaxImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const layer = layerRef.current;
    if (!container || !layer) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      layer.style.transform = 'translate3d(0, 0px, 0)';
      layer.dataset.parallaxOffset = '0';
      return;
    }

    let rafId: number | null = null;

    const updateParallax = () => {
      rafId = null;
      const rect = container.getBoundingClientRect();
      const offset = computeParallaxOffset(
        rect.top,
        rect.height,
        window.innerHeight,
        maxShiftPx
      );
      layer.style.transform = `translate3d(0, ${offset}px, 0)`;
      layer.dataset.parallaxOffset = String(offset);
    };

    const scheduleUpdate = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateParallax);
    };

    updateParallax();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, [maxShiftPx]);

  return (
    <div
      ref={containerRef}
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <div
        ref={layerRef}
        data-parallax-layer="true"
        data-parallax-offset="0"
        className="absolute inset-x-0 -top-[14%] h-[128%] w-full will-change-transform"
      >
        <img
          src={src}
          alt={alt}
          loading="lazy"
          referrerPolicy="no-referrer"
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      </div>
    </div>
  );
}
