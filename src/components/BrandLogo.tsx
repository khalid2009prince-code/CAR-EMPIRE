import type { CSSProperties } from 'react';

interface BrandLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  glow?: boolean;
}

const SIZE_CLASSES: Record<NonNullable<BrandLogoProps['size']>, string> = {
  sm: 'w-9 h-9',
  md: 'w-14 h-14',
  lg: 'w-44 h-44 sm:w-52 sm:h-52',
  xl: 'w-56 h-56 sm:w-68 sm:h-68 md:w-76 md:h-76',
};

const EDGE_MASK_STYLE: CSSProperties = {
  WebkitMaskImage: 'radial-gradient(circle at center, black 54%, transparent 90%)',
  maskImage: 'radial-gradient(circle at center, black 54%, transparent 90%)',
};

export function BrandLogo({ className = '', size = 'lg', glow = false }: BrandLogoProps) {
  return (
    <div className={`relative inline-flex items-center justify-center shrink-0 ${className}`}>
      {glow && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-10 rounded-full opacity-90 blur-2xl"
          style={{
            background:
              'radial-gradient(circle, rgba(201,164,92,0.22) 0%, rgba(139,107,50,0.08) 45%, transparent 72%)',
          }}
        />
      )}
      <img
        src="/assets/aistudio/COLOUR_LOGO_1e4d934d.jpeg"
        alt="CAR EMPIRE official crest logo"
        className={`relative object-contain select-none mix-blend-lighten ${SIZE_CLASSES[size]}`}
        style={EDGE_MASK_STYLE}
        draggable={false}
      />
    </div>
  );
}
