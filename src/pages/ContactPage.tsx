import { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Loader2, AlertCircle } from 'lucide-react';
import {
  CAPABILITIES,
  type CapabilityId,
  type ProjectScope,
} from '../data/infraContent';
import {
  formatBriefAsEnquiryNotes,
  validateEnquiryForm,
  validateScopeBriefInput,
  type EnquiryFormInput,
  type ScopeBriefRequest,
  type ScopeBriefResponse,
} from '../utils/siteLogic';
import { IeGraphicMark } from '../components/IeGraphicMark';

interface ContactPageProps {
  preselectedCapability?: CapabilityId | null;
  preselectedScope?: ProjectScope | null;
  onClearPreselection?: () => void;
}

const EVENT_SECTORS = [
  'Major Event & Festival',
  'Sporting Organisation, Stadium or Venue',
  'Catering & Hospitality Operator',
  'Government & Public Sector',
  'Corporate Event & Production',
];

const SITE_ENVIRONMENTS = [
  'Stadium or Arena Precinct',
  'Greenfield Parkland / Festival Site',
  'Civic Square or Urban Hardstand',
  'Exhibition or Convention Precinct',
];

export function ContactPage({
  preselectedCapability,
  preselectedScope,
  onClearPreselection,
}: ContactPageProps) {
  // Direct Project & Tender Enquiry Form state
  const [form, setForm] = useState<EnquiryFormInput>({
    fullName: '',
    organisation: '',
    email: '',
    phone: '',
    eventSector: '',
    location: '',
    timeframe: '',
    capabilities: ['kitchens'],
    notes: '',
  });
  const [formErrors, setFormErrors] = useState<
    Partial<Record<keyof EnquiryFormInput, string>>
  >({});
  const [submittingEnquiry, setSubmittingEnquiry] = useState(false);
  const [enquiryError, setEnquiryError] = useState<string | null>(null);
  const [submittedReceipt, setSubmittedReceipt] = useState<{
    referenceId: string;
    organisation: string;
    capabilities: string[];
  } | null>(null);

  // Complex Infrastructure Scope Brief Builder state
  const [scopeInput, setScopeInput] = useState<ScopeBriefRequest>({
    eventType: 'Major Sporting Event',
    attendeesOrCovers: '',
    siteEnvironment: 'Stadium or Arena Precinct',
    durationDays: '3',
    requiredCapabilities: ['kitchens', 'power', 'plumbing'],
    siteConstraints: '',
  });
  const [scopingLoading, setScopingLoading] = useState(false);
  const [scopingError, setScopingError] = useState<string | null>(null);
  const [scopeBrief, setScopeBrief] = useState<ScopeBriefResponse | null>(null);
  const [briefAttached, setBriefAttached] = useState(false);

  useEffect(() => {
    if (preselectedCapability) {
      setForm((prev) => ({
        ...prev,
        capabilities: prev.capabilities.includes(preselectedCapability)
          ? prev.capabilities
          : [...prev.capabilities, preselectedCapability],
      }));
      onClearPreselection?.();
    }
  }, [preselectedCapability, onClearPreselection]);

  useEffect(() => {
    if (preselectedScope) {
      const capToAdd: CapabilityId =
        preselectedScope.category === 'integrated' ? 'kitchens' : preselectedScope.category;
      setForm((prev) => ({
        ...prev,
        capabilities: prev.capabilities.includes(capToAdd)
          ? prev.capabilities
          : [...prev.capabilities, capToAdd],
        notes: prev.notes
          ? prev.notes
          : `Enquiring regarding configuration similar to: ${preselectedScope.title} (${preselectedScope.environmentType}).`,
      }));
      onClearPreselection?.();
    }
  }, [preselectedScope, onClearPreselection]);

  const toggleFormCapability = (id: CapabilityId) => {
    setForm((prev) => {
      const exists = prev.capabilities.includes(id);
      const next = exists
        ? prev.capabilities.filter((c) => c !== id)
        : [...prev.capabilities, id];
      return { ...prev, capabilities: next };
    });
    setFormErrors((prev) => ({ ...prev, capabilities: undefined }));
  };

  const toggleScopeCapability = (id: CapabilityId) => {
    setScopeInput((prev) => {
      const exists = prev.requiredCapabilities.includes(id);
      const next = exists
        ? prev.requiredCapabilities.filter((c) => c !== id)
        : [...prev.requiredCapabilities, id];
      return { ...prev, requiredCapabilities: next };
    });
  };

  const handleSubmitEnquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    setEnquiryError(null);
    const validation = validateEnquiryForm(form);
    if (!validation.valid) {
      setFormErrors(validation.errors);
      return;
    }

    setFormErrors({});
    setSubmittingEnquiry(true);
    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Unable to submit enquiry right now.');
      }
      setSubmittedReceipt({
        referenceId: data.referenceId,
        organisation: form.organisation,
        capabilities: form.capabilities.map(
          (id) => CAPABILITIES.find((c) => c.id === id)?.shortTitle ?? id
        ),
      });
    } catch (err) {
      setEnquiryError(
        err instanceof Error ? err.message : 'Unable to submit enquiry right now.'
      );
    } finally {
      setSubmittingEnquiry(false);
    }
  };

  const handleAnalyzeScope = async (e: React.FormEvent) => {
    e.preventDefault();
    setScopingError(null);
    setBriefAttached(false);

    const validationError = validateScopeBriefInput(scopeInput);
    if (validationError) {
      setScopingError(validationError);
      return;
    }

    setScopingLoading(true);
    try {
      const response = await fetch('/api/scope-brief', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(scopeInput),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Unable to generate coordination brief.');
      }
      setScopeBrief(data.brief);
    } catch (err) {
      setScopingError(
        err instanceof Error
          ? err.message
          : 'Unable to analyse infrastructure scope right now.'
      );
    } finally {
      setScopingLoading(false);
    }
  };

  const handleAttachBriefToForm = () => {
    if (!scopeBrief) return;
    const formattedNotes = formatBriefAsEnquiryNotes(scopeBrief, scopeInput);
    setForm((prev) => ({
      ...prev,
      capabilities: scopeInput.requiredCapabilities,
      notes: formattedNotes,
    }));
    setFormErrors((prev) => ({ ...prev, capabilities: undefined, notes: undefined }));
    setBriefAttached(true);
  };

  return (
    <div>
      {/* Hero */}
      <section className="relative bg-[#17191D] text-white overflow-hidden border-b border-[#2D3139]">
        <IeGraphicMark variant="edge-right" tone="dark" />
        <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-20 lg:py-24">
          <div className="max-w-4xl space-y-5">
            <div className="text-xs font-medium text-[#F36B21]">
              Contact &amp; Project Enquiries
            </div>
            <h1 className="text-4xl sm:text-6xl font-bold tracking-tight leading-[1.04]">
              Let&apos;s bring it all together.
            </h1>
            <p className="text-lg sm:text-xl text-[#A6ACB8] leading-relaxed max-w-3xl">
              Connect with InfraEvents for project scoping, tender discussions and
              integrated event infrastructure coordination across Australia.
            </p>
          </div>
        </div>
      </section>

      {/* Main Two-Column Engagement Workspace */}
      <section className="bg-white text-[#17191D]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* Left Column: Direct Enquiry Form */}
            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-2 pb-6 border-b border-[#DFE2E6]">
                <div className="text-xs font-bold text-[#F36B21] tabular-nums">
                  01 · Direct Enquiry
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                  Project &amp; Tender Enquiry
                </h2>
                <p className="text-sm text-[#555B66]">
                  Provide your event outline and required infrastructure pillars. All
                  fields marked with * are required.
                </p>
              </div>

              {submittedReceipt ? (
                <div
                  role="status"
                  className="bg-[#F5F6F7] border border-[#DFE2E6] p-8 sm:p-10 space-y-5"
                >
                  <div className="flex items-center gap-3 text-[#17191D]">
                    <CheckCircle2 className="w-6 h-6 text-[#F36B21] shrink-0" />
                    <h3 className="text-2xl font-bold tracking-tight">
                      Enquiry Received
                    </h3>
                  </div>
                  <p className="text-sm sm:text-base text-[#555B66] leading-relaxed">
                    Thank you. Your project enquiry for{' '}
                    <span className="font-medium text-[#17191D]">
                      {submittedReceipt.organisation}
                    </span>{' '}
                    has been logged for infrastructure review.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#DFE2E6] text-sm">
                    <div>
                      <div className="text-xs text-[#555B66]">Reference Number</div>
                      <div className="font-bold text-[#17191D] tabular-nums mt-0.5">
                        {submittedReceipt.referenceId}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-[#555B66]">Capabilities Selected</div>
                      <div className="font-medium text-[#17191D] mt-0.5">
                        {submittedReceipt.capabilities.join(', ')}
                      </div>
                    </div>
                  </div>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedReceipt(null);
                        setForm({
                          fullName: '',
                          organisation: '',
                          email: '',
                          phone: '',
                          eventSector: '',
                          location: '',
                          timeframe: '',
                          capabilities: ['kitchens'],
                          notes: '',
                        });
                      }}
                      className="text-sm font-medium text-[#F36B21] hover:underline"
                    >
                      Submit another enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmitEnquiry} noValidate className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="enquiry-fullName"
                        className="block text-xs font-medium text-[#17191D] mb-2"
                      >
                        Full Name *
                      </label>
                      <input
                        id="enquiry-fullName"
                        type="text"
                        value={form.fullName}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, fullName: e.target.value }))
                        }
                        placeholder="e.g. Jordan Taylor"
                        className="w-full border border-[#DFE2E6] focus:border-[#17191D] px-4 py-3 text-sm text-[#17191D] bg-white outline-none transition-colors"
                      />
                      {formErrors.fullName && (
                        <p className="text-xs text-[#C63D0F] mt-1.5">
                          {formErrors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-organisation"
                        className="block text-xs font-medium text-[#17191D] mb-2"
                      >
                        Organisation / Venue *
                      </label>
                      <input
                        id="enquiry-organisation"
                        type="text"
                        value={form.organisation}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, organisation: e.target.value }))
                        }
                        placeholder="Organisation or venue operator"
                        className="w-full border border-[#DFE2E6] focus:border-[#17191D] px-4 py-3 text-sm text-[#17191D] bg-white outline-none transition-colors"
                      />
                      {formErrors.organisation && (
                        <p className="text-xs text-[#C63D0F] mt-1.5">
                          {formErrors.organisation}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="enquiry-email"
                        className="block text-xs font-medium text-[#17191D] mb-2"
                      >
                        Work Email *
                      </label>
                      <input
                        id="enquiry-email"
                        type="email"
                        value={form.email}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, email: e.target.value }))
                        }
                        placeholder="name@organisation.com.au"
                        className="w-full border border-[#DFE2E6] focus:border-[#17191D] px-4 py-3 text-sm text-[#17191D] bg-white outline-none transition-colors"
                      />
                      {formErrors.email && (
                        <p className="text-xs text-[#C63D0F] mt-1.5">
                          {formErrors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-phone"
                        className="block text-xs font-medium text-[#17191D] mb-2"
                      >
                        Phone Number
                      </label>
                      <input
                        id="enquiry-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, phone: e.target.value }))
                        }
                        placeholder="Optional contact number"
                        className="w-full border border-[#DFE2E6] focus:border-[#17191D] px-4 py-3 text-sm text-[#17191D] bg-white outline-none transition-colors"
                      />
                      {formErrors.phone && (
                        <p className="text-xs text-[#C63D0F] mt-1.5">
                          {formErrors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                    <div>
                      <label
                        htmlFor="enquiry-sector"
                        className="block text-xs font-medium text-[#17191D] mb-2"
                      >
                        Sector *
                      </label>
                      <select
                        id="enquiry-sector"
                        value={form.eventSector}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, eventSector: e.target.value }))
                        }
                        className="w-full border border-[#DFE2E6] focus:border-[#17191D] px-3.5 py-3 text-sm text-[#17191D] bg-white outline-none transition-colors"
                      >
                        <option value="">Select sector</option>
                        {EVENT_SECTORS.map((sec) => (
                          <option key={sec} value={sec}>
                            {sec}
                          </option>
                        ))}
                      </select>
                      {formErrors.eventSector && (
                        <p className="text-xs text-[#C63D0F] mt-1.5">
                          {formErrors.eventSector}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-location"
                        className="block text-xs font-medium text-[#17191D] mb-2"
                      >
                        Event Location
                      </label>
                      <input
                        id="enquiry-location"
                        type="text"
                        value={form.location}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, location: e.target.value }))
                        }
                        placeholder="City or state"
                        className="w-full border border-[#DFE2E6] focus:border-[#17191D] px-4 py-3 text-sm text-[#17191D] bg-white outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-timeframe"
                        className="block text-xs font-medium text-[#17191D] mb-2"
                      >
                        Target Dates
                      </label>
                      <input
                        id="enquiry-timeframe"
                        type="text"
                        value={form.timeframe}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, timeframe: e.target.value }))
                        }
                        placeholder="Month / window"
                        className="w-full border border-[#DFE2E6] focus:border-[#17191D] px-4 py-3 text-sm text-[#17191D] bg-white outline-none transition-colors"
                      />
                    </div>
                  </div>

                  {/* Capability Pillar Multi-Select */}
                  <div>
                    <div className="block text-xs font-medium text-[#17191D] mb-2.5">
                      Capabilities Required *
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {CAPABILITIES.map((cap) => {
                        const selected = form.capabilities.includes(cap.id);
                        return (
                          <button
                            key={cap.id}
                            type="button"
                            aria-pressed={selected}
                            onClick={() => toggleFormCapability(cap.id)}
                            className={`px-3.5 py-2 text-xs font-medium border transition-colors ${
                              selected
                                ? 'bg-[#17191D] text-white border-[#17191D]'
                                : 'bg-white text-[#17191D] border-[#DFE2E6] hover:border-[#17191D]'
                            }`}
                          >
                            <span className="text-[#F36B21] mr-1.5 tabular-nums">
                              {cap.index}
                            </span>
                            {cap.shortTitle}
                          </button>
                        );
                      })}
                    </div>
                    {formErrors.capabilities && (
                      <p className="text-xs text-[#C63D0F] mt-1.5">
                        {formErrors.capabilities}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-notes"
                      className="block text-xs font-medium text-[#17191D] mb-2"
                    >
                      Project &amp; Operational Requirements *
                    </label>
                    <textarea
                      id="enquiry-notes"
                      rows={6}
                      value={form.notes}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, notes: e.target.value }))
                      }
                      placeholder="Outline your catering volume, compound footprint, utility access or bump-in schedule..."
                      className="w-full border border-[#DFE2E6] focus:border-[#17191D] px-4 py-3 text-sm text-[#17191D] bg-white outline-none transition-colors"
                    />
                    {formErrors.notes && (
                      <p className="text-xs text-[#C63D0F] mt-1.5">
                        {formErrors.notes}
                      </p>
                    )}
                  </div>

                  {enquiryError && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 p-4 bg-[#FFF5F2] border border-[#F36B21] text-sm text-[#17191D]"
                    >
                      <AlertCircle className="w-4 h-4 text-[#F36B21] shrink-0 mt-0.5" />
                      <span>{enquiryError}</span>
                    </div>
                  )}

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={submittingEnquiry}
                      className="inline-flex items-center gap-2.5 bg-[#F36B21] hover:bg-[#DC5A14] disabled:opacity-60 text-white text-sm font-medium px-8 py-3.5 transition-colors"
                    >
                      {submittingEnquiry ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Submitting Enquiry...</span>
                        </>
                      ) : (
                        <>
                          <span>Submit Project Enquiry</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Right Column: Infrastructure Scope Brief Builder (Deep Thinking) */}
            <aside className="lg:col-span-5 bg-[#17191D] text-white p-7 sm:p-9 space-y-7 border border-[#2D3139]">
              <div className="space-y-2 pb-5 border-b border-[#2D3139]">
                <div className="text-xs font-bold text-[#F36B21] tabular-nums">
                  02 · Pre-Enquiry Scoping Tool
                </div>
                <h2 className="text-2xl font-bold tracking-tight">
                  Infrastructure Scope Brief Builder
                </h2>
                <p className="text-sm text-[#A6ACB8] leading-relaxed">
                  Have complex multi-service constraints? Structure a preliminary
                  coordination brief for your catering and site utilities before submitting
                  your enquiry.
                </p>
              </div>

              <form onSubmit={handleAnalyzeScope} className="space-y-4">
                <div>
                  <label
                    htmlFor="scope-eventType"
                    className="block text-xs font-medium text-[#A6ACB8] mb-1.5"
                  >
                    Event Format
                  </label>
                  <input
                    id="scope-eventType"
                    type="text"
                    value={scopeInput.eventType}
                    onChange={(e) =>
                      setScopeInput((p) => ({ ...p, eventType: e.target.value }))
                    }
                    placeholder="e.g. Multi-day sporting tournament, parkland festival"
                    className="w-full bg-[#202329] border border-[#2D3139] focus:border-[#F36B21] px-3.5 py-2.5 text-sm text-white outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="scope-covers"
                      className="block text-xs font-medium text-[#A6ACB8] mb-1.5"
                    >
                      Scale / Daily Covers
                    </label>
                    <input
                      id="scope-covers"
                      type="text"
                      value={scopeInput.attendeesOrCovers}
                      onChange={(e) =>
                        setScopeInput((p) => ({
                          ...p,
                          attendeesOrCovers: e.target.value,
                        }))
                      }
                      placeholder="e.g. 4,500 covers/day"
                      className="w-full bg-[#202329] border border-[#2D3139] focus:border-[#F36B21] px-3.5 py-2.5 text-sm text-white outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="scope-duration"
                      className="block text-xs font-medium text-[#A6ACB8] mb-1.5"
                    >
                      Live Event Days
                    </label>
                    <input
                      id="scope-duration"
                      type="text"
                      value={scopeInput.durationDays}
                      onChange={(e) =>
                        setScopeInput((p) => ({ ...p, durationDays: e.target.value }))
                      }
                      placeholder="e.g. 4 days"
                      className="w-full bg-[#202329] border border-[#2D3139] focus:border-[#F36B21] px-3.5 py-2.5 text-sm text-white outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="scope-environment"
                    className="block text-xs font-medium text-[#A6ACB8] mb-1.5"
                  >
                    Site Environment
                  </label>
                  <select
                    id="scope-environment"
                    value={scopeInput.siteEnvironment}
                    onChange={(e) =>
                      setScopeInput((p) => ({ ...p, siteEnvironment: e.target.value }))
                    }
                    className="w-full bg-[#202329] border border-[#2D3139] focus:border-[#F36B21] px-3.5 py-2.5 text-sm text-white outline-none"
                  >
                    {SITE_ENVIRONMENTS.map((env) => (
                      <option key={env} value={env}>
                        {env}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <div className="block text-xs font-medium text-[#A6ACB8] mb-2">
                    Capabilities to Coordinate
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {CAPABILITIES.map((cap) => {
                      const active = scopeInput.requiredCapabilities.includes(cap.id);
                      return (
                        <button
                          key={cap.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => toggleScopeCapability(cap.id)}
                          className={`px-2.5 py-1.5 text-xs font-medium border transition-colors ${
                            active
                              ? 'bg-[#F36B21] text-white border-[#F36B21]'
                              : 'bg-[#202329] text-[#A6ACB8] border-[#2D3139] hover:text-white'
                          }`}
                        >
                          {cap.shortTitle}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="scope-constraints"
                    className="block text-xs font-medium text-[#A6ACB8] mb-1.5"
                  >
                    Site Constraints &amp; Utilities Notes
                  </label>
                  <textarea
                    id="scope-constraints"
                    rows={3}
                    value={scopeInput.siteConstraints}
                    onChange={(e) =>
                      setScopeInput((p) => ({ ...p, siteConstraints: e.target.value }))
                    }
                    placeholder="e.g. No fixed 3-phase power or drainage on site; overnight dock access curfew."
                    className="w-full bg-[#202329] border border-[#2D3139] focus:border-[#F36B21] px-3.5 py-2.5 text-sm text-white outline-none"
                  />
                </div>

                {scopingError && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 p-3.5 bg-[#202329] border border-[#F36B21] text-xs text-white"
                  >
                    <AlertCircle className="w-4 h-4 text-[#F36B21] shrink-0 mt-0.5" />
                    <span>{scopingError}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={scopingLoading}
                  className="w-full inline-flex items-center justify-center gap-2 bg-white hover:bg-[#F36B21] text-[#17191D] hover:text-white disabled:opacity-60 text-sm font-medium px-5 py-3 transition-colors"
                >
                  {scopingLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Analysing Coordination Dependencies...</span>
                    </>
                  ) : (
                    <span>Analyse Infrastructure Scope</span>
                  )}
                </button>
              </form>

              {scopeBrief && (
                <div className="pt-6 border-t border-[#2D3139] space-y-5">
                  <div className="space-y-1.5">
                    <div className="text-xs font-medium text-[#F36B21]">
                      Generated Coordination Brief
                    </div>
                    <p className="text-sm text-white leading-relaxed">
                      {scopeBrief.summary}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <div className="text-xs font-medium text-[#A6ACB8]">
                      Catering &amp; Kitchen Scope
                    </div>
                    <ul className="space-y-1.5 text-xs text-white/90">
                      {scopeBrief.primaryKitchenSpec.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="mt-1.5 w-1 h-1 bg-[#F36B21] shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-2">
                    <div className="text-xs font-medium text-[#A6ACB8]">
                      Integrated Dependencies
                    </div>
                    <div className="space-y-2">
                      {scopeBrief.integratedDependencies.map((dep) => (
                        <div
                          key={dep.capability}
                          className="bg-[#202329] p-3 border border-[#2D3139] text-xs"
                        >
                          <div className="font-medium text-white">
                            {dep.capability}
                          </div>
                          <div className="text-[#A6ACB8] mt-0.5">
                            {dep.coordinationFocus}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="text-xs font-medium text-[#A6ACB8]">
                      Site Inspection Focus
                    </div>
                    <ul className="space-y-1 text-xs text-[#A6ACB8]">
                      {scopeBrief.siteInspectionChecklist.map((chk) => (
                        <li key={chk}>— {chk}</li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={handleAttachBriefToForm}
                    className="w-full inline-flex items-center justify-center gap-2 bg-[#F36B21] hover:bg-[#DC5A14] text-white text-xs font-medium px-4 py-3 transition-colors"
                  >
                    <span>
                      {briefAttached
                        ? 'Brief Attached to Enquiry Form'
                        : 'Attach Brief to Enquiry Form'}
                    </span>
                  </button>
                </div>
              )}

              {/* Direct Commercial Channels */}
              <div className="pt-6 border-t border-[#2D3139] space-y-3 text-xs text-[#A6ACB8]">
                <div className="font-medium text-white">Direct Commercial Pathways</div>
                <div className="flex justify-between gap-4 py-1.5 border-b border-[#2D3139]">
                  <span>Coverage</span>
                  <span className="text-white">Australia-wide Event Delivery</span>
                </div>
                <div className="flex justify-between gap-4 py-1.5 border-b border-[#2D3139]">
                  <span>Enquiry Types</span>
                  <span className="text-white">Projects, Tenders &amp; Venue Overlays</span>
                </div>
                <div className="flex justify-between gap-4 py-1.5">
                  <span>Primary Focus</span>
                  <span className="text-white">Event Kitchens &amp; Catering Compounds</span>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
