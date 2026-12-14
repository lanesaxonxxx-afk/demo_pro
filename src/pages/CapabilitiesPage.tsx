import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  CAPABILITIES,
  IMAGES,
  type CapabilityId,
  type PageRoute,
} from '../data/infraContent';
import { EditorialImage } from '../components/EditorialImage';
import { IeGraphicMark } from '../components/IeGraphicMark';
import { ClosingCta } from '../components/ClosingCta';

interface CapabilitiesPageProps {
  activeHash?: CapabilityId;
  onNavigate: (route: PageRoute, hash?: CapabilityId) => void;
  onPreselectCapability?: (capId: CapabilityId) => void;
}

export function CapabilitiesPage({
  activeHash,
  onNavigate,
  onPreselectCapability,
}: CapabilitiesPageProps) {
  const kitchen = CAPABILITIES[0];
  const supporting = CAPABILITIES.slice(1);
  const [selectedAnchor, setSelectedAnchor] = useState<CapabilityId>(
    activeHash ?? 'kitchens'
  );

  useEffect(() => {
    if (activeHash) {
      setSelectedAnchor(activeHash);
    }
  }, [activeHash]);

  const jumpToAnchor = (id: CapabilityId) => {
    setSelectedAnchor(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    window.history.replaceState(null, '', `/capabilities#${id}`);
  };

  const handleEnquireCapability = (id: CapabilityId) => {
    onPreselectCapability?.(id);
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
              Integrated Capabilities
            </div>
            <h1 className="text-4xl sm:text-6xl font-bold tracking-tight leading-[1.04]">
              More than equipment. Complete infrastructure solutions.
            </h1>
            <p className="text-lg sm:text-xl text-[#A6ACB8] leading-relaxed max-w-3xl">
              Led by our primary specialist focus in Event Kitchens &amp; Catering
              Infrastructure, InfraEvents coordinates five interconnected capability
              pillars through one accountable delivery pathway.
            </p>
          </div>
        </div>
      </section>

      {/* Anchor Jump Bar (Desktop sticky, mobile static to preserve viewport space) */}
      <nav
        aria-label="Capability Sections"
        className="lg:sticky lg:top-20 z-30 bg-white/95 backdrop-blur-md border-b border-[#DFE2E6]"
      >
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-3 flex items-center gap-2 overflow-x-auto">
          {CAPABILITIES.map((cap) => {
            const isActive = selectedAnchor === cap.id;
            return (
              <button
                key={cap.id}
                type="button"
                onClick={() => jumpToAnchor(cap.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#F36B21] ${
                  isActive
                    ? 'bg-[#17191D] text-white'
                    : 'bg-[#F5F6F7] text-[#17191D] hover:bg-[#EBEDF0]'
                }`}
              >
                <span className="text-[#F36B21] tabular-nums">{cap.index}</span>
                <span>{cap.shortTitle}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* 01. PRIMARY SPECIALIST FOCUS — Event Kitchens & Catering Infrastructure */}
      <section
        id={kitchen.id}
        className="scroll-mt-32 bg-[#17191D] text-white border-b border-[#2D3139]"
      >
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-20 lg:py-28 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-3 text-xs font-medium text-[#F36B21] tabular-nums">
                <span>{kitchen.index}</span>
                <span aria-hidden="true">·</span>
                <span>Primary Specialist Focus</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.05]">
                {kitchen.title}
              </h2>
            </div>
            <div className="lg:col-span-5 space-y-4">
              <p className="text-base sm:text-lg text-white font-medium leading-relaxed">
                {kitchen.headline}
              </p>
              <p className="text-sm sm:text-base text-[#A6ACB8] leading-relaxed">
                {kitchen.summary}
              </p>
            </div>
          </div>

          {/* Wide Editorial Imagery Pairing */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-8 aspect-[16/9] overflow-hidden bg-[#202329]">
              <EditorialImage
                src={kitchen.image}
                alt={kitchen.imageAlt}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-4 aspect-[4/3] lg:aspect-auto overflow-hidden bg-[#202329]">
              <EditorialImage
                src={IMAGES.hospitalityDispatch}
                alt="High-volume culinary plating and insulated gastronorm dispatch line"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Scope & Integration Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-4 border-t border-[#2D3139]">
            <div className="lg:col-span-7 space-y-5">
              <h3 className="text-sm font-medium text-[#F36B21]">
                Core Culinary &amp; Catering Scope
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
                {kitchen.scopeItems.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 py-2 border-b border-[#2D3139] text-sm text-white/90"
                  >
                    <span
                      className="mt-2 w-1.5 h-1.5 bg-[#F36B21] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#202329] border border-[#2D3139] p-7 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <h3 className="text-sm font-medium text-white">
                  Integrated Site Dependencies
                </h3>
                <p className="text-sm text-[#A6ACB8] leading-relaxed">
                  {kitchen.coordinationNote}
                </p>
                <ul className="space-y-2.5 pt-2">
                  {kitchen.integrationLinks.map((link) => (
                    <li
                      key={link}
                      className="text-sm text-white/90 flex items-start gap-2.5"
                    >
                      <span className="text-[#F36B21]" aria-hidden="true">
                        —
                      </span>
                      <span>{link}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => handleEnquireCapability(kitchen.id)}
                className="inline-flex items-center justify-between w-full bg-[#F36B21] hover:bg-[#DC5A14] text-white text-sm font-medium px-6 py-3.5 transition-colors"
              >
                <span>Scope a Catering Compound</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 02 - 05 SUPPORTING INTEGRATED CAPABILITIES */}
      {supporting.map((cap, idx) => {
        const isTinted = idx % 2 === 1;
        return (
          <section
            key={cap.id}
            id={cap.id}
            className={`scroll-mt-32 border-b border-[#DFE2E6] ${
              isTinted ? 'bg-[#F5F6F7]' : 'bg-white'
            } text-[#17191D]`}
          >
            <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-20 lg:py-24">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
                {/* Alternating Image Placement */}
                <div
                  className={`lg:col-span-6 overflow-hidden bg-[#17191D] min-h-[280px] sm:min-h-[380px] ${
                    isTinted ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <EditorialImage
                    src={cap.image}
                    alt={cap.imageAlt}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Editorial Specification Content */}
                <div
                  className={`lg:col-span-6 flex flex-col justify-between gap-8 ${
                    isTinted ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="space-y-5">
                    <div className="text-xs font-bold text-[#F36B21] tabular-nums">
                      {cap.index} · Integrated Capability
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-[1.08]">
                      {cap.title}
                    </h2>
                    <p className="text-base sm:text-lg font-medium text-[#17191D] leading-relaxed">
                      {cap.headline}
                    </p>
                    <p className="text-sm sm:text-base text-[#555B66] leading-relaxed">
                      {cap.summary}
                    </p>
                    <p className="text-sm text-[#555B66] leading-relaxed">
                      {cap.coordinationNote}
                    </p>

                    <div className="pt-2 space-y-2.5">
                      <div className="text-xs font-medium text-[#17191D]">
                        Scope Coordinated
                      </div>
                      <ul className="space-y-2">
                        {cap.scopeItems.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm text-[#17191D]"
                          >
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
                      onClick={() => handleEnquireCapability(cap.id)}
                      className="inline-flex items-center gap-2 text-sm font-medium text-[#17191D] hover:text-[#F36B21] transition-colors"
                    >
                      <span>Enquire About {cap.shortTitle}</span>
                      <ArrowRight className="w-4 h-4 text-[#F36B21]" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      <ClosingCta
        onNavigate={onNavigate}
        headline="Need multiple capabilities coordinated as one package?"
        body="Share your event footprint and catering requirements. Our team will help structure an integrated infrastructure brief."
      />
    </div>
  );
}
