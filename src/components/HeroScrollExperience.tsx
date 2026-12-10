import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronDown, Play, RotateCcw } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import {
  canResumeOnVisibilityReturn,
  computeHeroInitialPhase,
  shouldBeginRevealTransition,
  type HeroPhase,
} from '../utils/heroPlayback';
import {
  PRIMARY_WHATSAPP_NUMBER,
  buildFreeConsultationWhatsAppUrl,
} from '../utils/services';

export function HeroScrollExperience() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const phaseRef = useRef<HeroPhase>('playing');
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [phase, setPhase] = useState<HeroPhase>('playing');
  const consultationWhatsAppHref = buildFreeConsultationWhatsAppUrl(PRIMARY_WHATSAPP_NUMBER);

  const updatePhase = useCallback((next: HeroPhase) => {
    phaseRef.current = next;
    setPhase(next);
  }, []);

  const attemptAutoplay = useCallback(async () => {
    const video = videoRef.current;
    if (!video || phaseRef.current === 'revealed') return;

    const getCurrentPhase = (): HeroPhase => phaseRef.current;

    try {
      video.muted = true;
      video.defaultMuted = true;
      video.playsInline = true;
      const playPromise = video.play();
      if (playPromise !== undefined) {
        await playPromise;
      }
      if (getCurrentPhase() !== 'revealed') {
        updatePhase('playing');
      }
    } catch {
      // iOS Low Power Mode or strict autoplay policy blocked ungesture playback
      if (getCurrentPhase() !== 'revealed') {
        updatePhase('blocked');
      }
    }
  }, [updatePhase]);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const reduced = mediaQuery.matches;
    setPrefersReducedMotion(reduced);

    const initialPhase = computeHeroInitialPhase(reduced);
    updatePhase(initialPhase);

    const video = videoRef.current;
    if (!video) return;

    // Enforce iOS / Safari inline muted playback attributes directly on the DOM node
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.setAttribute('muted', '');
    video.setAttribute('playsinline', '');
    video.setAttribute('webkit-playsinline', 'true');
    video.setAttribute('x-webkit-airplay', 'deny');

    if (reduced) {
      video.pause();
      return;
    }

    if (video.currentTime > 0.1) {
      video.currentTime = 0;
    }

    void attemptAutoplay();

    const handleCanPlay = () => {
      if (phaseRef.current === 'playing' && video.paused && !video.ended) {
        void attemptAutoplay();
      }
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        if (canResumeOnVisibilityReturn(phaseRef.current, video.paused, video.ended)) {
          void attemptAutoplay();
        }
      }
    };

    const handleMotionPreferenceChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
      if (event.matches) {
        video.pause();
        updatePhase('revealed');
      }
    };

    video.addEventListener('canplay', handleCanPlay);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    mediaQuery.addEventListener('change', handleMotionPreferenceChange);

    return () => {
      video.removeEventListener('canplay', handleCanPlay);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      mediaQuery.removeEventListener('change', handleMotionPreferenceChange);
      video.pause();
    };
  }, [attemptAutoplay, updatePhase]);

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video || phaseRef.current !== 'playing') return;
    if (shouldBeginRevealTransition(video.currentTime, video.duration, video.ended)) {
      updatePhase('revealed');
    }
  };

  const handleVideoEnded = () => {
    updatePhase('revealed');
  };

  const handleVideoError = () => {
    updatePhase('revealed');
  };

  const handleManualPlay = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    video.defaultMuted = true;
    if (video.ended || video.currentTime >= (video.duration || 10) - 0.5) {
      video.currentTime = 0;
    }
    updatePhase('playing');
    void attemptAutoplay();
  };

  const handleReplay = () => {
    const video = videoRef.current;
    if (!video) return;
    video.pause();
    video.currentTime = 0;
    updatePhase('playing');
    void attemptAutoplay();
  };

  const isRevealed = phase === 'revealed';
  const isBlocked = phase === 'blocked';

  return (
    <section
      id="home"
      data-testid="hero-autoplay-stage"
      data-hero-phase={phase}
      aria-label="Supercar transformation opening film and CAR EMPIRE brand reveal"
      className="relative z-10 flex w-full h-dvh-screen min-h-[340px] items-center justify-center overflow-hidden bg-[#F8F6F1] dark:bg-[#050506] pt-[calc(4rem+env(safe-area-inset-top))] [@media(min-width:640px)_and_(min-height:540px)]:pt-0 pb-[env(safe-area-inset-bottom)]"
    >
      {/* Full-viewport ambient metallic-gold radial glow placed directly on #home so no scaled sub-box clips a horizontal seam above the logo */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-opacity duration-1000 ease-out ${
          isRevealed ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          background:
            'radial-gradient(circle at 50% 44%, rgba(201,164,92,0.16) 0%, rgba(139,107,50,0.05) 28%, transparent 56%)',
        }}
      />

      {/* Layer 1: Autoplaying Inline Opening Video — transparent outer wrapper + visibility hidden after fade eliminates Light Mode horizontal seams */}
      <div
        aria-hidden={isRevealed}
        className={`absolute inset-0 flex flex-col items-center justify-center bg-transparent px-3 sm:px-6 lg:px-8 pt-16 sm:pt-20 pb-6 transition-[opacity,visibility] duration-1000 ease-out ${
          isRevealed
            ? 'opacity-0 invisible pointer-events-none'
            : 'opacity-100 visible'
        }`}
      >
        {/* Subtle portrait-only studio header framing outside the widescreen video */}
        <div className="sm:hidden mb-4 flex flex-col items-center text-center px-4">
          <p className="text-[10px] font-semibold tracking-[0.32em] text-[#9A742F] dark:text-[#C9A45C]/90 uppercase">
            Dubai Automotive Studio
          </p>
          <div aria-hidden="true" className="gold-hairline mt-2.5 h-px w-28 opacity-75" />
        </div>

        <div
          className={`relative flex w-full max-w-[min(1440px,calc(68dvh*16/9))] sm:max-w-[min(1440px,calc(76dvh*16/9))] aspect-video items-center justify-center overflow-hidden bg-[#050506] ring-1 ring-[#C9A45C]/40 dark:ring-0 shadow-[0_24px_70px_rgba(20,18,14,0.16)] dark:shadow-none transition-transform duration-1000 ease-out ${
            isRevealed ? 'scale-[1.02]' : 'scale-100'
          }`}
        >
          <video
            ref={videoRef}
            data-testid="hero-autoplay-video"
            src="/assets/hero_supercar_clean.mp4"
            poster="/assets/hero_poster.jpg"
            autoPlay={!prefersReducedMotion}
            muted
            playsInline
            preload="auto"
            controls={false}
            disablePictureInPicture
            disableRemotePlayback
            onTimeUpdate={handleTimeUpdate}
            onEnded={handleVideoEnded}
            onError={handleVideoError}
            onContextMenu={(e) => e.preventDefault()}
            className="h-full w-full object-cover scale-[1.02] transform-gpu [backface-visibility:hidden] bg-[#050506] select-none pointer-events-none"
          />

          {/* Edge vignette + inset obsidian mask eliminates any subpixel seam during scale/replay */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 shadow-[inset_0_0_0_2px_#050506]"
            style={{
              background:
                'radial-gradient(ellipse at center, transparent 58%, rgba(5,5,6,0.5) 86%, #050506 100%)',
            }}
          />

          {/* Graceful Fallback when Browser Blocks Autoplay (e.g. iOS Low Power Mode) */}
          {isBlocked && (
            <div
              data-testid="hero-autoplay-fallback"
              className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-3 bg-[#050506]/45 backdrop-blur-[2px] px-4 text-center"
            >
              <button
                type="button"
                onClick={handleManualPlay}
                aria-label="Play CAR EMPIRE supercar transformation opening film"
                className="gold-shimmer-sweep inline-flex min-h-[52px] items-center justify-center gap-3 border border-[#F3DFB1]/90 bg-gradient-to-r from-[#E5C98B] via-[#C9A45C] to-[#D8B56A] px-7 py-3.5 text-xs sm:text-sm font-extrabold tracking-[0.2em] text-[#050506] shadow-[0_12px_36px_rgba(0,0,0,0.75),0_0_28px_rgba(201,164,92,0.42)] transition-transform duration-200 hover:scale-[1.03] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F3DFB1]"
              >
                <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                <span>WATCH STUDIO FILM</span>
              </button>

              <button
                type="button"
                onClick={() => updatePhase('revealed')}
                className="text-[11px] font-semibold tracking-[0.26em] text-[#D8D4CC] uppercase underline-offset-4 hover:text-[#E5C98B] hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] px-3 py-1.5"
              >
                Enter Studio
              </button>
            </div>
          )}
        </div>

        {/* Subtle portrait-only studio tagline & explore cue outside the video frame */}
        <div className="sm:hidden mt-5 flex flex-col items-center text-center px-5">
          <div aria-hidden="true" className="gold-hairline mb-3 h-px w-28 opacity-75" />
          <p className="font-display text-xs font-bold tracking-[0.24em] text-metallic-gold">
            THE ART OF AUTOMOTIVE PERFECTION
          </p>
          <a
            href="#services"
            aria-label="Scroll to CAR EMPIRE services"
            className="mt-4 inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.28em] text-[#9A742F] dark:text-[#C9A45C]/85 uppercase hover:text-[#78561A] dark:hover:text-[#E5C98B] px-3 py-2"
          >
            <span>Explore Studio</span>
            <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Minimal Explore Cue in bottom margin (hidden once Brand Reveal takes over) */}
        <a
          href="#services"
          aria-label="Scroll to CAR EMPIRE services"
          className="hidden sm:inline-flex absolute bottom-4 left-1/2 -translate-x-1/2 flex-col items-center justify-center gap-1 text-center text-[10px] font-semibold tracking-[0.34em] text-[#8E6A26] dark:text-[#C9A45C]/80 uppercase transition-colors hover:text-[#5F4514] dark:hover:text-[#E5C98B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] px-3 py-1"
        >
          <span>Explore Studio</span>
          <ChevronDown className="h-4 w-4 animate-bounce" aria-hidden="true" />
        </a>
      </div>

      {/* Layer 2: CAR EMPIRE Brand Reveal (Smoothly revealed at video end or reduced motion) */}
      <div
        id="brand-reveal"
        data-testid="brand-reveal-layer"
        aria-hidden={!isRevealed}
        className={`relative z-10 flex w-full max-w-5xl flex-col items-center justify-center px-5 py-10 sm:px-6 text-center transition-[opacity,transform] duration-1000 ease-out ${
          isRevealed
            ? 'opacity-100 scale-100 pointer-events-auto'
            : 'opacity-0 scale-[0.97] pointer-events-none'
        }`}
      >
        <BrandLogo
          size="xl"
          glow
          className="mb-5 sm:mb-8 [@media(max-height:480px)]:mb-3 [&_[data-logo-frame]]:max-h-[26dvh] [&_[data-logo-frame]]:max-w-[26dvh] [@media(min-height:560px)]:sm:[&_[data-logo-frame]]:max-h-none [@media(min-height:560px)]:sm:[&_[data-logo-frame]]:max-w-none"
        />

        {/* Subtle reflection line */}
        <div
          aria-hidden="true"
          className="gold-hairline h-px w-44 sm:w-72 mb-5 sm:mb-7 [@media(max-height:480px)]:mb-3 opacity-80"
        />

        <h1 className="font-display text-lg sm:text-3xl lg:text-[40px] [@media(max-height:480px)]:text-xl font-bold tracking-[0.18em] sm:tracking-[0.2em] leading-[1.2] text-metallic-gold text-balance">
          THE ART OF AUTOMOTIVE PERFECTION
        </h1>

        <p className="mt-3 sm:mt-4 [@media(max-height:480px)]:mt-1.5 text-[11px] sm:text-sm font-medium tracking-[0.28em] sm:tracking-[0.32em] text-[#5C5850] dark:text-[#A8A49B] uppercase">
          Dubai · United Arab Emirates
        </p>

        <div className="mt-6 sm:mt-9 [@media(max-height:480px)]:mt-4 flex w-full max-w-full flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
          <a
            href={consultationWhatsAppHref}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="hero-free-consultation-cta"
            aria-label="Free Consultation Now on WhatsApp — +971 50 367 1992"
            className="animate-luxury-float gold-shimmer-sweep inline-flex min-h-[48px] sm:min-h-[52px] max-w-full flex-wrap items-center justify-center gap-x-2.5 gap-y-0.5 sm:gap-3 border border-[#9E7832]/75 dark:border-[#F3DFB1]/90 bg-gradient-to-r from-[#E5C98B] via-[#C9A45C] to-[#D8B56A] px-5 sm:px-8 py-3 sm:py-4 text-[11px] sm:text-sm font-extrabold tracking-[0.12em] sm:tracking-[0.18em] text-[#050506] shadow-[0_12px_32px_rgba(166,127,54,0.3)] dark:shadow-[0_12px_36px_rgba(201,164,92,0.38)] transition-all duration-200 hover:-translate-y-1 hover:brightness-105 dark:hover:brightness-110 hover:shadow-[0_16px_40px_rgba(166,127,54,0.42)] dark:hover:shadow-[0_16px_44px_rgba(229,201,139,0.5)] sm:whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] dark:focus-visible:ring-[#F3DFB1]"
          >
            <span>FREE CONSULTATION NOW</span>
            <span className="font-mono-tabular font-extrabold sm:border-l sm:border-[#050506]/25 sm:pl-3">
              +971 50 367 1992
            </span>
          </a>

          <div className="flex items-center gap-3">
            <a
              href="#services"
              className="inline-flex min-h-[46px] sm:min-h-[52px] items-center justify-center gap-2 border border-[#B58E43]/55 dark:border-[#C9A45C]/35 bg-white/90 dark:bg-[#050506]/90 px-5 sm:px-6 py-3 text-xs font-semibold tracking-[0.22em] text-[#1D1B18] dark:text-[#D8D4CC] shadow-[0_4px_14px_rgba(20,18,14,0.06)] dark:shadow-none transition-all duration-200 hover:-translate-y-0.5 hover:border-[#9A742F] dark:hover:border-[#C9A45C] hover:text-[#9A742F] dark:hover:text-[#E5C98B] whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C]"
            >
              <span>EXPLORE SERVICES</span>
              <ChevronDown className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={handleReplay}
              aria-label="Replay opening film"
              title="Replay opening film"
              className="inline-flex min-h-[46px] sm:min-h-[52px] items-center justify-center gap-2 border border-black/12 dark:border-white/15 bg-white/85 dark:bg-[#0A0A0D]/90 px-4 py-3 text-[11px] font-semibold tracking-[0.2em] text-[#524F48] dark:text-[#A8A49B] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B58E43] dark:hover:border-[#C9A45C]/60 hover:text-[#9A742F] dark:hover:text-[#E5C98B] whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden md:inline">REPLAY</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
