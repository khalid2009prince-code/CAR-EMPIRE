export type ServiceCategory = 'EXTERIOR' | 'INTERIOR' | 'PROTECTION' | 'DETAILING';
export type ServiceFilter = 'ALL' | ServiceCategory;

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  detailPoints: string[];
  categories: ServiceCategory[];
  primaryCategoryLabel: string;
  featured?: boolean;
}

export const SERVICE_FILTERS: { id: ServiceFilter; label: string }[] = [
  { id: 'ALL', label: 'ALL SERVICES' },
  { id: 'EXTERIOR', label: 'EXTERIOR' },
  { id: 'INTERIOR', label: 'INTERIOR' },
  { id: 'PROTECTION', label: 'PROTECTION' },
  { id: 'DETAILING', label: 'DETAILING' },
];

export const SERVICES_CATALOG: ServiceItem[] = [
  {
    id: 'facelift',
    number: '01',
    title: 'INTERIOR & EXTERIOR FACELIFT',
    shortDescription:
      'Complete interior and exterior transformation. Modernize the appearance of your vehicle with premium styling upgrades and detailed finishing.',
    detailPoints: [
      'Full front & rear conversion kits, aero diffusers, and bespoke trim packages',
      'Modernized cabin architecture, steering upgrades, and ambient integration',
      'Factory-grade panel alignment and precision finishing throughout',
    ],
    categories: ['EXTERIOR', 'INTERIOR'],
    primaryCategoryLabel: 'EXTERIOR · INTERIOR',
    featured: true,
  },
  {
    id: 'wrap',
    number: '02',
    title: 'WRAP',
    shortDescription:
      'Premium vehicle wrapping with high-quality finishes and precise installation.',
    detailPoints: [
      'Satin, stealth matte, liquid metallic, and bespoke color-change films',
      'Seamless edge tucking with hidden terminations across complex body lines',
      'Reversible surface transformation tailored to luxury and exotic chassis',
    ],
    categories: ['EXTERIOR'],
    primaryCategoryLabel: 'EXTERIOR',
  },
  {
    id: 'ppf',
    number: '03',
    title: 'PPF',
    shortDescription:
      "Paint Protection Film for protecting the vehicle's original paint while maintaining a premium finish.",
    detailPoints: [
      'Optically clear gloss or stealth satin conversion protection films',
      'Self-healing topcoat engineered against road debris, sand, and UV exposure',
      'Precision-wrapped edges for virtually invisible coverage',
    ],
    categories: ['EXTERIOR', 'PROTECTION'],
    primaryCategoryLabel: 'EXTERIOR · PROTECTION',
  },
  {
    id: 'tint',
    number: '04',
    title: 'WINDOW TINT',
    shortDescription:
      'Premium automotive window tinting with a clean, sophisticated appearance.',
    detailPoints: [
      'High-clarity heat and infrared rejection tailored for UAE climate conditions',
      'Deep, uniform charcoal aesthetic with zero signal interference',
      'Micro-edge finishing for a seamless factory-glass appearance',
    ],
    categories: ['EXTERIOR', 'PROTECTION'],
    primaryCategoryLabel: 'EXTERIOR · PROTECTION',
  },
  {
    id: 'ceramic',
    number: '05',
    title: 'CERAMIC COATING',
    shortDescription:
      'High-end ceramic protection designed to enhance gloss and provide long-lasting surface protection.',
    detailPoints: [
      'Deep liquid-mirror clarity and intense hydrophobic water beading',
      'Chemical, UV, and oxidation resistance across paintwork, wheels, and calipers',
      'Simplified maintenance while preserving showroom depth',
    ],
    categories: ['EXTERIOR', 'PROTECTION'],
    primaryCategoryLabel: 'EXTERIOR · PROTECTION',
  },
  {
    id: 'stitching',
    number: '06',
    title: 'CUSTOM SEAT STITCHING',
    shortDescription:
      'Custom interior seat stitching and detailing. Premium materials. Custom patterns. Luxury finishing.',
    detailPoints: [
      'Fine automotive leathers, Alcantara inserts, and contrast metallic threads',
      'Bespoke diamond, honeycomb, and sculptural OEM+ stitch geometries',
      'Tailored bolsters, headrests, armrests, and door-card integration',
    ],
    categories: ['INTERIOR'],
    primaryCategoryLabel: 'INTERIOR',
    featured: true,
  },
  {
    id: 'polishing',
    number: '07',
    title: 'CAR POLISHING',
    shortDescription:
      'Professional paint polishing to restore clarity, gloss and depth.',
    detailPoints: [
      'Multi-stage machine paint correction removing swirls, haze, and micro-marring',
      'Controlled depth inspection to preserve clear-coat integrity',
      'Optical refinement preparing surfaces for PPF or ceramic protection',
    ],
    categories: ['DETAILING'],
    primaryCategoryLabel: 'DETAILING',
  },
  {
    id: 'detailing',
    number: '08',
    title: 'CAR DETAILING',
    shortDescription:
      'Complete premium automotive detailing with meticulous attention to every surface and detail.',
    detailPoints: [
      'Deep cabin conditioning for leather, carbon fiber, suede, and anodized trim',
      'Wheel-barrel, brake-caliper, engine-bay, and exterior crevice restoration',
      'Concours-grade finishing inside a dedicated studio environment',
    ],
    categories: ['DETAILING'],
    primaryCategoryLabel: 'DETAILING',
  },
];

