import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { buildWhatsAppUrl } from '../utils/services';

export function CtaSection() {
  const whatsappHref = buildWhatsAppUrl('+971 50 367 1992');

  return (
    <section
      aria-labelledby="cta-heading"
      className="relative overflow-hidden bg-[#08080A]/35 py-24 sm:py-32 px-5 sm:px-8 border-t border-[#C9A45C]/20"
    >
      {/* Subtle Ambient Gold Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[420px] w-[720px] rounded-full opacity-60 blur-3xl"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(201,164,92,0.12) 0%, transparent 70%)',
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 mx-auto max-w-4xl text-center"
      >
        <h2
          id="cta-heading"
          className="font-display text-3xl sm:text-5xl md:text-6xl font-bold tracking-[0.06em] text-[#F5F3EE] text-balance"
        >
          READY TO BUILD YOUR NEXT MASTERPIECE?
        </h2>

        <p className="mt-5 text-base sm:text-lg tracking-wide text-[#B6B2A8]">
          Bring your vision to CAR EMPIRE.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#contact"
            className="gold-shimmer-sweep inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-3 border border-[#C9A45C] bg-[#050506] px-8 py-4 text-xs font-semibold tracking-[0.22em] text-[#F3DFB1] transition-all duration-200 hover:bg-[#C9A45C]/15 hover:shadow-[0_0_32px_rgba(201,164,92,0.24)] whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C]"
          >
            <span>CONTACT CAR EMPIRE</span>
            <ArrowRight className="h-4 w-4" />
          </a>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="gold-shimmer-sweep inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-3 border border-[#C9A45C]/45 bg-[#0C0C0F] px-8 py-4 text-xs font-semibold tracking-[0.22em] text-[#E5C98B] transition-all duration-200 hover:border-[#E5C98B] hover:bg-[#141310] whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C]"
          >
            <span>WHATSAPP US</span>
          </a>
        </div>
      </motion.div>
    </section>
  );
}
