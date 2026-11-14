import { siInstagram, siYoutube } from 'simple-icons';
import { BrandLogo } from './BrandLogo';
import { buildWhatsAppUrl } from '../utils/services';

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Brands', href: '#brands' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

const INSTAGRAM_URL = 'https://www.instagram.com/carempireuae?vrfl=Nm9qZm43N2w3aGRo';
const YOUTUBE_URL = 'https://youtube.com/@carempire-shj?si=wCN0-mWzI4SPWQa1';

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-[#C9A45C]/20 bg-[#040405]/92 pt-16 pb-24 px-5 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-12 items-start gap-10 pb-12 border-b border-white/10">
          {/* Brand Column — Large CAR EMPIRE Logo Showcase filling space beside Navigation */}
          <div className="md:col-span-4 flex flex-col items-center md:items-start text-center md:text-left">
            <a
              href="#home"
              aria-label="Back to CAR EMPIRE top"
              className="group flex flex-col items-center md:items-start focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] rounded"
            >
              <BrandLogo
                size="lg"
                glow
                className="transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <p className="mt-3 font-display text-lg font-bold tracking-[0.24em] text-[#F5F3EE] transition-colors group-hover:text-[#E5C98B]">
                CAR EMPIRE
              </p>
              <p className="mt-1 text-[11px] font-semibold tracking-[0.22em] text-[#C9A45C]">
                THE ART OF AUTOMOTIVE PERFECTION
              </p>
            </a>
            <p className="mt-2.5 text-xs tracking-[0.2em] text-[#9A9892] uppercase">
              Dubai, UAE
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-2">
            <h3 className="font-display text-xs font-bold tracking-[0.24em] text-[#E5C98B] uppercase mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-[#9A9892] transition-colors hover:text-[#E5C98B]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact Column */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="font-display text-xs font-bold tracking-[0.24em] text-[#E5C98B] uppercase">
              Studio Contact
            </h3>
            <div className="space-y-2 text-sm text-[#C7C3BA]">
              <p className="text-xs tracking-[0.18em] text-[#8A8780] uppercase">WhatsApp</p>
              <div className="flex flex-col gap-1.5 font-mono-tabular">
                <a
                  href={buildWhatsAppUrl('971503671992')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#E5C98B] transition-colors"
                >
                  +971 50 367 1992
                </a>
                <a
                  href={buildWhatsAppUrl('971551295646')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#E5C98B] transition-colors"
                >
                  +971 55 129 5646
                </a>
              </div>
            </div>

            <div className="space-y-1 text-sm text-[#C7C3BA]">
              <p className="text-xs tracking-[0.18em] text-[#8A8780] uppercase">Email</p>
              <a
                href="mailto:carempireuae@gmail.com"
                className="block hover:text-[#E5C98B] transition-colors"
              >
                carempireuae@gmail.com
              </a>
            </div>
          </div>

          {/* Social Channels Column: Instagram & YouTube */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="font-display text-xs font-bold tracking-[0.24em] text-[#E5C98B] uppercase">
              Follow CAR EMPIRE
            </h3>
            <p className="text-xs text-[#9A9892] leading-relaxed">
              Latest supercar transformations, studio reels, and bespoke builds.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow CAR EMPIRE on Instagram"
                className="gold-shimmer-sweep inline-flex min-h-[44px] items-center gap-2.5 border border-[#C9A45C]/45 bg-[#0A0A0D] px-4 py-2.5 text-xs font-semibold tracking-[0.18em] text-[#F3DFB1] transition-all duration-200 hover:border-[#E5C98B] hover:bg-[#C9A45C]/14 hover:shadow-[0_0_24px_rgba(201,164,92,0.2)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                  className="h-4 w-4 text-[#C9A45C]"
                >
                  <path d={siInstagram.path} />
                </svg>
                <span>INSTAGRAM</span>
              </a>

              <a
                href={YOUTUBE_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Subscribe to CAR EMPIRE on YouTube"
                className="gold-shimmer-sweep inline-flex min-h-[44px] items-center gap-2.5 border border-[#C9A45C]/45 bg-[#0A0A0D] px-4 py-2.5 text-xs font-semibold tracking-[0.18em] text-[#F3DFB1] transition-all duration-200 hover:border-[#E5C98B] hover:bg-[#C9A45C]/14 hover:shadow-[0_0_24px_rgba(201,164,92,0.2)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                  className="h-4 w-4 text-[#C9A45C]"
                >
                  <path d={siYoutube.path} />
                </svg>
                <span>YOUTUBE</span>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs tracking-[0.22em] text-[#7A7770]">
          <p>© CAR EMPIRE — ALL RIGHTS RESERVED</p>
          <p>DUBAI · UNITED ARAB EMIRATES</p>
        </div>
      </div>
    </footer>
  );
}
