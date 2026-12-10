import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { buildWhatsAppUrl } from '../utils/services';

export function CtaSection() {
  const whatsappHref = buildWhatsAppUrl('+971 50 367 1992');

  return (
    <section
      aria-labelledby="cta-heading"
      className="relative overflow-hidden bg-[#F2EFE8]/80 dark:bg-[#08080A]/35 py-24 sm:py-32 px-5 sm:px-8 border-t border-[#C9A45C]/30 dark:border-[#C9A45C]/20"
    >
      {/* Subtle Ambient Gold Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[420px] w-[720px] rounded-full opacity-55 dark:opacity-70 blur-3xl"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(201,164,92,0.16) 0%, transparent 70%)',
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 mx-auto max-w-4xl text-center"
      >
        <div aria-hidden="true" className="gold-hairline mx-auto mb-8 h-px w-36 opacity-80" />

        <h2
          id="cta-heading"
          className="font-display text-3xl sm:text-5xl md:text-[54px] font-bold tracking-[0.05em] leading-[1.08] text-[#161618] dark:text-[#F5F3EE] text-balance"
        >
          READY TO BUILD YOUR NEXT MASTERPIECE?
        </h2>

        <p className="mt-5 text-base sm:text-lg tracking-wide text-[#4E4B44] dark:text-[#C5C0B6]">
          Bring your vision to CAR EMPIRE.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#contact"
            className="gold-shimmer-sweep inline-flex min-h-[50px] w-full sm:w-auto items-center justify-center gap-3 border border-[#9E7832]/85 dark:border-[#C9A45C] bg-gradient-to-r from-[#E5C98B] via-[#C9A45C] to-[#D8B56A] dark:bg-none dark:bg-[#050506] px-8 py-4 text-xs font-extrabold dark:font-semibold tracking-[0.22em] text-[#090A0D] dark:text-[#F3DFB1] shadow-[0_10px_28px_rgba(166,127,54,0.25)] dark:shadow-none transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 dark:hover:brightness-100 dark:hover:bg-[#C9A45C] dark:hover:text-[#050506] whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C]"
          >
            <span>CONTACT CAR EMPIRE</span>
            <ArrowRight className="h-4 w-4" />
          </a>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="gold-shimmer-sweep inline-flex min-h-[50px] w-full sm:w-auto items-center justify-center gap-3 border border-[#B58E43] dark:border-[#C9A45C]/45 bg-white/95 dark:bg-[#0C0C0F] px-8 py-4 text-xs font-bold dark:font-semibold tracking-[0.22em] text-[#1C1A17] dark:text-[#E5C98B] shadow-[0_6px_18px_rgba(20,18,14,0.06)] dark:shadow-none transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8F6B28] dark:hover:border-[#E5C98B] hover:bg-[#FAF6EC] dark:hover:bg-[#C9A45C]/14 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C]"
          >
            <span>WHATSAPP US</span>
          </a>
        </div>
      </motion.div>
    </section>
  );
}
