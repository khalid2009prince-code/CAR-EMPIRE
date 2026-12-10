import { useEffect, useState, type FormEvent } from 'react';
import { Check, Copy, Mail, MapPin, Send } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { WhatsAppIcon } from './WhatsAppIcon';
import {
  SERVICES_CATALOG,
  buildWhatsAppUrl,
  validateConsultationForm,
  type ConsultationFormValues,
} from '../utils/services';

interface ContactSectionProps {
  selectedBrand: string;
  selectedService: string;
}

const WHATSAPP_NUMBERS = [
  { display: '+971 50 367 1992', raw: '971503671992' },
  { display: '+971 55 129 5646', raw: '971551295646' },
];

const EMAIL_ADDRESS = 'carempireuae@gmail.com';

export function ContactSection({ selectedBrand, selectedService }: ContactSectionProps) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof ConsultationFormValues, string>>>({});
  const [formValues, setFormValues] = useState<ConsultationFormValues>({
    name: '',
    phone: '',
    vehicle: '',
    service: selectedService || '',
    brand: selectedBrand || '',
    notes: '',
  });

  useEffect(() => {
    if (selectedBrand) {
      setFormValues((prev) => ({
        ...prev,
        brand: selectedBrand,
        vehicle: prev.vehicle ? prev.vehicle : selectedBrand,
      }));
    }
  }, [selectedBrand]);

  useEffect(() => {
    if (selectedService) {
      setFormValues((prev) => ({
        ...prev,
        service: selectedService,
      }));
    }
  }, [selectedService]);

  const handleCopy = async (value: string, key: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 2200);
    } catch {
      // Fallback for restricted clipboard contexts
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 2200);
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const result = validateConsultationForm(formValues);
    if (!result.valid) {
      setErrors(result.errors);
      setSubmitted(false);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const directWhatsAppUrl = buildWhatsAppUrl(
    WHATSAPP_NUMBERS[0].raw,
    submitted ? formValues : undefined
  );

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative bg-[#F8F6F1]/82 dark:bg-[#050506]/25 py-24 sm:py-32 px-5 sm:px-8 border-t border-[#C9A45C]/25 dark:border-[#C9A45C]/15"
    >
      <div className="mx-auto max-w-7xl">
        {/* Top Centered Logo & Headline */}
        <div className="flex flex-col items-center text-center mb-16">
          <BrandLogo size="lg" glow className="mb-6" />
          <div className="inline-flex items-center justify-center gap-3 mb-3.5">
            <span aria-hidden="true" className="h-px w-8 bg-[#B58E43] dark:bg-[#C9A45C]" />
            <p className="text-[11px] font-semibold tracking-[0.3em] text-[#9A742F] dark:text-[#C9A45C] uppercase">
              Private Consultation
            </p>
            <span aria-hidden="true" className="h-px w-8 bg-[#B58E43] dark:bg-[#C9A45C]" />
          </div>
          <h2
            id="contact-heading"
            className="font-display text-3xl sm:text-4xl lg:text-[46px] font-bold tracking-[0.05em] leading-[1.08] text-[#161618] dark:text-[#F5F3EE]"
          >
            CONTACT CAR EMPIRE
          </h2>
        </div>

        {/* Contact Grid: Direct Channels + Consultation Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Direct Channels */}
          <div className="lg:col-span-5 flex flex-col justify-between border border-[#DDD5C5] dark:border-[#C9A45C]/25 bg-white/95 dark:bg-[#0A0A0D]/92 backdrop-blur-sm shadow-[0_14px_40px_rgba(20,18,14,0.06)] dark:shadow-none p-7 sm:p-9 space-y-8">
            {/* WHATSAPP */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center border border-[#C9A45C]/45 dark:border-[#C9A45C]/35 bg-[#FAF6EC] dark:bg-[#121216] text-[#9A742F] dark:text-[#E5C98B]">
                  <WhatsAppIcon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-xs font-bold tracking-[0.26em] text-[#9A742F] dark:text-[#E5C98B]">
                    WHATSAPP
                  </h3>
                  <p className="text-xs text-[#615D55] dark:text-[#B0ACA3]">Direct studio consultation</p>
                </div>
              </div>

              <div className="space-y-3 pl-1">
                {WHATSAPP_NUMBERS.map((num) => (
                  <div
                    key={num.raw}
                    className="flex items-center justify-between gap-3 border border-[#E5DEC9] dark:border-white/14 bg-[#FAF8F4] dark:bg-[#0E0E12] px-4 py-3 transition-colors duration-200 hover:border-[#B58E43] dark:hover:border-[#C9A45C]/50"
                  >
                    <a
                      href={buildWhatsAppUrl(num.raw)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2.5 text-sm sm:text-base font-medium tracking-wider text-[#161618] dark:text-[#F5F3EE] hover:text-[#9A742F] dark:hover:text-[#E5C98B] transition-colors font-mono-tabular"
                    >
                      <WhatsAppIcon className="h-4 w-4 text-[#9A742F] dark:text-[#C9A45C]" />
                      <span>{num.display}</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => handleCopy(num.display, num.raw)}
                      aria-label={`Copy WhatsApp number ${num.display}`}
                      className="inline-flex min-h-[36px] items-center gap-1.5 border border-black/12 dark:border-white/12 bg-white dark:bg-transparent px-3 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-[#4E4B44] dark:text-[#B9B5AC] transition-colors hover:border-[#B58E43] dark:hover:border-[#C9A45C]/50 hover:text-[#9A742F] dark:hover:text-[#E5C98B]"
                    >
                      {copiedKey === num.raw ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#9A742F] dark:text-[#E5C98B]" />
                          <span className="text-[#9A742F] dark:text-[#E5C98B]">COPIED</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>COPY</span>
                        </>
                      )}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="h-px bg-black/10 dark:bg-white/10" />

            {/* EMAIL */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center border border-[#C9A45C]/45 dark:border-[#C9A45C]/35 bg-[#FAF6EC] dark:bg-[#121216] text-[#9A742F] dark:text-[#E5C98B]">
                  <Mail className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-xs font-bold tracking-[0.26em] text-[#9A742F] dark:text-[#E5C98B]">
                    EMAIL
                  </h3>
                  <p className="text-xs text-[#615D55] dark:text-[#B0ACA3]">Project briefs &amp; inquiries</p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 border border-[#E5DEC9] dark:border-white/14 bg-[#FAF8F4] dark:bg-[#0E0E12] px-4 py-3 transition-colors duration-200 hover:border-[#B58E43] dark:hover:border-[#C9A45C]/50">
                <a
                  href={`mailto:${EMAIL_ADDRESS}`}
                  className="truncate text-sm sm:text-base font-medium text-[#161618] dark:text-[#F5F3EE] hover:text-[#9A742F] dark:hover:text-[#E5C98B] transition-colors"
                >
                  {EMAIL_ADDRESS}
                </a>

                <button
                  type="button"
                  onClick={() => handleCopy(EMAIL_ADDRESS, 'email')}
                  aria-label="Copy email address carempireuae@gmail.com"
                  className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 border border-black/12 dark:border-white/12 bg-white dark:bg-transparent px-3 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-[#4E4B44] dark:text-[#B9B5AC] transition-colors hover:border-[#B58E43] dark:hover:border-[#C9A45C]/50 hover:text-[#9A742F] dark:hover:text-[#E5C98B]"
                >
                  {copiedKey === 'email' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#9A742F] dark:text-[#E5C98B]" />
                      <span className="text-[#9A742F] dark:text-[#E5C98B]">COPIED</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>COPY</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="h-px bg-black/10 dark:bg-white/10" />

            {/* LOCATION */}
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center border border-[#C9A45C]/45 dark:border-[#C9A45C]/35 bg-[#FAF6EC] dark:bg-[#121216] text-[#9A742F] dark:text-[#E5C98B]">
                <MapPin className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-display text-xs font-bold tracking-[0.26em] text-[#9A742F] dark:text-[#E5C98B]">
                  LOCATION
                </h3>
                <p className="mt-0.5 text-sm sm:text-base font-medium text-[#161618] dark:text-[#F5F3EE]">
                  Dubai, UAE
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Build Inquiry Form */}
          <div className="lg:col-span-7 border border-[#DDD5C5] dark:border-[#C9A45C]/25 bg-white/95 dark:bg-[#0A0A0D]/92 backdrop-blur-sm shadow-[0_14px_40px_rgba(20,18,14,0.06)] dark:shadow-none p-7 sm:p-9">
            <h3 className="font-display text-xl sm:text-2xl font-bold tracking-[0.06em] text-[#161618] dark:text-[#F5F3EE]">
              REQUEST A CUSTOMIZATION BRIEF
            </h3>
            <p className="mt-2 text-sm text-[#58544C] dark:text-[#B0ACA3] leading-relaxed">
              Share your vehicle and desired upgrades. Our team will respond directly via WhatsApp
              or email.
            </p>

            {submitted ? (
              <div
                data-testid="consultation-success"
                className="mt-8 border border-[#B58E43]/60 dark:border-[#C9A45C]/50 bg-[#FAF6EC] dark:bg-[#11100C] p-6 sm:p-8 space-y-5"
              >
                <div className="flex items-center gap-3 text-[#9A742F] dark:text-[#E5C98B]">
                  <Check className="h-5 w-5" />
                  <h4 className="font-display text-lg font-bold tracking-[0.1em]">
                    CONSULTATION BRIEF PREPARED
                  </h4>
                </div>
                <p className="text-sm text-[#3A3732] dark:text-[#D8D4CC] leading-relaxed">
                  Thank you, <span className="text-[#161618] dark:text-[#F5F3EE] font-semibold">{formValues.name}</span>.
                  Your inquiry for{' '}
                  <span className="text-[#9A742F] dark:text-[#E5C98B] font-semibold">{formValues.vehicle}</span> (
                  {formValues.service}) is ready. Launch WhatsApp below to send your specification
                  directly to our Dubai studio team.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={directWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="gold-shimmer-sweep inline-flex min-h-[44px] items-center gap-2.5 border border-[#9E7832]/85 dark:border-[#C9A45C] bg-gradient-to-r from-[#E5C98B] via-[#C9A45C] to-[#D8B56A] dark:bg-none dark:bg-[#050506] px-6 py-3 text-xs font-extrabold dark:font-semibold tracking-[0.2em] text-[#090A0D] dark:text-[#F3DFB1] shadow-[0_8px_24px_rgba(181,142,67,0.25)] dark:shadow-none transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 dark:hover:brightness-100 dark:hover:bg-[#C9A45C] dark:hover:text-[#050506]"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    <span>SEND VIA WHATSAPP</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="min-h-[44px] border border-black/15 dark:border-white/15 px-5 py-3 text-xs font-semibold tracking-[0.18em] text-[#4E4B44] dark:text-[#B9B5AC] hover:border-black/35 dark:hover:border-white/35 hover:text-[#161618] dark:hover:text-[#F5F3EE]"
                  >
                    EDIT BRIEF
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[11px] font-semibold tracking-[0.2em] text-[#9A742F] dark:text-[#C9A45C] uppercase mb-2"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      aria-invalid={Boolean(errors.name)}
                      value={formValues.name}
                      onChange={(e) => setFormValues({ ...formValues, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full min-h-[46px] border border-[#DDD5C5] dark:border-white/14 bg-[#FAF8F4] dark:bg-[#0E0E12] px-4 py-3 text-sm text-[#161618] dark:text-[#F5F3EE] placeholder:text-[#8E8980] dark:placeholder:text-[#6E6B65] transition-all duration-200 focus:border-[#B58E43] dark:focus:border-[#C9A45C] focus:ring-2 focus:ring-[#C9A45C]/25 focus:outline-none"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-[#C0442B] dark:text-[#E88D72]">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-[11px] font-semibold tracking-[0.2em] text-[#9A742F] dark:text-[#C9A45C] uppercase mb-2"
                    >
                      Phone / WhatsApp
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      aria-invalid={Boolean(errors.phone)}
                      value={formValues.phone}
                      onChange={(e) => setFormValues({ ...formValues, phone: e.target.value })}
                      placeholder="+971 50 000 0000"
                      className="w-full min-h-[46px] border border-[#DDD5C5] dark:border-white/14 bg-[#FAF8F4] dark:bg-[#0E0E12] px-4 py-3 text-sm text-[#161618] dark:text-[#F5F3EE] placeholder:text-[#8E8980] dark:placeholder:text-[#6E6B65] transition-all duration-200 focus:border-[#B58E43] dark:focus:border-[#C9A45C] focus:ring-2 focus:ring-[#C9A45C]/25 focus:outline-none"
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs text-[#C0442B] dark:text-[#E88D72]">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-vehicle"
                      className="block text-[11px] font-semibold tracking-[0.2em] text-[#9A742F] dark:text-[#C9A45C] uppercase mb-2"
                    >
                      Vehicle Make &amp; Model
                    </label>
                    <input
                      id="contact-vehicle"
                      type="text"
                      aria-invalid={Boolean(errors.vehicle)}
                      value={formValues.vehicle}
                      onChange={(e) => setFormValues({ ...formValues, vehicle: e.target.value })}
                      placeholder="e.g. Porsche 911 GT3 / Range Rover"
                      className="w-full min-h-[46px] border border-[#DDD5C5] dark:border-white/14 bg-[#FAF8F4] dark:bg-[#0E0E12] px-4 py-3 text-sm text-[#161618] dark:text-[#F5F3EE] placeholder:text-[#8E8980] dark:placeholder:text-[#6E6B65] transition-all duration-200 focus:border-[#B58E43] dark:focus:border-[#C9A45C] focus:ring-2 focus:ring-[#C9A45C]/25 focus:outline-none"
                    />
                    {errors.vehicle && (
                      <p className="mt-1.5 text-xs text-[#C0442B] dark:text-[#E88D72]">{errors.vehicle}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block text-[11px] font-semibold tracking-[0.2em] text-[#9A742F] dark:text-[#C9A45C] uppercase mb-2"
                    >
                      Primary Service
                    </label>
                    <select
                      id="contact-service"
                      aria-invalid={Boolean(errors.service)}
                      value={formValues.service}
                      onChange={(e) => setFormValues({ ...formValues, service: e.target.value })}
                      className="w-full min-h-[46px] border border-[#DDD5C5] dark:border-white/14 bg-[#FAF8F4] dark:bg-[#0E0E12] px-4 py-3 text-sm text-[#161618] dark:text-[#F5F3EE] transition-all duration-200 focus:border-[#B58E43] dark:focus:border-[#C9A45C] focus:ring-2 focus:ring-[#C9A45C]/25 focus:outline-none"
                    >
                      <option value="">Select a service</option>
                      {SERVICES_CATALOG.map((service) => {
                        const label = `${service.number} — ${service.title}`;
                        return (
                          <option key={service.id} value={label}>
                            {label}
                          </option>
                        );
                      })}
                    </select>
                    {errors.service && (
                      <p className="mt-1.5 text-xs text-[#C0442B] dark:text-[#E88D72]">{errors.service}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-notes"
                    className="block text-[11px] font-semibold tracking-[0.2em] text-[#9A742F] dark:text-[#C9A45C] uppercase mb-2"
                  >
                    Customization Vision (Optional)
                  </label>
                  <textarea
                    id="contact-notes"
                    rows={3}
                    value={formValues.notes}
                    onChange={(e) => setFormValues({ ...formValues, notes: e.target.value })}
                    placeholder="Preferred finishes, stitch pattern, wrap tone, or timeline..."
                    className="w-full border border-[#DDD5C5] dark:border-white/14 bg-[#FAF8F4] dark:bg-[#0E0E12] px-4 py-3 text-sm text-[#161618] dark:text-[#F5F3EE] placeholder:text-[#8E8980] dark:placeholder:text-[#6E6B65] transition-all duration-200 focus:border-[#B58E43] dark:focus:border-[#C9A45C] focus:ring-2 focus:ring-[#C9A45C]/25 focus:outline-none"
                  />
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="gold-shimmer-sweep inline-flex min-h-[48px] items-center justify-center gap-3 border border-[#9E7832]/85 dark:border-[#C9A45C] bg-gradient-to-r from-[#E5C98B] via-[#C9A45C] to-[#D8B56A] dark:bg-none dark:bg-[#050506] px-7 py-3.5 text-xs font-extrabold dark:font-semibold tracking-[0.22em] text-[#090A0D] dark:text-[#F3DFB1] shadow-[0_8px_24px_rgba(166,127,54,0.22)] dark:shadow-none transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 dark:hover:brightness-100 dark:hover:bg-[#C9A45C] dark:hover:text-[#050506] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C]"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>SUBMIT CONSULTATION BRIEF</span>
                  </button>

                  <a
                    href={buildWhatsAppUrl(WHATSAPP_NUMBERS[0].raw)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-[#9A742F] dark:text-[#C9A45C] hover:text-[#6D4F19] dark:hover:text-[#F3DFB1] transition-colors"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    <span>OR MESSAGE DIRECTLY ON WHATSAPP</span>
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
