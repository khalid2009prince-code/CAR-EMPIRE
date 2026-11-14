import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, X } from 'lucide-react';
import { motion } from 'motion/react';
import {
  SERVICE_FILTERS,
  SERVICES_CATALOG,
  filterServices,
  type ServiceFilter,
  type ServiceItem,
} from '../utils/services';
import { SERVICE_IMAGES } from '../data/serviceMedia';
import { ParallaxImage } from './ParallaxImage';

interface ServicesSectionProps {
  onSelectServiceForInquiry: (serviceTitle: string) => void;
}

export function ServicesSection({ onSelectServiceForInquiry }: ServicesSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ServiceFilter>('ALL');
  const [activeModalService, setActiveModalService] = useState<ServiceItem | null>(null);

  const visibleServices = filterServices(SERVICES_CATALOG, activeFilter);

  useEffect(() => {
    if (!activeModalService) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveModalService(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeModalService]);

  const handleInquire = (service: ServiceItem) => {
    setActiveModalService(null);
    onSelectServiceForInquiry(`${service.number} — ${service.title}`);
    const contactEl = document.getElementById('contact');
    contactEl?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative bg-[#050506]/25 py-24 sm:py-32 px-5 sm:px-8 border-t border-[#C9A45C]/15"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header + Category Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-white/10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.3em] text-[#C9A45C] uppercase mb-3">
              Bespoke Capabilities
            </p>
            <h2
              id="services-heading"
              className="font-display text-3xl sm:text-5xl font-bold tracking-[0.06em] text-[#F5F3EE] text-balance"
            >
              OUR SERVICES
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#9A9892] leading-relaxed max-w-xl">
              Precision exterior transformations, tailored cabin craftsmanship, and studio-grade
              surface protection engineered for luxury and performance vehicles.
            </p>
          </div>

          {/* Interactive Category Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter services by category"
            className="flex flex-wrap items-center gap-2"
          >
            {SERVICE_FILTERS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`min-h-[40px] px-4 py-2 text-[11px] font-semibold tracking-[0.2em] transition-all duration-200 border whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] ${
                    isActive
                      ? 'border-[#C9A45C] bg-[#C9A45C]/15 text-[#F3DFB1] shadow-[0_0_20px_rgba(201,164,92,0.18)]'
                      : 'border-white/10 bg-[#0C0C0F] text-[#9A9892] hover:border-[#C9A45C]/45 hover:text-[#F5F3EE]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Cinematic Service Blocks */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-6">
          {visibleServices.map((service, index) => {
            const isWideBlock =
              activeFilter === 'ALL'
                ? index === 0 || index === 3 || index === 4 || index === 7
                : visibleServices.length % 2 === 1 && index === 0;
            const spanClass = isWideBlock ? 'md:col-span-7' : 'md:col-span-5';

            const imageSrc = SERVICE_IMAGES[service.id];

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: Math.min(index * 0.05, 0.25) }}
                className={`${spanClass} group relative min-h-[360px] sm:min-h-[410px] overflow-hidden border border-[#C9A45C]/22 bg-[#0B0B0E] transition-all duration-300 hover:border-[#E5C98B]/70 hover:shadow-[0_0_48px_rgba(201,164,92,0.16)]`}
              >
                {/* Parallax Automotive Photography */}
                <ParallaxImage
                  src={imageSrc}
                  alt={`${service.title} at CAR EMPIRE Dubai`}
                  maxShiftPx={26}
                  imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Measured Contrast Scrim */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#050506] via-[#050506]/55 to-[#050506]/70 transition-opacity duration-300 group-hover:opacity-90"
                />

                {/* Subtle Gold Rim Glow on Hover */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{
                    boxShadow: 'inset 0 0 42px rgba(201, 164, 92, 0.18)',
                  }}
                />

                {/* Foreground Content */}
                <button
                  type="button"
                  onClick={() => setActiveModalService(service)}
                  aria-label={`View details for ${service.number} ${service.title}`}
                  className="relative z-10 flex h-full w-full flex-col justify-between p-7 sm:p-9 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C9A45C]"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-mono-tabular text-4xl sm:text-5xl font-medium tracking-tight text-metallic-gold opacity-90 transition-opacity duration-300 group-hover:opacity-100">
                      {service.number}
                    </span>

                    <span className="text-[11px] font-semibold tracking-[0.24em] text-[#D8C294] uppercase pt-2">
                      {service.primaryCategoryLabel}
                    </span>
                  </div>

                  <div className="mt-auto pt-16 transition-transform duration-300 ease-out group-hover:-translate-y-1.5">
                    <h3 className="font-display text-xl sm:text-2xl font-bold tracking-[0.08em] text-[#F5F3EE] text-balance">
                      {service.number} — {service.title}
                    </h3>

                    <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#C7C3BA]">
                      {service.shortDescription}
                    </p>

                    <div className="mt-5 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] text-[#E5C98B] uppercase">
                      <span>Explore Craft</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                </button>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Service Specification Modal */}
      {activeModalService && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 sm:p-6"
          onClick={() => setActiveModalService(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl overflow-hidden border border-[#C9A45C]/45 bg-[#0A0A0D] shadow-[0_24px_80px_rgba(0,0,0,0.85)]"
          >
            <div className="relative h-56 sm:h-64 w-full overflow-hidden">
              <img
                src={SERVICE_IMAGES[activeModalService.id]}
                alt={activeModalService.title}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0A0A0D] via-[#0A0A0D]/55 to-transparent"
              />
              <button
                type="button"
                onClick={() => setActiveModalService(null)}
                aria-label="Close service details"
                className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center border border-white/20 bg-black/70 text-[#F5F3EE] transition-colors hover:border-[#C9A45C] hover:text-[#E5C98B]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <p className="text-[11px] font-semibold tracking-[0.26em] text-[#C9A45C] uppercase">
                {activeModalService.primaryCategoryLabel}
              </p>
              <h3
                id="service-modal-title"
                className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-[0.06em] text-[#F5F3EE]"
              >
                {activeModalService.number} — {activeModalService.title}
              </h3>
              <p className="mt-3 text-sm sm:text-base text-[#C7C3BA] leading-relaxed">
                {activeModalService.shortDescription}
              </p>

              <ul className="mt-6 space-y-3 border-t border-white/10 pt-5">
                {activeModalService.detailPoints.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm text-[#D8D4CC]">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A45C]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setActiveModalService(null)}
                  className="min-h-[44px] border border-white/15 px-5 py-2.5 text-xs font-semibold tracking-[0.18em] text-[#9A9892] transition-colors hover:border-white/35 hover:text-[#F5F3EE]"
                >
                  CLOSE
                </button>
                <button
                  type="button"
                  onClick={() => handleInquire(activeModalService)}
                  className="gold-shimmer-sweep min-h-[44px] border border-[#C9A45C] bg-[#0C0C0F] px-6 py-2.5 text-xs font-semibold tracking-[0.2em] text-[#E5C98B] transition-all hover:bg-[#C9A45C]/15"
                >
                  INQUIRE ABOUT THIS SERVICE
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
