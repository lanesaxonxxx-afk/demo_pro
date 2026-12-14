import { CAPABILITIES, PAGE_META, type CapabilityId, type PageRoute } from '../data/infraContent';

export interface EnquiryFormInput {
  fullName: string;
  organisation: string;
  email: string;
  phone: string;
  eventSector: string;
  location: string;
  timeframe: string;
  capabilities: CapabilityId[];
  notes: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof EnquiryFormInput, string>>;
}

export interface ScopeBriefRequest {
  eventType: string;
  attendeesOrCovers: string;
  siteEnvironment: string;
  durationDays: string;
  requiredCapabilities: CapabilityId[];
  siteConstraints: string;
}

export interface ScopeBriefResponse {
  summary: string;
  primaryKitchenSpec: string[];
  integratedDependencies: Array<{
    capability: string;
    coordinationFocus: string;
  }>;
  siteInspectionChecklist: string[];
  recommendedBumpInApproach: string;
}

const VALID_ROUTES: PageRoute[] = ['/', '/about', '/capabilities', '/projects', '/contact'];

export function normalizeRoute(pathname: string): PageRoute {
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  if (VALID_ROUTES.includes(cleaned as PageRoute)) {
    return cleaned as PageRoute;
  }
  return '/';
}

export function getPageMeta(route: PageRoute) {
  return PAGE_META[route] ?? PAGE_META['/'];
}

export function isValidCapabilityId(id: string): id is CapabilityId {
  return CAPABILITIES.some((cap) => cap.id === id);
}

export function validateEmail(email: string): boolean {
  const trimmed = email.trim();
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
}

export function validateEnquiryForm(input: EnquiryFormInput): ValidationResult {
  const errors: Partial<Record<keyof EnquiryFormInput, string>> = {};

  if (!input.fullName.trim() || input.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }
  if (!input.organisation.trim() || input.organisation.trim().length < 2) {
    errors.organisation = 'Please enter your organisation or venue name.';
  }
  if (!input.email.trim() || !validateEmail(input.email)) {
    errors.email = 'Please enter a valid work email address.';
  }
  if (input.phone.trim() && input.phone.replace(/[^\d+]/g, '').length < 8) {
    errors.phone = 'Please enter a valid contact phone number or leave blank.';
  }
  if (!input.eventSector.trim()) {
    errors.eventSector = 'Please select an event sector.';
  }
  if (input.capabilities.length === 0) {
    errors.capabilities = 'Select at least one capability area for your enquiry.';
  }
  if (!input.notes.trim() || input.notes.trim().length < 15) {
    errors.notes = 'Please provide a brief overview of your event requirements (at least 15 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateScopeBriefInput(input: ScopeBriefRequest): string | null {
  if (!input.eventType.trim()) {
    return 'Select or describe the event format.';
  }
  if (!input.attendeesOrCovers.trim()) {
    return 'Provide estimated guest scale or daily catering covers.';
  }
  if (!input.siteEnvironment.trim()) {
    return 'Select the site environment.';
  }
  if (input.requiredCapabilities.length === 0) {
    return 'Select at least one infrastructure pillar.';
  }
  return null;
}

export function formatBriefAsEnquiryNotes(brief: ScopeBriefResponse, input: ScopeBriefRequest): string {
  const capNames = input.requiredCapabilities
    .map((id) => CAPABILITIES.find((c) => c.id === id)?.shortTitle ?? id)
    .join(', ');

  return [
    `INFRASTRUCTURE SCOPE BRIEF (${input.eventType} · ${input.siteEnvironment})`,
    `Scale: ${input.attendeesOrCovers} | Duration: ${input.durationDays || 'TBC'}`,
    `Capabilities: ${capNames}`,
    '',
    `Summary: ${brief.summary}`,
    '',
    'Key Kitchen & Catering Scope:',
    ...brief.primaryKitchenSpec.map((item) => `- ${item}`),
    '',
    'Coordination Dependencies:',
    ...brief.integratedDependencies.map((dep) => `- ${dep.capability}: ${dep.coordinationFocus}`),
    '',
    `Delivery Approach: ${brief.recommendedBumpInApproach}`,
  ].join('\n');
}
