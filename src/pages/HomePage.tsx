import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  CAPABILITIES,
  DELIVERY_STAGES,
  IMAGES,
  PROJECT_SCOPES,
  TARGET_SECTORS,
  type CapabilityId,
  type PageRoute,
} from '../data/infraContent';
import { EditorialImage } from '../components/EditorialImage';
import { IeGraphicMark } from '../components/IeGraphicMark';
import { ClosingCta } from '../components/ClosingCta';

interface HomePageProps {
  onNavigate: (route: PageRoute, hash?: CapabilityId) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const kitchenPillar = CAPABILITIES[0];
  const supportingPillars = CAPABILITIES.slice(1);
  const featuredScopes = PROJECT_SCOPES.slice(0, 3);

  return (
    <div>
      {/* 01. HERO — The facilities behind every great event */}
      <section className="relative bg-[#17191D] text-white min-h-[78vh] lg:min-h-[86vh] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <EditorialImage
            src={IMAGES.heroCompound}
            alt="Modular event catering compound and commercial kitchen pavilion operating at twilight beside a major stadium precinct"
            className="w-full h-full object-cover"
            priority
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#17191D] via-[#17191D]/65 to-[#17191D]/25"
          />
        </div>

        <IeGraphicMark variant="edge-right" tone="dark" className="opacity-70" />

        <div className="relative z-10 w-full max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 pt-24 pb-16 lg:pb-24">
          <div className="max-w-4xl space-y-6">
            <div className="flex items-center gap-3 text-xs sm:text-sm font-medium text-white/90">
              <span className="inline-block w-6 h-[2px] bg-[#F36B21]" aria-hidden="true" />
              <span>Integrated Event Infrastructure · Australia</span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-[68px] font-bold tracking-tight text-white leading-[1.02]">
              The facilities behind every great event.
            </h1>

            <p className="text-base sm:text-xl text-white/85 leading-relaxed max-w-2xl">
              InfraEvents brings together specialist event kitchens, structures, power,
              plumbing and logistics to deliver complex live-event environments through one
              point of coordination and accountability.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4 sm:gap-6">
              <a
                href="/capabilities"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/capabilities');
                }}
                className="inline-flex items-center gap-2.5 bg-[#F36B21] hover:bg-[#DC5A14] text-white text-sm font-medium px-7 py-3.5 transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Explore Capabilities</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/contact');
                }}
                className="inline-flex items-center gap-2 text-sm font-medium text-white bg-[#17191D]/60 hover:text-[#F36B21] border border-white/40 hover:border-[#F36B21] px-6 py-3.5 transition-colors whitespace-nowrap"
              >
                <span>Discuss a Project</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 02. WHO WE ARE — Complex infrastructure. Simplified delivery. */}
      <section className="relative bg-white text-[#17191D] overflow-hidden border-b border-[#DFE2E6]">
        <IeGraphicMark variant="edge-right" tone="light" />
        <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-20 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-5 space-y-4">
              <div className="text-xs font-medium text-[#F36B21] tabular-nums">
                01 · Who We Are
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.06]">
                Complex infrastructure. Simplified delivery.
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-6 lg:pt-2">
              <p className="text-lg sm:text-xl text-[#17191D] leading-relaxed font-medium">
                Major events fail operationally when critical back-of-house facilities are
                sourced as disconnected equipment items across separate contractors.
              </p>
              <p className="text-base text-[#555B66] leading-relaxed">
                InfraEvents operates as an integrated event infrastructure partner across
                Australia. We align commercial facilities, specialist equipment, site
                utilities and proven delivery partners under a single operational plan—so
                venue operators, caterers and event organisers work with one point of
                coordination from scoping through bump-out.
              </p>
              <div className="pt-2">
                <a
                  href="/about"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/about');
                  }}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#17191D] hover:text-[#F36B21] transition-colors"
                >
                  <span>Our Integrated Delivery Model</span>
                  <ArrowRight className="w-4 h-4 text-[#F36B21]" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 03. SPECIALIST FOCUS — Event Kitchens & Catering Infrastructure */}
      <section className="bg-[#17191D] text-white overflow-hidden">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-20 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end mb-12 lg:mb-16">
            <div className="lg:col-span-7 space-y-4">
              <div className="text-xs font-medium text-[#F36B21] tabular-nums">
                02 · Primary Specialist Focus
              </div>
              <h2 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.04]">
                {kitchenPillar.title}
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-base text-[#A6ACB8] leading-relaxed">
                {kitchenPillar.summary}
              </p>
            </div>
          </div>

          {/* Dominant Photographic Composition */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-8 relative min-h-[320px] sm:min-h-[440px] lg:min-h-[520px] overflow-hidden bg-[#202329]">
              <EditorialImage
                src={IMAGES.kitchenInterior}
                alt={kitchenPillar.imageAlt}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="lg:col-span-4 flex flex-col justify-between bg-[#202329] border border-[#2D3139] p-7 sm:p-9">
              <div className="space-y-6">
                <div className="aspect-[4/3] overflow-hidden bg-[#17191D]">
                  <EditorialImage
                    src={IMAGES.hospitalityDispatch}
                    alt="Culinary dispatch pass and commercial dishwashing staging bay"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="space-y-3">
                  <h3 className="text-lg font-bold text-white">
                    {kitchenPillar.headline}
                  </h3>
                  <ul className="space-y-2 text-sm text-[#A6ACB8]">
                    {kitchenPillar.scopeItems.slice(0, 5).map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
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

              <div className="pt-8">
                <a
                  href="/capabilities#kitchens"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/capabilities', 'kitchens');
                  }}
                  className="inline-flex items-center justify-between w-full bg-white text-[#17191D] hover:bg-[#F36B21] hover:text-white text-sm font-medium px-5 py-3.5 transition-colors"
                >
                  <span>Explore Catering Infrastructure</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 04. OUR CAPABILITIES — More than equipment. Complete infrastructure solutions. */}
      <section className="bg-white text-[#17191D] border-b border-[#DFE2E6]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-20 lg:py-28">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-[#DFE2E6]">
            <div className="space-y-3 max-w-2xl">
              <div className="text-xs font-medium text-[#F36B21] tabular-nums">
                03 · Our Capabilities
              </div>
              <h2 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.06]">
                More than equipment. Complete infrastructure solutions.
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#555B66] max-w-md leading-relaxed">
              Anchored by specialist Event Kitchens &amp; Catering Infrastructure, our five
              connected capability areas unify every back-of-house service on site.
            </p>
          </div>

          <div className="divide-y divide-[#DFE2E6]">
            {/* Highlighted Specialist Lead Row */}
            <a
              href="/capabilities#kitchens"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/capabilities', 'kitchens');
              }}
              className="group grid grid-cols-1 lg:grid-cols-12 gap-6 py-8 lg:py-10 items-center hover:bg-[#F5F6F7] transition-colors px-2 -mx-2"
            >
              <div className="lg:col-span-1 text-sm font-bold text-[#F36B21] tabular-nums">
                {kitchenPillar.index}
              </div>
              <div className="lg:col-span-4 space-y-1">
                <div className="text-xs font-medium text-[#F36B21]">
                  Primary Specialist Focus
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-[#17191D] group-hover:text-[#F36B21] transition-colors">
                  {kitchenPillar.title}
                </h3>
              </div>
              <div className="lg:col-span-5 text-sm sm:text-base text-[#555B66] leading-relaxed">
                Commercial &amp; mobile kitchens, cooking suites, prep zones, walk-in cold
                rooms, warewashing, storage and full catering compounds.
              </div>
              <div className="lg:col-span-2 flex lg:justify-end">
                <span className="inline-flex items-center gap-2 text-sm font-medium text-[#17191D] group-hover:text-[#F36B21] transition-colors whitespace-nowrap">
                  <span>View Scope</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </a>

            {/* Supporting 4 Integrated Pillars */}
            {supportingPillars.map((cap) => (
              <a
                key={cap.id}
                href={`/capabilities#${cap.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/capabilities', cap.id);
                }}
                className="group grid grid-cols-1 lg:grid-cols-12 gap-6 py-7 lg:py-8 items-center hover:bg-[#F5F6F7] transition-colors px-2 -mx-2"
              >
                <div className="lg:col-span-1 text-sm font-bold text-[#555B66] group-hover:text-[#F36B21] tabular-nums transition-colors">
                  {cap.index}
                </div>
                <div className="lg:col-span-4">
                  <h3 className="text-xl font-bold text-[#17191D] group-hover:text-[#F36B21] transition-colors">
                    {cap.title}
                  </h3>
                </div>
                <div className="lg:col-span-5 text-sm text-[#555B66] leading-relaxed">
                  {cap.summary}
                </div>
                <div className="lg:col-span-2 flex lg:justify-end">
                  <span className="inline-flex items-center gap-2 text-sm font-medium text-[#17191D] group-hover:text-[#F36B21] transition-colors whitespace-nowrap">
                    <span>View Scope</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 05. HOW WE WORK — One partner. One point of accountability. */}
      <section className="bg-[#F5F6F7] text-[#17191D] border-b border-[#DFE2E6]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-20 lg:py-28">
          <div className="max-w-3xl space-y-4 mb-14">
            <div className="text-xs font-medium text-[#F36B21] tabular-nums">
              04 · How We Work
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.06]">
              One partner. One point of accountability.
            </h2>
            <p className="text-base sm:text-lg text-[#555B66] leading-relaxed">
              Everything connected. Everything coordinated. From individual facilities to
              multi-service compound installations, delivery follows five disciplined stages.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-t border-l border-[#DFE2E6]">
            {DELIVERY_STAGES.map((item) => (
              <div
                key={item.index}
                className="bg-white border-r border-b border-[#DFE2E6] p-7 flex flex-col justify-between gap-8"
              >
                <div className="space-y-4">
                  <div className="text-xs font-bold text-[#F36B21] tabular-nums">
                    {item.index}
                  </div>
                  <div className="text-2xl font-bold tracking-tight text-[#17191D]">
                    {item.stage}
                  </div>
                  <h3 className="text-sm font-medium text-[#17191D]">{item.title}</h3>
                </div>
                <p className="text-sm text-[#555B66] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 06. PROJECTS & EXPERIENCE — Infrastructure that brings events to life. */}
      <section className="bg-white text-[#17191D] border-b border-[#DFE2E6]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-20 lg:py-28">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="space-y-3 max-w-2xl">
              <div className="text-xs font-medium text-[#F36B21] tabular-nums">
                05 · Representative Scopes
              </div>
              <h2 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.06]">
                Infrastructure that brings events to life.
              </h2>
            </div>
            <a
              href="/projects"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/projects');
              }}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#17191D] hover:text-[#F36B21] transition-colors whitespace-nowrap"
            >
              <span>View All Representative Scopes</span>
              <ArrowRight className="w-4 h-4 text-[#F36B21]" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Lead Featured Scope */}
            <div className="lg:col-span-7 flex flex-col bg-[#17191D] text-white overflow-hidden">
              <div className="aspect-[16/9] overflow-hidden">
                <EditorialImage
                  src={featuredScopes[0].image}
                  alt={featuredScopes[0].imageAlt}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-8 sm:p-10 flex-1 flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <div className="text-xs text-[#A6ACB8] flex items-center gap-2">
                    <span className="text-[#F36B21] font-medium">
                      {featuredScopes[0].environmentType}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{featuredScopes[0].categoryLabel}</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">
                    {featuredScopes[0].title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#A6ACB8] leading-relaxed">
                    {featuredScopes[0].summary}
                  </p>
                </div>
                <div>
                  <a
                    href="/projects"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/projects');
                    }}
                    className="inline-flex items-center gap-2 text-sm font-medium text-white hover:text-[#F36B21] transition-colors"
                  >
                    <span>Inspect Configuration</span>
                    <ArrowRight className="w-4 h-4 text-[#F36B21]" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            {/* Secondary Stacked Scopes */}
            <div className="lg:col-span-5 flex flex-col gap-8">
              {featuredScopes.slice(1).map((scope) => (
                <div
                  key={scope.id}
                  className="flex-1 flex flex-col border border-[#DFE2E6] bg-white overflow-hidden"
                >
                  <div className="aspect-[16/9] overflow-hidden">
                    <EditorialImage
                      src={scope.image}
                      alt={scope.imageAlt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-2">
                      <div className="text-xs text-[#555B66] flex items-center gap-2">
                        <span className="text-[#F36B21] font-medium">
                          {scope.environmentType}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{scope.categoryLabel}</span>
                      </div>
                      <h3 className="text-xl font-bold tracking-tight text-[#17191D]">
                        {scope.title}
                      </h3>
                      <p className="text-sm text-[#555B66] leading-relaxed">
                        {scope.summary}
                      </p>
                    </div>
                    <a
                      href="/projects"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('/projects');
                      }}
                      className="inline-flex items-center gap-2 text-sm font-medium text-[#17191D] hover:text-[#F36B21] transition-colors"
                    >
                      <span>View Scope</span>
                      <ArrowRight className="w-4 h-4 text-[#F36B21]" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 07. WHO WE WORK WITH */}
      <section className="bg-white text-[#17191D]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-20 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4 space-y-4">
              <div className="text-xs font-medium text-[#F36B21] tabular-nums">
                06 · Who We Work With
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-[1.08]">
                Built around the demands of live events.
              </h2>
              <p className="text-sm sm:text-base text-[#555B66] leading-relaxed">
                Supporting procurement, venue operations and production stakeholders
                requiring dependable back-of-house infrastructure across Australia.
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 border-t border-l border-[#DFE2E6]">
              {TARGET_SECTORS.map((sector, idx) => (
                <div
                  key={sector.title}
                  className="border-r border-b border-[#DFE2E6] p-6 sm:p-7 space-y-2.5"
                >
                  <div className="text-xs font-bold text-[#F36B21] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </div>
                  <h3 className="text-lg font-bold text-[#17191D]">{sector.title}</h3>
                  <p className="text-sm text-[#555B66] leading-relaxed">
                    {sector.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 08. CLOSING CTA */}
      <ClosingCta onNavigate={onNavigate} />
    </div>
  );
}
