import { motion } from 'motion/react';
import { ABOUT_STUDIO_IMAGE } from '../data/serviceMedia';
import { ParallaxImage } from './ParallaxImage';

const STUDIO_PILLARS = [
  {
    title: 'EXTERIOR TRANSFORMATION',
    detail:
      'Aggressive facelifts, precision vinyl wraps, and seamless surface styling engineered to redefine road presence.',
  },
  {
    title: 'INTERIOR PERSONALIZATION',
    detail:
      'Tailored cabin upgrades and custom seat stitching crafted with fine materials and balanced ergonomics.',
  },
  {
    title: 'PAINT PROTECTION',
    detail:
      'Optically clear PPF, heat-rejecting window tint, and high-gloss ceramic coatings built for demanding climates.',
  },
  {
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
      className="relative bg-[#050506]/25 py-24 sm:py-32 px-5 sm:px-8 border-t border-[#C9A45C]/15"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Studio Photography with Subtle Parallax */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-7 relative min-h-[320px] sm:min-h-[420px] overflow-hidden border border-[#C9A45C]/25 bg-[#0C0C0F]"
          >
            <ParallaxImage
              src={ABOUT_STUDIO_IMAGE}
              alt="CAR EMPIRE Dubai luxury automotive customization studio"
              maxShiftPx={32}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#050506]/70 via-transparent to-transparent"
            />
          </motion.div>

          {/* Editorial Story */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="lg:col-span-5 flex flex-col justify-center"
          >
            <p className="text-xs font-semibold tracking-[0.3em] text-[#C9A45C] uppercase mb-4">
              About CAR EMPIRE
            </p>

            <h2
              id="about-heading"
              className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[0.04em] leading-[1.14] text-[#F5F3EE] text-balance"
            >
              WE DON&apos;T JUST MODIFY CARS.
              <span className="block mt-1 text-metallic-gold">WE CREATE STATEMENTS.</span>
            </h2>

            <div className="mt-6 space-y-4 text-sm sm:text-base text-[#B6B2A8] leading-relaxed">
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
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-white/10 pt-10 gap-8">
          {STUDIO_PILLARS.map((pillar) => (
            <div key={pillar.title} className="space-y-2.5">
              <h3 className="font-display text-xs font-bold tracking-[0.22em] text-[#E5C98B]">
                {pillar.title}
              </h3>
              <p className="text-sm text-[#9A9892] leading-relaxed">{pillar.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
