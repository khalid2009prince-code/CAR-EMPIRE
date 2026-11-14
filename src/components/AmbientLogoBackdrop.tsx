export function AmbientLogoBackdrop() {
  return (
    <div
      aria-hidden="true"
      data-testid="ambient-logo-backdrop"
      className="pointer-events-none fixed inset-0 z-0 flex items-center justify-center overflow-hidden"
    >
      {/* Subtle dark-gold studio aura */}
      <div
        className="absolute h-[82vmin] w-[82vmin] max-w-[780px] max-h-[780px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(201,164,92,0.08) 0%, rgba(139,107,50,0.03) 45%, transparent 72%)',
        }}
      />

      {/* Faded, softly visible CAR EMPIRE crest in background */}
      <img
        src="/assets/aistudio/COLOUR_LOGO_1e4d934d.jpeg"
        alt=""
        draggable={false}
        className="h-[74vmin] w-[74vmin] max-h-[700px] max-w-[700px] object-contain select-none opacity-[0.095] mix-blend-screen"
        style={{
          WebkitMaskImage: 'radial-gradient(circle at center, black 34%, transparent 78%)',
          maskImage: 'radial-gradient(circle at center, black 34%, transparent 78%)',
          filter: 'saturate(0.8) contrast(1.08)',
        }}
      />
    </div>
  );
}
