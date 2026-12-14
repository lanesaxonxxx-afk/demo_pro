import { useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, X } from 'lucide-react';
import {
  PROJECT_SCOPES,
  type CapabilityId,
  type PageRoute,
  type ProjectScope,
} from '../data/infraContent';
import { EditorialImage } from '../components/EditorialImage';
import { IeGraphicMark } from '../components/IeGraphicMark';
import { ClosingCta } from '../components/ClosingCta';

interface ProjectsPageProps {
  onNavigate: (route: PageRoute, hash?: CapabilityId) => void;
  onSelectScopeForEnquiry?: (scope: ProjectScope) => void;
}

type FilterOption = 'all' | 'kitchens' | 'structures' | 'power' | 'logistics';

const FILTER_OPTIONS: Array<{ id: FilterOption; label: string }> = [
  { id: 'all', label: 'All Scopes' },
  { id: 'kitchens', label: 'Event Kitchens' },
  { id: 'structures', label: 'Structures & Marquees' },
  { id: 'power', label: 'Power & Utilities' },
  { id: 'logistics', label: 'Logistics' },
];

export function ProjectsPage({
  onNavigate,
  onSelectScopeForEnquiry,
}: ProjectsPageProps) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('all');
  const [selectedScope, setSelectedScope] = useState<ProjectScope | null>(null);

  const filteredScopes = useMemo(() => {
    if (activeFilter === 'all') return PROJECT_SCOPES;
    return PROJECT_SCOPES.filter((scope) => scope.category === activeFilter);
  }, [activeFilter]);

  const handleEnquireScope = (scope: ProjectScope) => {
    onSelectScopeForEnquiry?.(scope);
    setSelectedScope(null);
    onNavigate('/contact');
  };

  return (
    <div>
      {/* Editorial Hero */}
      <section className="relative bg-[#17191D] text-white overflow-hidden border-b border-[#2D3139]">
        <IeGraphicMark variant="edge-right" tone="dark" />
        <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-20 lg:py-28">
          <div className="max-w-4xl space-y-6">
            <div className="text-xs font-medium text-[#F36B21]">
              Projects &amp; Representative Scopes
            </div>
            <h1 className="text-4xl sm:text-6xl font-bold tracking-tight leading-[1.04]">
              Infrastructure that brings events to life.
            </h1>
            <p className="text-lg sm:text-xl text-[#A6ACB8] leading-relaxed max-w-3xl">
              Explore representative multi-discipline infrastructure configurations
              demonstrating how Event Kitchens, structures, power, hydraulic utilities and
              logistics operate together on live event sites.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Bar + Scopes Grid */}
      <section className="bg-white text-[#17191D]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-14 lg:py-20 space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-[#DFE2E6]">
            <div
              role="group"
              aria-label="Filter infrastructure scopes by discipline"
              className="flex flex-wrap items-center gap-2"
            >
              {FILTER_OPTIONS.map((opt) => {
                const active = activeFilter === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setActiveFilter(opt.id)}
                    className={`px-4 py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#F36B21] ${
                      active
                        ? 'bg-[#17191D] text-white'
                        : 'bg-[#F5F6F7] text-[#17191D] hover:bg-[#EBEDF0]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            <div className="text-xs text-[#555B66] tabular-nums">
              Showing {filteredScopes.length} representative{' '}
              {filteredScopes.length === 1 ? 'configuration' : 'configurations'}
            </div>
          </div>

          {/* Editorial Asymmetric Project Scope Showcase */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {filteredScopes.map((scope, idx) => {
              const isLead = idx === 0 && filteredScopes.length > 2;
              return (
                <article
                  key={scope.id}
                  className={`${
                    isLead ? 'lg:col-span-12' : 'lg:col-span-6'
                  } border border-[#DFE2E6] bg-white overflow-hidden flex flex-col`}
                >
                  <div
                    className={`grid grid-cols-1 ${
                      isLead ? 'lg:grid-cols-12' : ''
                    } flex-1`}
                  >
                    <div
                      className={`${
                        isLead ? 'lg:col-span-7 min-h-[300px] lg:min-h-[420px]' : 'aspect-[16/9]'
                      } overflow-hidden bg-[#17191D]`}
                    >
                      <EditorialImage
                        src={scope.image}
                        alt={scope.imageAlt}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div
                      className={`${
                        isLead ? 'lg:col-span-5' : ''
                      } p-7 sm:p-9 flex flex-col justify-between gap-6`}
                    >
                      <div className="space-y-4">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#555B66]">
                          <span className="font-bold text-[#F36B21] tabular-nums">
                            {scope.code}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{scope.environmentType}</span>
                          <span aria-hidden="true">·</span>
                          <span>{scope.categoryLabel}</span>
                        </div>

                        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#17191D]">
                          {scope.title}
                        </h2>

                        <p className="text-sm sm:text-base text-[#555B66] leading-relaxed">
                          {scope.summary}
                        </p>

                        <div className="pt-2 space-y-2">
                          <div className="text-xs font-medium text-[#17191D]">
                            Capabilities Integrated
                          </div>
                          <ul className="space-y-1.5 text-sm text-[#555B66]">
                            {scope.capabilitiesDeployed.map((item) => (
                              <li key={item} className="flex items-start gap-2">
                                <span
                                  className="mt-2 w-1.5 h-1.5 bg-[#F36B21] shrink-0"
                                  aria-hidden="true"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-[#DFE2E6] flex flex-wrap items-center justify-between gap-4">
                        <button
                          type="button"
                          onClick={() => setSelectedScope(scope)}
                          className="inline-flex items-center gap-2 text-sm font-medium text-[#17191D] hover:text-[#F36B21] transition-colors"
                        >
                          <span>Inspect Full Scope</span>
                          <ArrowRight className="w-4 h-4 text-[#F36B21]" aria-hidden="true" />
                        </button>

                        <button
                          type="button"
                          onClick={() => handleEnquireScope(scope)}
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#555B66] hover:text-[#17191D] transition-colors"
                        >
                          <span>Use as Enquiry Basis</span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Scope Detail Modal */}
      {selectedScope && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="scope-modal-title"
          className="fixed inset-0 z-50 bg-[#17191D]/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          onClick={() => setSelectedScope(null)}
        >
          <div
            className="bg-white text-[#17191D] w-full max-w-3xl border border-[#DFE2E6] shadow-2xl overflow-hidden my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] bg-[#17191D]">
              <EditorialImage
                src={selectedScope.image}
                alt={selectedScope.imageAlt}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                aria-label="Close scope inspection"
                onClick={() => setSelectedScope(null)}
                className="absolute top-4 right-4 w-11 h-11 bg-[#17191D]/90 text-white hover:bg-[#F36B21] flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-7 sm:p-10 space-y-6">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#555B66]">
                  <span className="font-bold text-[#F36B21] tabular-nums">
                    {selectedScope.code}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedScope.environmentType}</span>
                  <span aria-hidden="true">·</span>
                  <span>Illustrative Infrastructure Scope</span>
                </div>
                <h2
                  id="scope-modal-title"
                  className="text-2xl sm:text-3xl font-bold tracking-tight"
                >
                  {selectedScope.title}
                </h2>
                <p className="text-sm sm:text-base text-[#555B66] leading-relaxed">
                  {selectedScope.summary}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-[#DFE2E6]">
                <div className="space-y-2.5">
                  <h3 className="text-xs font-medium text-[#17191D]">
                    Deployed Infrastructure Package
                  </h3>
                  <ul className="space-y-2 text-sm text-[#555B66]">
                    {selectedScope.capabilitiesDeployed.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span
                          className="mt-2 w-1.5 h-1.5 bg-[#F36B21] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2.5">
                  <h3 className="text-xs font-medium text-[#17191D]">
                    Operational Requirements Addressed
                  </h3>
                  <ul className="space-y-2 text-sm text-[#555B66]">
                    {selectedScope.operationalRequirements.map((req) => (
                      <li key={req} className="flex items-start gap-2">
                        <span className="text-[#F36B21]" aria-hidden="true">
                          —
                        </span>
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="bg-[#F5F6F7] p-5 space-y-1.5">
                <div className="text-xs font-medium text-[#F36B21]">
                  Single-Point Coordination Outcome
                </div>
                <p className="text-sm text-[#17191D] leading-relaxed">
                  {selectedScope.coordinationOutcome}
                </p>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => setSelectedScope(null)}
                  className="text-sm font-medium text-[#555B66] hover:text-[#17191D] py-2"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => handleEnquireScope(selectedScope)}
                  className="inline-flex items-center gap-2 bg-[#F36B21] hover:bg-[#DC5A14] text-white text-sm font-medium px-6 py-3 transition-colors"
                >
                  <span>Discuss Similar Requirement</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <ClosingCta
        onNavigate={onNavigate}
        headline="Planning a complex back-of-house precinct?"
        body="We configure temporary catering compounds, utilities and logistics specifically around your venue footprint and operational timetable."
      />
    </div>
  );
}
