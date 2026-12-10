import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, X } from 'lucide-react';
import { motion } from 'motion/react';
import {
  SERVICE_FILTERS,
  SERVICES_CATALOG,
  filterServices,
  getServiceCategoryCounts,
  type ServiceFilter,
  type ServiceItem,
} from '../utils/services';
import { SERVICE_COMPARISON_MEDIA } from '../data/serviceMedia';
import { BeforeAfterSlider } from './BeforeAfterSlider';

interface ServicesSectionProps {
  onSelectServiceForInquiry: (serviceTitle: string) => void;
}

const CATEGORY_COUNTS = getServiceCategoryCounts(SERVICES_CATALOG);

export function ServicesSection({ onSelectServiceForInquiry }: ServicesSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ServiceFilter>('ALL');
  const [activeModalService, setActiveModalService] = useState<ServiceItem | null>(null);

  const visibleServices = filterServices(SERVICES_CATALOG, activeFilter);

  useEffect(() => {
    if (!activeModalService) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveModalService(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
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
      className="relative bg-[#F8F6F1]/82 dark:bg-[#050506]/28 py-24 sm:py-32 lg:py-36 px-5 sm:px-8 border-t border-[#C9A45C]/25 dark:border-[#C9A45C]/15"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header + Category Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-black/10 dark:border-white/10">
          <div className="max-w-lg">
            <div className="flex items-center gap-3 mb-3.5">
              <span aria-hidden="true" className="h-px w-8 bg-[#B58E43] dark:bg-[#C9A45C]" />
              <p className="text-[11px] font-semibold tracking-[0.3em] text-[#9A742F] dark:text-[#C9A45C] uppercase">
                Bespoke Capabilities
              </p>
            </div>
            <h2
              id="services-heading"
              className="font-display text-3xl sm:text-4xl lg:text-[46px] font-bold tracking-[0.05em] leading-[1.08] text-[#161618] dark:text-[#F5F3EE] text-balance"
            >
              OUR SERVICES
            </h2>
            <p className="mt-4 text-sm sm:text-[15px] text-[#524F48] dark:text-[#A8A49B] leading-[1.7]">
              Precision exterior transformations, tailored cabin craftsmanship, and studio-grade
              surface protection engineered for luxury and performance vehicles. Drag any slider to
              preview the transformation.
            </p>
          </div>

          {/* Interactive Category Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter services by category"
            className="flex flex-wrap xl:flex-nowrap items-center gap-2 lg:shrink-0"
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
                  className={`inline-flex min-h-[42px] items-center gap-1.5 px-3.5 py-2 text-[11px] font-semibold tracking-[0.16em] transition-all duration-200 border whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] ${
                    isActive
                      ? 'border-[#B58E43] dark:border-[#C9A45C] bg-[#C9A45C]/18 dark:bg-[#C9A45C]/16 text-[#6D4F19] dark:text-[#F3DFB1] shadow-[0_6px_18px_rgba(181,142,67,0.16)] dark:shadow-[0_0_22px_rgba(201,164,92,0.18)]'
                      : 'border-black/12 dark:border-white/12 bg-white/90 dark:bg-[#0C0C0F] text-[#524F48] dark:text-[#A8A49B] hover:-translate-y-0.5 hover:border-[#B58E43]/60 dark:hover:border-[#C9A45C]/50 hover:text-[#161618] dark:hover:text-[#F5F3EE]'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    aria-hidden="true"
                    className={`font-mono-tabular text-[10px] ${
                      isActive
                        ? 'text-[#8E6A26] dark:text-[#E5C98B]'
                        : 'text-[#8E8980] dark:text-[#74716B]'
                    }`}
                  >
                    {CATEGORY_COUNTS[tab.id]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Cinematic Service Blocks with Interactive Before & After Sliders */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-7">
          {visibleServices.map((service, index) => {
            const isWideBlock =
              activeFilter === 'ALL'
                ? index === 0 || index === 3 || index === 4 || index === 7
                : visibleServices.length % 2 === 1 && index === 0;
            const spanClass = isWideBlock ? 'md:col-span-7' : 'md:col-span-5';

            const comparison = SERVICE_COMPARISON_MEDIA[service.id];

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className={`${spanClass} group relative flex flex-col overflow-hidden border border-[#C9A45C]/35 dark:border-[#C9A45C]/24 bg-[#FFFFFF] dark:bg-[#0B0B0E] shadow-[0_14px_38px_rgba(20,18,14,0.08)] dark:shadow-none transition-[transform,border-color,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:border-[#B58E43] dark:hover:border-[#E5C98B]/70 hover:shadow-[0_22px_50px_rgba(166,127,54,0.16)] dark:hover:shadow-[0_18px_48px_rgba(0,0,0,0.65)]`}
              >
                {/* Interactive Before & After Showcase */}
                <BeforeAfterSlider
                  beforeSrc={comparison.before}
                  afterSrc={comparison.after}
                  beforeAlt={comparison.beforeAlt}
                  afterAlt={comparison.afterAlt}
                  serviceTitle={service.title}
                  initialPosition={comparison.initialSplit ?? 50}
                  className="aspect-[16/10] md:aspect-auto md:h-[300px] lg:h-[330px] border-b border-[#C9A45C]/25 dark:border-[#C9A45C]/20"
                />

                {/* Existing Service Details Trigger */}
                <button
                  type="button"
                  onClick={() => setActiveModalService(service)}
                  aria-label={`View details for ${service.number} ${service.title}`}
                  className="relative z-10 flex flex-1 w-full flex-col justify-between p-6 sm:p-7 text-left transition-colors duration-200 hover:bg-[#FAF7F0] dark:hover:bg-[#101015] focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C9A45C]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-mono-tabular text-2xl sm:text-[28px] font-semibold tracking-tight text-metallic-gold">
                        {service.number}
                      </span>

                      <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.24em] text-[#8E6A26] dark:text-[#D8C294] uppercase">
                        {service.primaryCategoryLabel}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-lg sm:text-[22px] font-bold tracking-[0.06em] leading-[1.2] text-[#161618] dark:text-[#F5F3EE] text-balance">
                      {service.number} — {service.title}
                    </h3>

                    <p className="mt-2.5 max-w-xl text-sm leading-[1.65] text-[#524F48] dark:text-[#B9B5AC]">
                      {service.shortDescription}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-black/8 dark:border-white/10 inline-flex items-center justify-between gap-2 text-xs font-semibold tracking-[0.22em] text-[#8E6A26] dark:text-[#E5C98B] uppercase">
                    <span className="inline-flex items-center gap-2">
                      <span>Explore Craft</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </span>
                    <span className="text-[10px] font-medium tracking-[0.18em] text-[#7A756C] dark:text-[#918E87]">
                      DRAG TO COMPARE
                    </span>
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 dark:bg-black/82 backdrop-blur-md p-4 sm:p-6"
          onClick={() => setActiveModalService(null)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl max-h-[92dvh] overflow-y-auto border border-[#C9A45C]/50 dark:border-[#C9A45C]/45 bg-[#FCFBF8] dark:bg-[#0A0A0D] shadow-[0_28px_90px_rgba(20,18,14,0.38)] dark:shadow-[0_28px_90px_rgba(0,0,0,0.85)]"
          >
            <div className="relative w-full">
              <BeforeAfterSlider
                beforeSrc={SERVICE_COMPARISON_MEDIA[activeModalService.id].before}
                afterSrc={SERVICE_COMPARISON_MEDIA[activeModalService.id].after}
                beforeAlt={SERVICE_COMPARISON_MEDIA[activeModalService.id].beforeAlt}
                afterAlt={SERVICE_COMPARISON_MEDIA[activeModalService.id].afterAlt}
                serviceTitle={`${activeModalService.title} modal preview`}
                initialPosition={SERVICE_COMPARISON_MEDIA[activeModalService.id].initialSplit ?? 50}
                afterLabelClassName="right-14"
                className="aspect-[16/9] border-b border-[#C9A45C]/25"
              />
              <button
                type="button"
                onClick={() => setActiveModalService(null)}
                aria-label="Close service details"
                className="absolute top-3 right-3 z-30 flex h-9 w-9 items-center justify-center border border-white/30 bg-black/75 text-[#F5F3EE] backdrop-blur-sm transition-colors hover:border-[#C9A45C] hover:text-[#E5C98B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <p className="text-[11px] font-semibold tracking-[0.26em] text-[#9A742F] dark:text-[#C9A45C] uppercase">
                {activeModalService.primaryCategoryLabel}
              </p>
              <h3
                id="service-modal-title"
                className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-[0.06em] text-[#161618] dark:text-[#F5F3EE]"
              >
                {activeModalService.number} — {activeModalService.title}
              </h3>
              <p className="mt-3 text-sm sm:text-[15px] text-[#524F48] dark:text-[#C7C3BA] leading-[1.7]">
                {activeModalService.shortDescription}
              </p>

              <ul className="mt-6 space-y-3 border-t border-black/10 dark:border-white/10 pt-5">
                {activeModalService.detailPoints.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm text-[#2F2D29] dark:text-[#D8D4CC] leading-relaxed">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#9A742F] dark:text-[#C9A45C]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setActiveModalService(null)}
                  className="min-h-[44px] border border-black/15 dark:border-white/15 px-5 py-2.5 text-xs font-semibold tracking-[0.18em] text-[#524F48] dark:text-[#A8A49B] transition-colors hover:border-black/35 dark:hover:border-white/35 hover:text-[#161618] dark:hover:text-[#F5F3EE]"
                >
                  CLOSE
                </button>
                <button
                  type="button"
                  onClick={() => handleInquire(activeModalService)}
                  className="gold-shimmer-sweep min-h-[44px] border border-[#9E7832]/80 dark:border-[#C9A45C] bg-gradient-to-r from-[#E5C98B] via-[#C9A45C] to-[#D8B56A] dark:bg-none dark:bg-[#0C0C0F] px-6 py-2.5 text-xs font-extrabold dark:font-semibold tracking-[0.2em] text-[#090A0D] dark:text-[#E5C98B] shadow-[0_8px_24px_rgba(181,142,67,0.25)] dark:shadow-none transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 dark:hover:brightness-100 dark:hover:bg-[#C9A45C] dark:hover:text-[#050506]"
                >
                  INQUIRE ABOUT THIS SERVICE
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
}
