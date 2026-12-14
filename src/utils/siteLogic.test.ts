import test from 'node:test';
import assert from 'node:assert/strict';
import {
  formatBriefAsEnquiryNotes,
  getPageMeta,
  isValidCapabilityId,
  normalizeRoute,
  validateEmail,
  validateEnquiryForm,
  validateScopeBriefInput,
} from './siteLogic';

test('normalizeRoute maps valid and trailing-slash routes accurately', () => {
  assert.equal(normalizeRoute('/'), '/');
  assert.equal(normalizeRoute('/about/'), '/about');
  assert.equal(normalizeRoute('/capabilities'), '/capabilities');
  assert.equal(normalizeRoute('/projects'), '/projects');
  assert.equal(normalizeRoute('/contact'), '/contact');
  assert.equal(normalizeRoute('/non-existent-page'), '/');
});

test('getPageMeta returns distinct metadata per route', () => {
  const home = getPageMeta('/');
  const caps = getPageMeta('/capabilities');
  assert.ok(home.title.includes('InfraEvents'));
  assert.ok(caps.title.includes('Capabilities'));
  assert.notEqual(home.description, caps.description);
});

test('isValidCapabilityId validates all five official pillars', () => {
  assert.equal(isValidCapabilityId('kitchens'), true);
  assert.equal(isValidCapabilityId('structures'), true);
  assert.equal(isValidCapabilityId('power'), true);
  assert.equal(isValidCapabilityId('plumbing'), true);
  assert.equal(isValidCapabilityId('logistics'), true);
  assert.equal(isValidCapabilityId('lighting'), false);
});

test('validateEmail enforces realistic work email structure', () => {
  assert.equal(validateEmail('operations@venue.com.au'), true);
  assert.equal(validateEmail('invalid-email'), false);
  assert.equal(validateEmail('name@domain'), false);
});

test('validateEnquiryForm catches missing required fields and passes valid payloads', () => {
  const invalidResult = validateEnquiryForm({
    fullName: '',
    organisation: 'M',
    email: 'not-an-email',
    phone: '123',
    eventSector: '',
    location: '',
    timeframe: '',
    capabilities: [],
    notes: 'Short',
  });
  assert.equal(invalidResult.valid, false);
  assert.ok(invalidResult.errors.fullName);
  assert.ok(invalidResult.errors.organisation);
  assert.ok(invalidResult.errors.email);
  assert.ok(invalidResult.errors.phone);
  assert.ok(invalidResult.errors.eventSector);
  assert.ok(invalidResult.errors.capabilities);
  assert.ok(invalidResult.errors.notes);

  const validResult = validateEnquiryForm({
    fullName: 'Claire Henderson',
    organisation: 'Metro Stadium Operations',
    email: 'claire.henderson@example.com.au',
    phone: '0400 123 456',
    eventSector: 'Sporting & Stadiums',
    location: 'Melbourne, VIC',
    timeframe: 'November',
    capabilities: ['kitchens', 'power'],
    notes: 'Seeking integrated temporary kitchen compound and power tie-in for a 4-day tournament.',
  });
  assert.equal(validResult.valid, true);
  assert.deepEqual(validResult.errors, {});
});

test('validateScopeBriefInput requires core scoping parameters', () => {
  assert.ok(
    validateScopeBriefInput({
      eventType: '',
      attendeesOrCovers: '2500 covers/day',
      siteEnvironment: 'Greenfield Parkland',
      durationDays: '3',
      requiredCapabilities: ['kitchens'],
      siteConstraints: '',
    })
  );

  assert.equal(
    validateScopeBriefInput({
      eventType: 'Major Sporting Event',
      attendeesOrCovers: '3,000 covers/day',
      siteEnvironment: 'Stadium Precint Hardstand',
      durationDays: '4',
      requiredCapabilities: ['kitchens', 'power', 'plumbing'],
      siteConstraints: 'Overnight bump-in only',
    }),
    null
  );
});

test('formatBriefAsEnquiryNotes serializes scope brief cleanly for enquiry attachment', () => {
  const text = formatBriefAsEnquiryNotes(
    {
      summary: 'Integrated 2-zone production kitchen and cold-chain hub.',
      primaryKitchenSpec: ['Modular combi cooking line', 'Dual walk-in cold rooms'],
      integratedDependencies: [
        { capability: 'Power & Equipment', coordinationFocus: 'Three-phase 250A distribution' },
      ],
      siteInspectionChecklist: ['Verify hardstand load rating'],
      recommendedBumpInApproach: 'Staged overnight delivery prior to structure handover.',
    },
    {
      eventType: 'Major Sporting Event',
      attendeesOrCovers: '3,000 covers/day',
      siteEnvironment: 'Stadium Hardstand',
      durationDays: '4',
      requiredCapabilities: ['kitchens', 'power'],
      siteConstraints: 'Overnight access',
    }
  );
  assert.ok(text.includes('Major Sporting Event'));
  assert.ok(text.includes('Event Kitchens, Power & Equipment'));
  assert.ok(text.includes('Three-phase 250A distribution'));
});
