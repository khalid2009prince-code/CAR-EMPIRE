import { PhoneCall } from 'lucide-react';
import {
  PRIMARY_WHATSAPP_NUMBER,
  buildFreeConsultationWhatsAppUrl,
} from '../utils/services';

export function FloatingConsultationButton() {
  const consultationWhatsAppHref = buildFreeConsultationWhatsAppUrl(PRIMARY_WHATSAPP_NUMBER);

  return (
    <div className="pointer-events-none fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] right-[calc(1rem+env(safe-area-inset-right))] sm:bottom-[calc(1.75rem+env(safe-area-inset-bottom))] sm:right-[calc(1.75rem+env(safe-area-inset-right))] z-40 max-w-[calc(100vw-2rem)]">
      <a
        href={consultationWhatsAppHref}
        target="_blank"
        rel="noopener noreferrer"
        data-testid="floating-free-consultation-cta"
        aria-label="Free Consultation Now on WhatsApp — +971 50 367 1992"
        className="pointer-events-auto animate-luxury-float gold-shimmer-sweep inline-flex min-h-[48px] items-center justify-center gap-2.5 border border-[#9E7832]/70 dark:border-[#F3DFB1]/85 bg-gradient-to-r from-[#E5C98B] via-[#C9A45C] to-[#D8B56A] px-4 sm:px-6 py-3 text-[11px] sm:text-xs font-extrabold tracking-[0.16em] text-[#050506] shadow-[0_12px_32px_rgba(24,20,14,0.22),0_0_24px_rgba(201,164,92,0.32)] dark:shadow-[0_14px_40px_rgba(0,0,0,0.8),0_0_30px_rgba(201,164,92,0.38)] transition-all duration-200 hover:-translate-y-1 hover:brightness-105 dark:hover:brightness-110 hover:shadow-[0_16px_38px_rgba(24,20,14,0.28),0_0_32px_rgba(201,164,92,0.45)] dark:hover:shadow-[0_18px_46px_rgba(0,0,0,0.85),0_0_38px_rgba(229,201,139,0.55)] whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] dark:focus-visible:ring-[#F3DFB1]"
      >
        <PhoneCall className="h-4 w-4 shrink-0 stroke-[2.4]" aria-hidden="true" />
        <span>FREE CONSULTATION NOW</span>
        <span className="hidden sm:inline font-mono-tabular font-extrabold border-l border-[#050506]/25 pl-2.5">
          +971 50 367 1992
        </span>
      </a>
    </div>
  );
}