export function filterServices(
  services: ServiceItem[],
  activeFilter: ServiceFilter
): ServiceItem[] {
  if (activeFilter === 'ALL') return services;
  return services.filter((service) => service.categories.includes(activeFilter));
}

export interface ConsultationFormValues {
  name: string;
  phone: string;
  vehicle: string;
  service: string;
  brand: string;
  notes: string;
}

export interface ConsultationValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ConsultationFormValues, string>>;
}

export function validateConsultationForm(
  values: ConsultationFormValues
): ConsultationValidationResult {
  const errors: Partial<Record<keyof ConsultationFormValues, string>> = {};

  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your name.';
  }

  const normalizedPhone = values.phone.replace(/[\s()-]/g, '');
  if (!normalizedPhone || !/^\+?\d{7,15}$/.test(normalizedPhone)) {
    errors.phone = 'Please enter a valid phone or WhatsApp number.';
  }

  if (!values.vehicle.trim() || values.vehicle.trim().length < 2) {
    errors.vehicle = 'Please enter your vehicle make and model.';
  }

  if (!values.service.trim()) {
    errors.service = 'Please select a service.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export const PRIMARY_WHATSAPP_NUMBER = '971503671992';

export const FREE_CONSULTATION_WHATSAPP_MESSAGE =
  "Hello! I'm interested in your automotive services and would like to get a free consultation. Could you please share more details?";

export function buildFreeConsultationWhatsAppUrl(
  phoneDigits: string = PRIMARY_WHATSAPP_NUMBER
): string {
  const cleanDigits = phoneDigits.replace(/\D/g, '');
  return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(
    FREE_CONSULTATION_WHATSAPP_MESSAGE
  )}`;
}

export function getServiceCategoryCounts(
  services: ServiceItem[]
): Record<ServiceFilter, number> {
  return {
    ALL: services.length,
    EXTERIOR: services.filter((s) => s.categories.includes('EXTERIOR')).length,
    INTERIOR: services.filter((s) => s.categories.includes('INTERIOR')).length,
    PROTECTION: services.filter((s) => s.categories.includes('PROTECTION')).length,
    DETAILING: services.filter((s) => s.categories.includes('DETAILING')).length,
  };
}

export function buildWhatsAppUrl(
  phoneDigits: string,
  values?: Partial<ConsultationFormValues>
): string {
  const cleanDigits = phoneDigits.replace(/\D/g, '');
  if (!values || (!values.vehicle && !values.service && !values.name)) {
    const defaultText = encodeURIComponent(
      'Hello CAR EMPIRE, I would like to inquire about customizing my vehicle.'
    );
    return `https://wa.me/${cleanDigits}?text=${defaultText}`;
  }

  const lines = [
    'Hello CAR EMPIRE,',
    values.name ? `Name: ${values.name.trim()}` : null,
    values.vehicle ? `Vehicle: ${values.vehicle.trim()}` : null,
    values.brand ? `Brand: ${values.brand.trim()}` : null,
    values.service ? `Service: ${values.service.trim()}` : null,
    values.notes?.trim() ? `Details: ${values.notes.trim()}` : null,
  ].filter(Boolean);

  return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(lines.join('\n'))}`;
}
