import { motion } from 'motion/react';
import { ABOUT_STUDIO_IMAGE } from '../data/serviceMedia';
import { ParallaxImage } from './ParallaxImage';

const STUDIO_PILLARS = [
  {
    number: '01',
    title: 'EXTERIOR TRANSFORMATION',
    detail:
      'Aggressive facelifts, precision vinyl wraps, and seamless surface styling engineered to redefine road presence.',
  },
  {
    number: '02',
    title: 'INTERIOR PERSONALIZATION',
    detail:
      'Tailored cabin upgrades and custom seat stitching crafted with fine materials and balanced ergonomics.',
  },
  {
    number: '03',
    title: 'PAINT PROTECTION',
    detail:
      'Optically clear PPF, heat-rejecting window tint, and high-gloss ceramic coatings built for demanding climates.',
  },
  {
    number: '04',
    title: 'PROFESSIONAL DETAILING',
    detail:
      'Multi-stage machine polishing and meticulous studio detailing across paintwork, wheels, and interior trim.',
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative bg-[#F8F6F1]/82 dark:bg-[#050506]/28 py-24 sm:py-32 lg:py-36 px-5 sm:px-8 border-t border-[#C9A45C]/25 dark:border-[#C9A45C]/15"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Studio Photography with Subtle Parallax */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 relative min-h-[320px] sm:min-h-[440px] overflow-hidden border border-[#C9A45C]/40 dark:border-[#C9A45C]/28 bg-[#0C0C0F] shadow-[0_20px_54px_rgba(20,18,14,0.14)] dark:shadow-none"
          >
            <ParallaxImage
              src={ABOUT_STUDIO_IMAGE}
              alt="CAR EMPIRE Dubai luxury automotive customization studio"
              maxShiftPx={32}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050506]/80 via-[#050506]/20 to-transparent"
            />
            <div className="pointer-events-none absolute bottom-5 left-5 right-5 flex items-center justify-between gap-4 border-t border-white/15 pt-3.5 text-[10px] sm:text-[11px] font-semibold tracking-[0.26em] text-[#EFECE4]/90 uppercase">
              <span>CAR EMPIRE STUDIO</span>
              <span className="text-[#E5C98B]">DUBAI · UAE</span>
            </div>
          </motion.div>

          {/* Editorial Story */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col justify-center"
          >
            <div className="flex items-center gap-3 mb-4">
              <span aria-hidden="true" className="h-px w-8 bg-[#B58E43] dark:bg-[#C9A45C]" />
              <p className="text-[11px] font-semibold tracking-[0.3em] text-[#9A742F] dark:text-[#C9A45C] uppercase">
                About CAR EMPIRE
              </p>
            </div>

            <h2
              id="about-heading"
              className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[0.04em] leading-[1.12] text-[#161618] dark:text-[#F5F3EE] text-balance"
            >
              WE DON&apos;T JUST MODIFY CARS.
              <span className="block mt-1.5 text-metallic-gold">WE CREATE STATEMENTS.</span>
            </h2>

            <div className="mt-6 space-y-4 text-sm sm:text-[15px] text-[#4A4741] dark:text-[#B9B5AC] leading-[1.75]">
              <p>
                Based in Dubai, CAR EMPIRE is an automotive customization studio dedicated to
                craftsmanship, precision finishing, and uncompromising attention to detail.
              </p>
              <p>
                Every commission—whether a complete interior and exterior facelift, custom seat
                stitching, bespoke wrap, paint protection film, ceramic coating, or multi-stage
                polishing and detailing—is executed with disciplined care to transform both luxury
                daily drivers and exotic supercars.
              </p>
            </div>
          </motion.div>
        </div>

        {/* 4-Column Craftsmanship Pillars */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-black/10 dark:border-white/10 pt-10 gap-8">
          {STUDIO_PILLARS.map((pillar) => (
            <div key={pillar.title} className="group space-y-2.5">
              <div className="flex items-center gap-2.5">
                <span className="font-mono-tabular text-xs font-semibold text-[#9A742F] dark:text-[#C9A45C]">
                  {pillar.number}
                </span>
                <span
                  aria-hidden="true"
                  className="h-px flex-1 bg-black/10 dark:bg-white/10 transition-colors duration-200 group-hover:bg-[#B58E43]/60 dark:group-hover:bg-[#C9A45C]/50"
                />
              </div>
              <h3 className="font-display text-xs font-bold tracking-[0.22em] text-[#161618] dark:text-[#F3DFB1]">
                {pillar.title}
              </h3>
              <p className="text-sm text-[#524F48] dark:text-[#A8A49B] leading-[1.65]">{pillar.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
