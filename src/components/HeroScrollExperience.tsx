import { useEffect, useRef } from 'react';
import { ChevronDown } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import {
  computeScrollProgress,
  computeTransitionState,
  mapProgressToVideoTime,
  stepDampedProgress,
} from '../utils/scrollSync';

export function HeroScrollExperience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const videoLayerRef = useRef<HTMLDivElement>(null);
  const revealLayerRef = useRef<HTMLDivElement>(null);
  const scrollCueRef = useRef<HTMLDivElement>(null);

  const targetProgressRef = useRef(0);
  const currentProgressRef = useRef(0);
  const isSeekingRef = useRef(false);
  const pendingTimeRef = useRef<number | null>(null);
  const lastAssignedTimeRef = useRef(-1);

  useEffect(() => {
    const video = videoRef.current;
    const container = containerRef.current;
    if (!video || !container) return;

    // Guarantee video never auto-plays independently of scroll
    video.pause();

    const seekVideoTo = (targetTime: number) => {
      if (video.readyState < 1 || !Number.isFinite(video.duration) || video.duration <= 0) {
        return;
      }
      const clamped = Math.min(Math.max(targetTime, 0), video.duration);
      if (Math.abs(clamped - lastAssignedTimeRef.current) < 0.008) {
        return;
      }
      if (isSeekingRef.current) {
        pendingTimeRef.current = clamped;
        return;
      }
      isSeekingRef.current = true;
      lastAssignedTimeRef.current = clamped;
      video.currentTime = clamped;
    };

    const handleLoadedMetadata = () => {
      video.pause();
      // Prime frame zero cleanly
      if (video.duration > 0) {
        video.currentTime = 0.001;
      }
    };

    const handleSeeked = () => {
      isSeekingRef.current = false;
      if (pendingTimeRef.current !== null) {
        const nextTime = pendingTimeRef.current;
        pendingTimeRef.current = null;
        if (Math.abs(nextTime - lastAssignedTimeRef.current) >= 0.008) {
          seekVideoTo(nextTime);
        }
      }
    };

    video.addEventListener('loadedmetadata', handleLoadedMetadata);
    video.addEventListener('seeked', handleSeeked);

    if (video.readyState >= 1) {
      handleLoadedMetadata();
    }

    const updateTargetFromScroll = () => {
      const rect = container.getBoundingClientRect();
      targetProgressRef.current = computeScrollProgress(
        rect.top,
        rect.height,
        window.innerHeight
      );
    };

    updateTargetFromScroll();
    window.addEventListener('scroll', updateTargetFromScroll, { passive: true });
    window.addEventListener('resize', updateTargetFromScroll, { passive: true });

    let rafId = 0;
    let lastTimestamp = performance.now();
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const tick = (now: number) => {
      const deltaSeconds = (now - lastTimestamp) / 1000;
      lastTimestamp = now;

      const target = targetProgressRef.current;
      const nextProgress = prefersReducedMotion
        ? target
        : stepDampedProgress(currentProgressRef.current, target, deltaSeconds, 16);

      currentProgressRef.current = nextProgress;

      if (Number.isFinite(video.duration) && video.duration > 0) {
        const targetTime = mapProgressToVideoTime(nextProgress, video.duration);
        seekVideoTo(targetTime);
      }

      const {
        videoOpacity,
        videoScale,
        revealOpacity,
        revealScale,
        scrollCueOpacity,
      } = computeTransitionState(nextProgress);

      if (videoLayerRef.current) {
        videoLayerRef.current.style.opacity = videoOpacity.toFixed(4);
        videoLayerRef.current.style.transform = `scale(${videoScale.toFixed(4)})`;
      }

      if (revealLayerRef.current) {
        revealLayerRef.current.style.opacity = revealOpacity.toFixed(4);
        revealLayerRef.current.style.transform = `scale(${revealScale.toFixed(4)})`;
        revealLayerRef.current.style.pointerEvents = revealOpacity > 0.5 ? 'auto' : 'none';
      }

      if (scrollCueRef.current) {
        scrollCueRef.current.style.opacity = scrollCueOpacity.toFixed(4);
      }

      container.dataset.scrollProgress = nextProgress.toFixed(3);

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', updateTargetFromScroll);
      window.removeEventListener('resize', updateTargetFromScroll);
      video.removeEventListener('loadedmetadata', handleLoadedMetadata);
      video.removeEventListener('seeked', handleSeeked);
    };
  }, []);

  return (
    <section
      id="home"
      ref={containerRef}
      data-testid="hero-scroll-stage"
      data-scroll-progress="0.000"
      aria-label="Supercar transformation scroll experience and CAR EMPIRE brand reveal"
      className="relative z-10 h-[320vh] w-full bg-[#050506]"
    >
      <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden bg-[#050506]">
        {/* Layer 1: Scroll-Controlled Video (No controls, no autoplay, no text overlay) */}
        <div
          ref={videoLayerRef}
          className="absolute inset-0 flex items-center justify-center bg-[#050506] will-change-[transform,opacity]"
        >
          <div className="relative flex w-full max-w-[1600px] items-center justify-center px-0 sm:px-4">
            <video
              ref={videoRef}
              data-testid="hero-scroll-video"
              src="/assets/hero_supercar_clean.mp4"
              preload="auto"
              muted
              playsInline
              disablePictureInPicture
              controls={false}
              onContextMenu={(e) => e.preventDefault()}
              className="aspect-video w-full max-h-[84vh] object-contain bg-[#050506] select-none pointer-events-none"
            />
            {/* Edge vignette so video black melts into #050506 */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(ellipse at center, transparent 58%, rgba(5,5,6,0.55) 84%, #050506 100%)',
              }}
            />
          </div>
        </div>

        {/* Minimal scroll hint strictly in bottom margin below video frame */}
        <div
          ref={scrollCueRef}
          aria-hidden="true"
          className="pointer-events-none absolute bottom-5 inset-x-0 flex flex-col items-center justify-center gap-1.5 text-center transition-opacity"
        >
          <span className="text-[10px] font-semibold tracking-[0.34em] text-[#C9A45C]/80 uppercase">
            Scroll to Unveil
          </span>
          <ChevronDown className="h-4 w-4 text-[#C9A45C]/70 animate-bounce" />
        </div>

        {/* Layer 2: CAR EMPIRE Brand Reveal */}
        <div
          id="brand-reveal"
          ref={revealLayerRef}
          data-testid="brand-reveal-layer"
          style={{ opacity: 0, pointerEvents: 'none' }}
          className="relative z-10 flex w-full max-w-5xl flex-col items-center justify-center px-6 text-center will-change-[transform,opacity]"
        >
          {/* Ambient metallic-gold radial spotlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[380px] w-[380px] sm:h-[520px] sm:w-[520px] rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(201,164,92,0.16) 0%, rgba(139,107,50,0.06) 42%, transparent 72%)',
            }}
          />

          <BrandLogo size="xl" glow className="mb-8" />

          {/* Subtle reflection line */}
          <div aria-hidden="true" className="gold-hairline h-px w-48 sm:w-72 mb-7 opacity-80" />

          <h1 className="font-display text-xl sm:text-3xl lg:text-4xl font-bold tracking-[0.2em] text-metallic-gold text-balance">
            THE ART OF AUTOMOTIVE PERFECTION
          </h1>

          <p className="mt-4 text-xs sm:text-sm tracking-[0.3em] text-[#9A9892] uppercase">
            Dubai · United Arab Emirates
          </p>

          <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#contact"
              className="animate-luxury-float gold-shimmer-sweep inline-flex min-h-[52px] items-center justify-center gap-3 border border-[#F3DFB1]/90 bg-gradient-to-r from-[#E5C98B] via-[#C9A45C] to-[#D8B56A] px-8 py-4 text-xs sm:text-sm font-extrabold tracking-[0.18em] text-[#050506] shadow-[0_12px_36px_rgba(201,164,92,0.38)] transition-all duration-200 hover:-translate-y-1 hover:brightness-110 hover:shadow-[0_16px_44px_rgba(229,201,139,0.5)] whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F3DFB1]"
            >
              <span>FREE CONSULTATION NOW</span>
              <span className="font-mono-tabular font-extrabold border-l border-[#050506]/25 pl-3">
                +971 50 367 1992
              </span>
            </a>

            <a
              href="#services"
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 border border-[#C9A45C]/35 bg-[#050506]/90 px-6 py-3.5 text-xs font-semibold tracking-[0.22em] text-[#D8D4CC] transition-all duration-200 hover:border-[#C9A45C] hover:text-[#E5C98B] whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C]"
            >
              <span>EXPLORE SERVICES</span>
              <ChevronDown className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
