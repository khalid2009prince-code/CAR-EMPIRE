import type { CSSProperties } from 'react';

interface BrandLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  glow?: boolean;
}

const SIZE_CLASSES: Record<NonNullable<BrandLogoProps['size']>, string> = {
  sm: 'w-9 h-9',
  md: 'w-14 h-14',
  lg: 'w-40 h-40 sm:w-48 sm:h-48',
  xl: 'w-52 h-52 sm:w-64 sm:h-64 md:w-72 md:h-72',
};

const MEDALLION_PADDING: Record<NonNullable<BrandLogoProps['size']>, string> = {
  sm: 'p-0.5',
  md: 'p-1',
  lg: 'p-3 sm:p-4',
  xl: 'p-4 sm:p-5',
};

const LOGO_EDGE_MASK_STYLE: CSSProperties = {
  WebkitMaskImage: 'radial-gradient(circle at center, black 80%, transparent 98%)',
  maskImage: 'radial-gradient(circle at center, black 80%, transparent 98%)',
  clipPath: 'inset(1px)',
};

export function BrandLogo({ className = '', size = 'lg', glow = false }: BrandLogoProps) {
  return (
    <div
      className={`relative inline-flex items-center justify-center shrink-0 [backface-visibility:hidden] ${className}`}
    >
      {glow && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-16 rounded-full opacity-75 dark:opacity-95"
          style={{
            background:
              'radial-gradient(circle, rgba(201,164,92,0.20) 0%, rgba(139,107,50,0.07) 40%, transparent 70%)',
          }}
        />
      )}

      {/* Solid gold outer shell prevents CSS border + border-radius white-ring bleed on GPU scale */}
      <div className="relative inline-flex items-center justify-center rounded-full p-[1.5px] bg-gradient-to-br from-[#DFBE78] via-[#B48A3E] to-[#8C6726] shadow-[0_14px_38px_rgba(20,18,14,0.18)] dark:rounded-none dark:p-0 dark:bg-none dark:bg-transparent dark:shadow-none">
        <div
          className={`relative inline-flex items-center justify-center overflow-hidden rounded-full bg-[#050506] shadow-[inset_0_0_0_2px_#050506] ${MEDALLION_PADDING[size]} dark:overflow-visible dark:rounded-none dark:bg-transparent dark:shadow-none dark:p-0`}
        >
          <div
            data-logo-frame
            className={`relative aspect-square overflow-hidden rounded-full dark:rounded-none ${SIZE_CLASSES[size]}`}
          >
            <img
              src="/assets/car_empire_logo_clean.png"
              alt="CAR EMPIRE official crest logo"
              className="relative h-full w-full object-contain select-none scale-[1.04] transform-gpu [backface-visibility:hidden]"
              style={LOGO_EDGE_MASK_STYLE}
              draggable={false}
            />
            {/* Background-color-matching obsidian edge seal inside Light Mode medallion */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-full dark:hidden"
              style={{
                background:
                  'radial-gradient(circle at center, transparent 84%, #050506 98%)',
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
