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
      className="relative bg-[#F2EFE8]/80 dark:bg-[#08080A]/35 py-24 sm:py-32 px-5 sm:px-8 border-t border-[#C9A45C]/25 dark:border-[#C9A45C]/15"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center justify-center gap-3 mb-3.5">
            <span aria-hidden="true" className="h-px w-8 bg-[#B58E43] dark:bg-[#C9A45C]" />
            <p className="text-[11px] font-semibold tracking-[0.3em] text-[#9A742F] dark:text-[#C9A45C] uppercase">
              Marques We Customize
            </p>
            <span aria-hidden="true" className="h-px w-8 bg-[#B58E43] dark:bg-[#C9A45C]" />
          </div>
          <h2
            id="brands-heading"
            className="font-display text-3xl sm:text-4xl lg:text-[46px] font-bold tracking-[0.05em] leading-[1.1] text-[#161618] dark:text-[#F5F3EE] text-balance"
          >
            WE MODIFY THE WORLD&apos;S MOST ICONIC CARS
          </h2>
          <p className="mt-4 text-sm sm:text-[15px] text-[#524F48] dark:text-[#A8A49B] tracking-wide leading-relaxed">
            From everyday luxury to exotic performance machines. Select your marque to pre-fill an inquiry.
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
                transition={{ duration: 0.35, delay: Math.min(idx * 0.015, 0.2), ease: [0.16, 1, 0.3, 1] }}
                aria-label={`Select ${brand.name} for customization inquiry`}
                aria-pressed={isSelected}
                className={`group relative flex min-h-[126px] w-[calc(50%-0.45rem)] sm:w-[calc(33.333%-0.7rem)] md:w-[calc(25%-0.75rem)] lg:w-[calc(16.666%-0.85rem)] flex-col items-center justify-center overflow-hidden border px-4 py-6 text-center transition-[transform,border-color,background-color,box-shadow] duration-200 ease-out hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] ${
                  isSelected
                    ? 'border-[#B58E43] dark:border-[#C9A45C]/85 bg-[#FAF6EC] dark:bg-[#12110E] shadow-[0_10px_28px_rgba(181,142,67,0.18)] dark:shadow-[0_0_28px_rgba(201,164,92,0.16)]'
                    : 'border-[#DDD5C5] dark:border-white/10 bg-white/95 dark:bg-[#0C0C0F] shadow-[0_4px_16px_rgba(20,18,14,0.04)] dark:shadow-none hover:border-[#B58E43]/75 dark:hover:border-[#C9A45C]/60 hover:bg-[#FCFBF8] dark:hover:bg-[#111115] hover:shadow-[0_14px_30px_rgba(166,127,54,0.14)] dark:hover:shadow-[0_12px_32px_rgba(0,0,0,0.55)]'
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
                      className={`h-9 w-9 transition-all duration-200 ${
                        isSelected
                          ? 'text-[#9A742F] dark:text-[#E5C98B] scale-105'
                          : 'text-[#2A2825] dark:text-[#C0BDB5] group-hover:text-[#9A742F] dark:group-hover:text-[#F5E7C4] group-hover:scale-105'
                      }`}
                      fill="currentColor"
                    >
                      <path d={brand.svgPath} />
                    </svg>
                  ) : (
                    <span
                      className={`font-display text-xs sm:text-[13px] font-bold tracking-[0.22em] transition-colors duration-200 ${
                        isSelected
                          ? 'text-[#9A742F] dark:text-[#E5C98B]'
                          : 'text-[#2A2825] dark:text-[#CCC9C1] group-hover:text-[#9A742F] dark:group-hover:text-[#F5E7C4]'
                      }`}
                    >
                      {brand.wordmarkLabel}
                    </span>
                  )}
                </div>

                {/* Brand Name */}
                <span className="relative z-10 mt-3 text-[11px] font-medium tracking-[0.14em] text-[#5C5850] dark:text-[#9E9B94] transition-colors duration-200 group-hover:text-[#9A742F] dark:group-hover:text-[#E5C98B]">
                  {brand.name}
                </span>

                {isSelected && (
                  <span className="relative z-10 mt-1 text-[9px] font-bold tracking-[0.22em] text-[#8E6A26] dark:text-[#E5C98B] uppercase">
                    Selected
                  </span>
                )}

                {/* Animated Gold Underline */}
                <span
                  aria-hidden="true"
                  className={`absolute bottom-0 left-0 right-0 h-[2px] origin-center bg-gradient-to-r from-transparent via-[#B58E43] dark:via-[#C9A45C] to-transparent transition-transform duration-200 ${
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
