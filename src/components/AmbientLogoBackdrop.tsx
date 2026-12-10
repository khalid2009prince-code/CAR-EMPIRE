export function AmbientLogoBackdrop() {
  return (
    <div
      aria-hidden="true"
      data-testid="ambient-logo-backdrop"
      className="pointer-events-none fixed inset-0 z-0 flex items-center justify-center overflow-hidden"
    >
      {/* Subtle studio gold aura */}
      <div
        className="absolute h-[82vmin] w-[82vmin] max-w-[780px] max-h-[780px] rounded-full opacity-75 dark:opacity-100"
        style={{
          background:
            'radial-gradient(circle, rgba(201,164,92,0.12) 0%, rgba(139,107,50,0.04) 45%, transparent 72%)',
        }}
      />

      {/* Faded, softly visible CAR EMPIRE crest watermark */}
      <img
        src="/assets/car_empire_logo_clean.png"
        alt=""
        draggable={false}
        className="h-[74vmin] w-[74vmin] max-h-[700px] max-w-[700px] rounded-full dark:rounded-none object-contain select-none opacity-[0.075] grayscale contrast-110 dark:opacity-[0.11] dark:grayscale-0 dark:contrast-[1.08] dark:mix-blend-screen"
        style={{
          WebkitMaskImage: 'radial-gradient(circle at center, black 36%, transparent 78%)',
          maskImage: 'radial-gradient(circle at center, black 36%, transparent 78%)',
        }}
      />
    </div>
  );
}
