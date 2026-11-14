import { motion } from 'motion/react';
import { AUTOMOTIVE_BRANDS, type BrandEntry } from '../data/brands';

interface BrandsSectionProps {
  selectedBrand: string;
  onSelectBrand: (brandName: string) => void;
}

export function BrandsSection({ selectedBrand, onSelectBrand }: BrandsSectionProps) {
  const handleBrandClick = (brand: BrandEntry) => {
    onSelectBrand(brand.name);
    const contactEl = document.getElementById('contact');
    contactEl?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="brands"
      aria-labelledby="brands-heading"
      className="relative bg-[#08080A]/35 py-24 sm:py-32 px-5 sm:px-8 border-t border-[#C9A45C]/15"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold tracking-[0.3em] text-[#C9A45C] uppercase mb-3">
            Marques We Customize
          </p>
          <h2
            id="brands-heading"
            className="font-display text-3xl sm:text-5xl font-bold tracking-[0.06em] text-[#F5F3EE] text-balance"
          >
            WE MODIFY THE WORLD&apos;S MOST ICONIC CARS
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#9A9892] tracking-wide">
            From everyday luxury to exotic performance machines.
          </p>
        </div>

        {/* Luxury Automotive Gallery Grid */}
        <div className="mt-14 flex flex-wrap justify-center gap-3.5 sm:gap-4">
          {AUTOMOTIVE_BRANDS.map((brand, idx) => {
            const isSelected = selectedBrand === brand.name;
            return (
              <motion.button
                key={brand.id}
                type="button"
                onClick={() => handleBrandClick(brand)}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.4, delay: Math.min(idx * 0.02, 0.25) }}
                aria-label={`Select ${brand.name} for customization inquiry`}
                className={`group relative flex min-h-[128px] w-[calc(50%-0.45rem)] sm:w-[calc(33.333%-0.7rem)] md:w-[calc(25%-0.75rem)] lg:w-[calc(16.666%-0.85rem)] flex-col items-center justify-center overflow-hidden border px-4 py-6 text-center transition-all duration-300 ease-out hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] ${
                  isSelected
                    ? 'border-[#C9A45C]/80 bg-[#12110E] shadow-[0_0_30px_rgba(201,164,92,0.18)]'
                    : 'border-white/8 bg-[#0C0C0F] hover:border-[#C9A45C]/45 hover:bg-[#111115] hover:shadow-[0_12px_32px_rgba(0,0,0,0.6),0_0_24px_rgba(201,164,92,0.12)]'
                }`}
              >
                {/* Subtle Gold Ambient Glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{
                    background:
                      'radial-gradient(circle at center, rgba(201,164,92,0.12) 0%, transparent 72%)',
                  }}
                />

                {/* Official Emblem SVG (where available) or Clean Architectural Wordmark */}
                <div className="relative z-10 flex h-12 w-full items-center justify-center">
                  {brand.svgPath ? (
                    <svg
                      role="img"
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      className={`h-9 w-9 transition-all duration-300 ${
                        isSelected
                          ? 'text-[#E5C98B] scale-105'
                          : 'text-[#B5B2AA] group-hover:text-[#F5E7C4] group-hover:scale-105'
                      }`}
                      fill="currentColor"
                    >
                      <path d={brand.svgPath} />
                    </svg>
                  ) : (
                    <span
                      className={`font-display text-xs sm:text-[13px] font-bold tracking-[0.22em] transition-colors duration-300 ${
                        isSelected
                          ? 'text-[#E5C98B]'
                          : 'text-[#C2BFB8] group-hover:text-[#F5E7C4]'
                      }`}
                    >
                      {brand.wordmarkLabel}
                    </span>
                  )}
                </div>

                {/* Brand Name */}
                <span className="relative z-10 mt-3 text-[11px] font-medium tracking-[0.14em] text-[#8A8780] transition-colors duration-300 group-hover:text-[#E5C98B]">
                  {brand.name}
                </span>

                {/* Animated Gold Underline */}
                <span
                  aria-hidden="true"
                  className={`absolute bottom-0 left-0 right-0 h-[2px] origin-center bg-gradient-to-r from-transparent via-[#C9A45C] to-transparent transition-transform duration-300 ${
                    isSelected ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
