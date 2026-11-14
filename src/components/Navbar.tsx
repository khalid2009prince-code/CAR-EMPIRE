import { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { WhatsAppIcon } from './WhatsAppIcon';
import { buildWhatsAppUrl } from '../utils/services';

const NAV_LINKS = [
  { label: 'HOME', href: '#home' },
  { label: 'SERVICES', href: '#services' },
  { label: 'BRANDS', href: '#brands' },
  { label: 'ABOUT', href: '#about' },
  { label: 'CONTACT', href: '#contact' },
];

const PRIMARY_PHONE_DISPLAY = '+971 50 367 1992';
const PRIMARY_PHONE_TEL = 'tel:+971503671992';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const directWhatsAppHref = buildWhatsAppUrl(PRIMARY_PHONE_DISPLAY);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'bg-[#050506]/82 backdrop-blur-md border-b border-[#C9A45C]/22 shadow-[0_8px_32px_rgba(0,0,0,0.65)]'
          : 'bg-gradient-to-b from-[#050506]/85 via-[#050506]/40 to-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 md:h-20 max-w-7xl items-center justify-between gap-5 lg:gap-8 px-5 sm:px-8">
        {/* Zone 1: Brand Lockup */}
        <a
          href="#home"
          onClick={handleLinkClick}
          className="group flex items-center gap-3 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C]/60 rounded"
        >
          <BrandLogo size="sm" />
          <span className="font-display text-sm sm:text-base font-bold tracking-[0.22em] text-[#F5F3EE] transition-colors duration-200 group-hover:text-[#E5C98B]">
            CAR EMPIRE
          </span>
        </a>

        {/* Zone 2: Navigation Links */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-5 lg:gap-8">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group relative py-1 text-xs font-semibold tracking-[0.2em] text-[#D8D4CC] transition-colors duration-200 hover:text-[#E5C98B] whitespace-nowrap shrink-0 focus:outline-none focus-visible:text-[#E5C98B]"
            >
              <span>{item.label}</span>
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-0.5 h-px origin-center scale-x-0 bg-gradient-to-r from-transparent via-[#C9A45C] to-transparent transition-transform duration-200 group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: Direct WhatsApp & Call Us Actions + Mobile Toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href={directWhatsAppHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp CAR EMPIRE directly"
            className="gold-shimmer-sweep hidden md:inline-flex items-center justify-center gap-2 border-[1.5px] border-[#C9A45C] bg-[#11100C]/95 px-4 py-2.5 text-xs font-extrabold tracking-[0.2em] text-[#F5E6C4] shadow-[0_0_20px_rgba(201,164,92,0.18)] transition-all duration-200 hover:border-[#F3DFB1] hover:bg-[#C9A45C]/20 hover:shadow-[0_0_28px_rgba(201,164,92,0.32)] whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C]"
          >
            <WhatsAppIcon className="h-4 w-4 text-[#E5C98B]" />
            <span>WHATSAPP</span>
          </a>

          <a
            href={PRIMARY_PHONE_TEL}
            aria-label={`Call CAR EMPIRE on ${PRIMARY_PHONE_DISPLAY}`}
            className="gold-shimmer-sweep hidden md:inline-flex items-center justify-center gap-2 border border-[#F3DFB1]/85 bg-gradient-to-r from-[#E5C98B] via-[#C9A45C] to-[#D8B56A] px-4 lg:px-5 py-2.5 text-xs font-extrabold tracking-[0.18em] text-[#050506] shadow-[0_0_24px_rgba(201,164,92,0.28)] transition-all duration-200 hover:brightness-110 hover:shadow-[0_0_32px_rgba(229,201,139,0.45)] whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F3DFB1]"
          >
            <Phone className="h-3.5 w-3.5 text-[#050506] stroke-[2.5]" />
            <span>CALL US</span>
            <span className="hidden xl:inline font-mono-tabular font-extrabold text-[#050506]">
              · {PRIMARY_PHONE_DISPLAY}
            </span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="inline-flex md:hidden h-11 w-11 items-center justify-center border border-[#C9A45C]/30 bg-[#0C0C0F]/80 text-[#E5C98B] transition-colors hover:border-[#C9A45C] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Glass Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile Navigation"
          className="md:hidden border-t border-[#C9A45C]/20 bg-[#070709]/95 backdrop-blur-xl px-6 py-6"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleLinkClick}
                className="flex min-h-[44px] items-center justify-between border-b border-white/5 py-3 text-sm font-semibold tracking-[0.22em] text-[#F5F3EE] transition-colors hover:text-[#E5C98B]"
              >
                <span>{item.label}</span>
                <span className="text-[#C9A45C]/70 text-xs">→</span>
              </a>
            ))}
          </div>
          <div className="mt-5 grid grid-cols-1 gap-3">
            <a
              href={directWhatsAppHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleLinkClick}
              className="flex min-h-[44px] w-full items-center justify-center gap-2 border-[1.5px] border-[#C9A45C] bg-[#11100C] px-5 py-3 text-xs font-extrabold tracking-[0.2em] text-[#F5E6C4]"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#E5C98B]" />
              <span>WHATSAPP · {PRIMARY_PHONE_DISPLAY}</span>
            </a>
            <a
              href={PRIMARY_PHONE_TEL}
              onClick={handleLinkClick}
              className="flex min-h-[44px] w-full items-center justify-center gap-2 border border-[#F3DFB1]/85 bg-gradient-to-r from-[#E5C98B] via-[#C9A45C] to-[#D8B56A] px-5 py-3 text-xs font-extrabold tracking-[0.18em] text-[#050506]"
            >
              <Phone className="h-4 w-4 text-[#050506] stroke-[2.5]" />
              <span>CALL US · {PRIMARY_PHONE_DISPLAY}</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
