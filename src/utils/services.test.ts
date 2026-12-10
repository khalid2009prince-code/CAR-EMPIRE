import test from 'node:test';
import assert from 'node:assert/strict';
import {
  FREE_CONSULTATION_WHATSAPP_MESSAGE,
  PRIMARY_WHATSAPP_NUMBER,
  SERVICES_CATALOG,
  buildFreeConsultationWhatsAppUrl,
  buildWhatsAppUrl,
  filterServices,
  getServiceCategoryCounts,
  validateConsultationForm,
} from './services';

test('filterServices returns expected items for every category', () => {
  assert.equal(filterServices(SERVICES_CATALOG, 'ALL').length, 8);
  assert.deepEqual(
    filterServices(SERVICES_CATALOG, 'EXTERIOR').map((s) => s.id),
    ['facelift', 'wrap', 'ppf', 'tint', 'ceramic']
  );
  assert.deepEqual(
    filterServices(SERVICES_CATALOG, 'INTERIOR').map((s) => s.id),
    ['facelift', 'stitching']
  );
  assert.deepEqual(
    filterServices(SERVICES_CATALOG, 'PROTECTION').map((s) => s.id),
    ['ppf', 'tint', 'ceramic']
  );
  assert.deepEqual(
    filterServices(SERVICES_CATALOG, 'DETAILING').map((s) => s.id),
    ['polishing', 'detailing']
  );
});

test('getServiceCategoryCounts returns accurate counts for every filter tab', () => {
  assert.deepEqual(getServiceCategoryCounts(SERVICES_CATALOG), {
    ALL: 8,
    EXTERIOR: 5,
    INTERIOR: 2,
    PROTECTION: 3,
    DETAILING: 2,
  });
});

test('validateConsultationForm rejects empty or invalid inputs and accepts valid data', () => {
  const invalid = validateConsultationForm({
    name: '',
    phone: 'abc',
    vehicle: '',
    service: '',
    brand: '',
    notes: '',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.phone);
  assert.ok(invalid.errors.vehicle);
  assert.ok(invalid.errors.service);

  const valid = validateConsultationForm({
    name: 'Tariq Al Mansoori',
    phone: '+971 55 129 5646',
    vehicle: 'Porsche 911 GT3 RS',
    service: '03 — PPF',
    brand: 'Porsche',
    notes: 'Full stealth satin PPF + ceramic',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('buildWhatsAppUrl generates properly encoded wa.me links', () => {
  const url = buildWhatsAppUrl('+971 55 129 5646', {
    name: 'Zayed',
    vehicle: 'Lamborghini Huracan',
    service: '02 — WRAP',
  });
  assert.ok(url.startsWith('https://wa.me/971551295646?text='));
  assert.ok(decodeURIComponent(url).includes('Lamborghini Huracan'));
});

test('buildFreeConsultationWhatsAppUrl encodes exact consultation welcome message with business number', () => {
  const url = buildFreeConsultationWhatsAppUrl();
  assert.equal(
    url,
    `https://wa.me/${PRIMARY_WHATSAPP_NUMBER}?text=${encodeURIComponent(
      FREE_CONSULTATION_WHATSAPP_MESSAGE
    )}`
  );
  assert.equal(
    decodeURIComponent(url.split('?text=')[1]),
    "Hello! I'm interested in your automotive services and would like to get a free consultation. Could you please share more details?"
  );
});
