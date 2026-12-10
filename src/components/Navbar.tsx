import { useEffect, useState } from 'react';
import { Menu, Moon, Phone, Sun, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { WhatsAppIcon } from './WhatsAppIcon';
import { buildWhatsAppUrl } from '../utils/services';
import { resolveActiveSectionId } from '../utils/navigation';
import { useTheme } from '../context/ThemeContext';

const NAV_LINKS = [
  { id: 'home', label: 'HOME', href: '#home' },
  { id: 'services', label: 'SERVICES', href: '#services' },
  { id: 'brands', label: 'BRANDS', href: '#brands' },
  { id: 'about', label: 'ABOUT', href: '#about' },
  { id: 'contact', label: 'CONTACT', href: '#contact' },
];

const PRIMARY_PHONE_DISPLAY = '+971 50 367 1992';
const PRIMARY_PHONE_TEL = 'tel:+971503671992';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, isDark, toggleTheme } = useTheme();
  const directWhatsAppHref = buildWhatsAppUrl(PRIMARY_PHONE_DISPLAY);

  useEffect(() => {
    const updateOnScroll = () => {
      setScrolled(window.scrollY > 32);

      const positions = NAV_LINKS.map((item) => {
        const el = document.getElementById(item.id);
        return {
          id: item.id,
          top: el ? el.getBoundingClientRect().top : Number.POSITIVE_INFINITY,
        };
      });
      setActiveSection(resolveActiveSectionId(positions, 140));
    };

    updateOnScroll();
    window.addEventListener('scroll', updateOnScroll, { passive: true });
    window.addEventListener('resize', updateOnScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateOnScroll);
      window.removeEventListener('resize', updateOnScroll);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  const toggleLabel = isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode';

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 pt-[env(safe-area-inset-top)] transition-[background-color,box-shadow,border-color,backdrop-filter] duration-300 ease-out ${
        scrolled || mobileOpen
          ? 'bg-[#F8F6F1]/94 dark:bg-[#050506]/88 backdrop-blur-xl border-b border-[#C9A45C]/30 dark:border-[#C9A45C]/24 shadow-[0_10px_34px_rgba(20,18,14,0.08)] dark:shadow-[0_12px_36px_rgba(0,0,0,0.68)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 md:h-20 max-w-7xl items-center justify-between gap-3 sm:gap-5 lg:gap-7 pl-[max(1.25rem,env(safe-area-inset-left))] pr-[max(1.25rem,env(safe-area-inset-right))] sm:pl-[max(2rem,env(safe-area-inset-left))] sm:pr-[max(2rem,env(safe-area-inset-right))]">
        {/* Zone 1: Brand Lockup */}
        <a
          href="#home"
          onClick={handleLinkClick}
          className="group flex items-center gap-3 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C]/60 rounded"
        >
          <BrandLogo size="sm" className="transition-transform duration-300 group-hover:scale-[1.04]" />
          <span className="font-display text-sm sm:text-base font-bold tracking-[0.24em] text-[#161618] dark:text-[#F5F3EE] transition-colors duration-200 group-hover:text-[#9A742F] dark:group-hover:text-[#E5C98B]">
            CAR EMPIRE
          </span>
        </a>

        {/* Zone 2: Navigation Links with Active Section Tracking */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-5 lg:gap-8">
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'location' : undefined}
                className={`group relative py-1.5 text-[11px] lg:text-xs font-semibold tracking-[0.22em] transition-colors duration-200 whitespace-nowrap shrink-0 focus:outline-none focus-visible:text-[#9A742F] dark:focus-visible:text-[#E5C98B] ${
                  isActive
                    ? 'text-[#8E6A26] dark:text-[#E5C98B]'
                    : 'text-[#35332E] dark:text-[#D8D4CC] hover:text-[#9A742F] dark:hover:text-[#E5C98B]'
                }`}
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] origin-center bg-gradient-to-r from-transparent via-[#B58E43] dark:via-[#E5C98B] to-transparent transition-transform duration-200 ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Theme Toggle + Direct WhatsApp & Call Us Actions + Mobile Menu Toggle */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          {/* Light / Dark Mode Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            data-testid="theme-toggle-button"
            data-theme-state={theme}
            aria-label={toggleLabel}
            aria-pressed={isDark}
            title={toggleLabel}
            className="group relative inline-flex h-10 w-10 md:h-[42px] md:w-[42px] items-center justify-center border border-[#C9A45C]/55 dark:border-[#C9A45C]/45 bg-white/90 dark:bg-[#0C0C0F]/90 text-[#9A742F] dark:text-[#E5C98B] shadow-[0_2px_12px_rgba(20,18,14,0.06)] dark:shadow-none transition-all duration-200 hover:-translate-y-0.5 hover:border-[#9A742F] dark:hover:border-[#E5C98B] hover:bg-[#F4ECDC] dark:hover:bg-[#C9A45C]/14 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C]"
          >
            <Sun
              aria-hidden="true"
              className={`h-[18px] w-[18px] transition-all duration-300 ${
                isDark
                  ? 'scale-50 rotate-90 opacity-0 absolute'
                  : 'scale-100 rotate-0 opacity-100'
              }`}
            />
            <Moon
              aria-hidden="true"
              className={`h-[18px] w-[18px] transition-all duration-300 ${
                isDark
                  ? 'scale-100 rotate-0 opacity-100'
                  : 'scale-50 -rotate-90 opacity-0 absolute'
              }`}
            />
          </button>

          <a
            href={directWhatsAppHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp CAR EMPIRE directly"
            className="gold-shimmer-sweep hidden md:inline-flex h-[42px] items-center justify-center gap-2 border-[1.5px] border-[#B58E43] dark:border-[#C9A45C] bg-white/95 dark:bg-[#11100C]/95 px-4 text-xs font-extrabold tracking-[0.2em] text-[#1C1A17] dark:text-[#F5E6C4] shadow-[0_4px_16px_rgba(20,18,14,0.07)] dark:shadow-[0_0_16px_rgba(201,164,92,0.14)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8F6B28] dark:hover:border-[#F3DFB1] hover:bg-[#F5EFE2] dark:hover:bg-[#C9A45C]/18 hover:shadow-[0_6px_22px_rgba(181,142,67,0.2)] dark:hover:shadow-[0_0_24px_rgba(201,164,92,0.28)] whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C]"
          >
            <WhatsAppIcon className="h-4 w-4 text-[#9A742F] dark:text-[#E5C98B]" />
            <span>WHATSAPP</span>
          </a>

          <a
            href={PRIMARY_PHONE_TEL}
            aria-label={`Call CAR EMPIRE on ${PRIMARY_PHONE_DISPLAY}`}
            className="gold-shimmer-sweep hidden md:inline-flex h-[42px] items-center justify-center gap-2 border border-[#B58E43] dark:border-[#F3DFB1]/85 bg-gradient-to-r from-[#E5C98B] via-[#C9A45C] to-[#D8B56A] px-4 lg:px-5 text-xs font-extrabold tracking-[0.18em] text-[#050506] shadow-[0_6px_20px_rgba(181,142,67,0.28)] dark:shadow-[0_0_24px_rgba(201,164,92,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 dark:hover:brightness-110 hover:shadow-[0_8px_26px_rgba(181,142,67,0.4)] dark:hover:shadow-[0_0_32px_rgba(229,201,139,0.45)] whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C]"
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
            className="inline-flex md:hidden h-10 w-10 items-center justify-center border border-[#C9A45C]/50 dark:border-[#C9A45C]/40 bg-white/90 dark:bg-[#0C0C0F]/85 text-[#9A742F] dark:text-[#E5C98B] transition-all duration-200 hover:border-[#9A742F] dark:hover:border-[#C9A45C] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Glass Drawer */}
      {mobileOpen && (
        <>
          <div
            aria-hidden="true"
            onClick={() => setMobileOpen(false)}
            className="fixed inset-x-0 top-16 bottom-0 z-40 bg-black/50 backdrop-blur-[2px] md:hidden"
          />
          <nav
            id="mobile-nav-drawer"
            aria-label="Mobile Navigation"
            className="relative z-50 md:hidden border-t border-[#C9A45C]/25 dark:border-[#C9A45C]/20 bg-[#F8F6F1]/98 dark:bg-[#070709]/97 backdrop-blur-xl px-6 py-6 shadow-2xl"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={handleLinkClick}
                    aria-current={isActive ? 'location' : undefined}
                    className={`flex min-h-[46px] items-center justify-between border-b border-black/8 dark:border-white/8 py-3 text-sm font-semibold tracking-[0.22em] transition-colors ${
                      isActive
                        ? 'text-[#8E6A26] dark:text-[#E5C98B]'
                        : 'text-[#1A1917] dark:text-[#F5F3EE] hover:text-[#9A742F] dark:hover:text-[#E5C98B]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="text-[#9A742F] dark:text-[#C9A45C]/80 text-xs">
                      {isActive ? '●' : '→'}
                    </span>
                  </a>
                );
              })}
            </div>

            <div className="mt-5 grid grid-cols-1 gap-3">
              <a
                href={directWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleLinkClick}
                className="flex min-h-[46px] w-full items-center justify-center gap-2 border-[1.5px] border-[#B58E43] dark:border-[#C9A45C] bg-white dark:bg-[#11100C] px-5 py-3 text-xs font-extrabold tracking-[0.2em] text-[#1C1A17] dark:text-[#F5E6C4]"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#9A742F] dark:text-[#E5C98B]" />
                <span>WHATSAPP · {PRIMARY_PHONE_DISPLAY}</span>
              </a>
              <a
                href={PRIMARY_PHONE_TEL}
                onClick={handleLinkClick}
                className="flex min-h-[46px] w-full items-center justify-center gap-2 border border-[#B58E43] dark:border-[#F3DFB1]/85 bg-gradient-to-r from-[#E5C98B] via-[#C9A45C] to-[#D8B56A] px-5 py-3 text-xs font-extrabold tracking-[0.18em] text-[#050506]"
              >
                <Phone className="h-4 w-4 text-[#050506] stroke-[2.5]" />
                <span>CALL US · {PRIMARY_PHONE_DISPLAY}</span>
              </a>
            </div>
          </nav>
        </>
      )}
    </header>
  );
}
