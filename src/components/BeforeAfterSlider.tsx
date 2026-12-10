import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';
import {
  clampComparisonPercent,
  computeMomentumTargetPercent,
  computePointerPercent,
  getLabelVisibility,
  getSliderSpringConfig,
  stepComparisonByKey,
} from '../utils/beforeAfter';

interface BeforeAfterSliderProps {
  beforeSrc: string;
  afterSrc: string;
  beforeAlt: string;
  afterAlt: string;
  serviceTitle: string;
  initialPosition?: number;
  className?: string;
  afterLabelClassName?: string;
}

interface TouchGestureState {
  pointerId: number;
  pointerType: string;
  startX: number;
  startY: number;
  lastPercent: number;
  lastTimestamp: number;
  velocityPercentPerSec: number;
  mode: 'pending' | 'horizontal' | 'vertical';
}

export function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  beforeAlt,
  afterAlt,
  serviceTitle,
  initialPosition = 50,
  className = '',
  afterLabelClassName = 'right-3',
}: BeforeAfterSliderProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const containerRef = useRef<HTMLDivElement>(null);
  const gestureRef = useRef<TouchGestureState | null>(null);

  const clampedInitial = clampComparisonPercent(initialPosition);
  const [position, setPosition] = useState<number>(clampedInitial);
  const [isDragging, setIsDragging] = useState(false);
  const [isTouchDragging, setIsTouchDragging] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const springConfig = useMemo(
    () => getSliderSpringConfig('touch', prefersReducedMotion),
    [prefersReducedMotion]
  );
  const rawPosition = useMotionValue(clampedInitial);
  const springPosition = useSpring(rawPosition, springConfig);

  const clipPath = useTransform(springPosition, (value) => {
    const safe = clampComparisonPercent(value);
    return `inset(0 ${100 - safe}% 0 0)`;
  });
  const dividerLeft = useTransform(springPosition, (value) => {
    const safe = clampComparisonPercent(value);
    return `${safe}%`;
  });

  useEffect(() => {
    const next = clampComparisonPercent(initialPosition);
    setPosition(next);
    rawPosition.set(next);
    if (prefersReducedMotion) {
      springPosition.jump(next);
    }
  }, [initialPosition, prefersReducedMotion, rawPosition, springPosition]);

  const commitPosition = useCallback(
    (nextPercent: number) => {
      const safe = clampComparisonPercent(nextPercent);
      setPosition(safe);
      rawPosition.set(safe);
      if (prefersReducedMotion) {
        springPosition.jump(safe);
      }
      return safe;
    },
    [prefersReducedMotion, rawPosition, springPosition]
  );

  const computePercentFromClientX = useCallback((clientX: number): number | null => {
    const container = containerRef.current;
    if (!container) return null;
    const rect = container.getBoundingClientRect();
    return computePointerPercent(clientX, rect.left, rect.width);
  }, []);

  const handlePointerDown = (
    event: React.PointerEvent<HTMLDivElement>,
    forceImmediate = false
  ) => {
    if (event.button !== 0 && event.pointerType === 'mouse') return;
    const container = containerRef.current;
    if (!container) return;

    const now = performance.now();
    const isTouch = event.pointerType === 'touch';

    if (isTouch && !forceImmediate) {
      // Defer capture until horizontal drag intent is clear so vertical page scroll stays effortless on iOS/Android
      gestureRef.current = {
        pointerId: event.pointerId,
        pointerType: event.pointerType,
        startX: event.clientX,
        startY: event.clientY,
        lastPercent: position,
        lastTimestamp: now,
        velocityPercentPerSec: 0,
        mode: 'pending',
      };
      return;
    }

    const nextPercent = computePercentFromClientX(event.clientX) ?? position;
    gestureRef.current = {
      pointerId: event.pointerId,
      pointerType: event.pointerType,
      startX: event.clientX,
      startY: event.clientY,
      lastPercent: nextPercent,
      lastTimestamp: now,
      velocityPercentPerSec: 0,
      mode: 'horizontal',
    };
    setIsDragging(true);
    setIsTouchDragging(isTouch);
    try {
      container.setPointerCapture(event.pointerId);
    } catch {
      // Ignore synthetic events without an active pointer
    }
    commitPosition(nextPercent);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const gesture = gestureRef.current;
    if (!gesture || gesture.pointerId !== event.pointerId) return;

    if (gesture.mode === 'vertical') return;

    if (gesture.mode === 'pending') {
      const dx = Math.abs(event.clientX - gesture.startX);
      const dy = Math.abs(event.clientY - gesture.startY);
      if (dx < 6 && dy < 6) return;

      if (dy > dx) {
        gesture.mode = 'vertical';
        return;
      }

      gesture.mode = 'horizontal';
      setIsDragging(true);
      setIsTouchDragging(gesture.pointerType === 'touch');
      try {
        containerRef.current?.setPointerCapture(event.pointerId);
      } catch {
        // Ignore capture failures
      }
    }

    const nextPercent = computePercentFromClientX(event.clientX);
    if (nextPercent === null) return;

    const now = performance.now();
    const dtSeconds = Math.max((now - gesture.lastTimestamp) / 1000, 0.008);
    const instantVelocity = (nextPercent - gesture.lastPercent) / dtSeconds;
    // Smooth velocity sample to avoid touch-digitizer spikes while keeping swipe inertia responsive
    gesture.velocityPercentPerSec =
      gesture.velocityPercentPerSec * 0.45 + instantVelocity * 0.55;
    gesture.lastPercent = nextPercent;
    gesture.lastTimestamp = now;

    commitPosition(nextPercent);
  };

  const finishGesture = (event: React.PointerEvent<HTMLDivElement>) => {
    const gesture = gestureRef.current;
    if (!gesture || gesture.pointerId !== event.pointerId) return;

    // Allow a clean single tap on touchscreens to spring the divider smoothly to the tapped position
    if (gesture.mode === 'pending') {
      const dx = Math.abs(event.clientX - gesture.startX);
      const dy = Math.abs(event.clientY - gesture.startY);
      if (dx < 8 && dy < 8) {
        const tappedPercent = computePercentFromClientX(event.clientX);
        if (tappedPercent !== null) {
          commitPosition(tappedPercent);
        }
      }
    } else if (
      gesture.mode === 'horizontal' &&
      gesture.pointerType === 'touch' &&
      !prefersReducedMotion
    ) {
      // Apply gentle spring momentum glide after fast touch swipes
      const coastTarget = computeMomentumTargetPercent(
        gesture.lastPercent,
        gesture.velocityPercentPerSec
      );
      if (coastTarget !== gesture.lastPercent) {
        commitPosition(coastTarget);
      }
    }

    if (containerRef.current?.hasPointerCapture?.(event.pointerId)) {
      try {
        containerRef.current.releasePointerCapture(event.pointerId);
      } catch {
        // Ignore release errors
      }
    }

    gestureRef.current = null;
    setIsDragging(false);
    setIsTouchDragging(false);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const next = stepComparisonByKey(position, event.key);
    if (next === null) return;
    event.preventDefault();
    commitPosition(next);
  };

  const { showBefore, showAfter } = getLabelVisibility(position);
  const roundedPosition = Math.round(position);

  return (
    <div
      ref={containerRef}
      data-testid={`before-after-${serviceTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
      data-comparison-position={roundedPosition}
      data-dragging={isDragging ? 'true' : 'false'}
      onPointerDown={(e) => handlePointerDown(e, false)}
      onPointerMove={handlePointerMove}
      onPointerUp={finishGesture}
      onPointerCancel={finishGesture}
      onPointerEnter={() => setIsHovered(true)}
      onPointerLeave={() => setIsHovered(false)}
      style={{ touchAction: 'pan-y' }}
      className={`relative w-full overflow-hidden bg-[#050506] select-none cursor-ew-resize ${className}`}
    >
      {/* AFTER Image — Base full-bleed layer */}
      <img
        src={afterSrc}
        alt={afterAlt}
        loading="eager"
        decoding="auto"
        draggable={false}
        referrerPolicy="no-referrer"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* BEFORE Image — Identically sized top layer clipped smoothly by spring position */}
      <motion.img
        src={beforeSrc}
        alt={beforeAlt}
        loading="eager"
        decoding="auto"
        draggable={false}
        referrerPolicy="no-referrer"
        style={{
          clipPath,
          WebkitClipPath: clipPath,
        }}
        className={`pointer-events-none absolute inset-0 h-full w-full object-cover object-center ${
          isDragging ? 'will-change-[clip-path]' : ''
        }`}
      />

      {/* Subtle bottom vignette to visually anchor the photo into the card body */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/45 to-transparent"
      />

      {/* Elegant BEFORE label (top-left) */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-3 left-3 z-10 inline-flex items-center border border-white/25 bg-[#050506]/75 px-2.5 py-1 text-[10px] font-semibold tracking-[0.22em] text-[#EAE6DE] uppercase backdrop-blur-sm transition-opacity duration-200 ${
          showBefore ? 'opacity-100' : 'opacity-0'
        }`}
      >
        BEFORE
      </span>

      {/* Elegant AFTER label (top-right) */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-3 z-10 inline-flex items-center border border-[#C9A45C]/60 bg-[#050506]/78 px-2.5 py-1 text-[10px] font-semibold tracking-[0.22em] text-[#F3DFB1] uppercase backdrop-blur-sm transition-opacity duration-200 ${afterLabelClassName} ${
          showAfter ? 'opacity-100' : 'opacity-0'
        }`}
      >
        AFTER
      </span>

      {/* Vertical Metallic-Gold Comparison Divider & Accessible Spring Handle */}
      <motion.div
        role="slider"
        tabIndex={0}
        aria-label={`Compare before and after for ${serviceTitle}`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={roundedPosition}
        aria-valuetext={`${roundedPosition}% before, ${100 - roundedPosition}% after`}
        onKeyDown={handleKeyDown}
        onPointerDown={(e) => {
          e.stopPropagation();
          handlePointerDown(e, true);
        }}
        style={{
          left: dividerLeft,
          touchAction: 'none',
        }}
        className="group/handle absolute inset-y-0 z-20 -translate-x-1/2 flex items-center justify-center w-12 cursor-ew-resize focus:outline-none"
      >
        {/* Crisp metallic-gold vertical hairline */}
        <div
          aria-hidden="true"
          className={`pointer-events-none h-full w-[2px] bg-gradient-to-b from-[#F3DFB1]/90 via-[#C9A45C] to-[#F3DFB1]/90 transition-shadow duration-200 ${
            isDragging
              ? 'shadow-[0_0_18px_rgba(229,201,139,0.75)]'
              : 'shadow-[0_0_12px_rgba(0,0,0,0.85)]'
          }`}
        />

        {/* Handle Assembly: Pulsing Champagne-Gold Rings + Spring-Driven Knob */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center"
        >
          {/* Pure GPU-composited Pulsing Champagne-Gold Ring (breathes gently at rest; yields to focused halo while dragging) */}
          <span
            data-testid="slider-pulse-ring"
            className={`absolute inset-0 rounded-full border-[1.5px] border-[#E5C98B]/90 will-change-transform transition-opacity duration-200 ${
              isDragging
                ? 'opacity-0'
                : 'animate-gold-ring-pulse'
            }`}
          />

          {/* Active Touch/Drag Spring Lock-On Gold Halo */}
          <motion.span
            initial={false}
            animate={{
              scale: isDragging ? (isTouchDragging ? 1.38 : 1.28) : isHovered ? 1.14 : 0.96,
              opacity: isDragging ? 0.92 : isHovered ? 0.45 : 0,
            }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { type: 'spring', stiffness: 420, damping: 24, mass: 0.55 }
            }
            className="absolute inset-0 rounded-full border-[1.5px] border-[#F3DFB1]/85 bg-[#C9A45C]/12 shadow-[0_0_24px_rgba(229,201,139,0.55)]"
          />

          {/* Circular Obsidian + Metallic-Gold Drag Knob with Tactile Spring Scale */}
          <motion.div
            initial={false}
            animate={{
              scale: isDragging ? (isTouchDragging ? 1.16 : 1.1) : isHovered ? 1.06 : 1,
            }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { type: 'spring', stiffness: 480, damping: 22, mass: 0.5 }
            }
            className={`relative flex h-10 w-10 items-center justify-center rounded-full border bg-[#090A0D]/92 text-[#F3DFB1] backdrop-blur-sm transition-[box-shadow,border-color] duration-150 group-focus-visible/handle:ring-2 group-focus-visible/handle:ring-[#F3DFB1] ${
              isDragging
                ? 'border-[#F3DFB1] ring-4 ring-[#C9A45C]/30 shadow-[0_8px_28px_rgba(0,0,0,0.82),0_0_28px_rgba(229,201,139,0.58)]'
                : 'border-[#E5C98B]/90 ring-1 ring-[#F3DFB1]/25 shadow-[0_6px_22px_rgba(0,0,0,0.68),0_0_18px_rgba(201,164,92,0.38)]'
            }`}
          >
            <ChevronLeft
              className={`h-3.5 w-3.5 -mr-0.5 transition-transform duration-150 ${
                isDragging ? '-translate-x-0.5' : ''
              }`}
              strokeWidth={2.4}
            />
            <ChevronRight
              className={`h-3.5 w-3.5 -ml-0.5 transition-transform duration-150 ${
                isDragging ? 'translate-x-0.5' : ''
              }`}
              strokeWidth={2.4}
            />
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
