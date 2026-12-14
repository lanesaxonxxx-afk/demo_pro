import { ArrowRight } from 'lucide-react';
import {
  DELIVERY_STAGES,
  IMAGES,
  type CapabilityId,
  type PageRoute,
} from '../data/infraContent';
import { EditorialImage } from '../components/EditorialImage';
import { IeGraphicMark } from '../components/IeGraphicMark';
import { ClosingCta } from '../components/ClosingCta';

interface AboutPageProps {
  onNavigate: (route: PageRoute, hash?: CapabilityId) => void;
}

const DIFFERENTIATORS = [
  {
    index: '01',
    title: 'Integrated Scoping, Not Itemised Hire',
    body: 'Instead of leaving event teams to reconcile separate quotes for kitchens, marquees, generators and plumbing, we specify the complete operating environment as one coordinated brief.',
  },
  {
    index: '02',
    title: 'Specialist Culinary Foundation',
    body: 'With Event Kitchens & Catering Infrastructure at our core, we plan site layouts around real culinary throughput—extraction, cold-chain continuity, food safety separation and dispatch flow.',
  },
  {
    index: '03',
    title: 'Coordinated Delivery Partner Network',
    body: 'InfraEvents combines direct coordination capability with vetted specialist delivery partners across structures, power, hydraulics and freight—giving clients one commercial relationship without fragmented site management.',
  },
  {
    index: '04',
    title: 'One Point of Accountability',
    body: 'From technical site walk-throughs and utility load planning to staged bump-in and post-event pack-down, accountability stays clear before, during and after live event days.',
  },
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div>
      {/* Editorial Hero */}
      <section className="relative bg-[#17191D] text-white overflow-hidden border-b border-[#2D3139]">
        <IeGraphicMark variant="edge-right" tone="dark" />
        <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-20 lg:py-28">
          <div className="max-w-4xl space-y-6">
            <div className="text-xs font-medium text-[#F36B21]">About InfraEvents</div>
            <h1 className="text-4xl sm:text-6xl font-bold tracking-tight leading-[1.04]">
              One partner. One point of accountability.
            </h1>
            <p className="text-lg sm:text-xl text-[#A6ACB8] leading-relaxed max-w-3xl">
              InfraEvents is an integrated event infrastructure business delivering
              specialist facilities, equipment and coordinated solutions for major events
              across Australia.
            </p>
          </div>
        </div>
      </section>

      {/* Editorial Feature Image + Philosophy */}
      <section className="bg-white text-[#17191D] border-b border-[#DFE2E6]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-20 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <div className="lg:col-span-6 relative min-h-[340px] lg:min-h-[480px] overflow-hidden bg-[#17191D]">
              <EditorialImage
                src={IMAGES.logisticsStaging}
                alt="Coordinated event logistics staging yard with freight trailers and modular kitchen pods at dawn"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <div className="text-xs font-medium text-[#F36B21] tabular-nums">
                01 · Our Philosophy
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-[1.08]">
                More than equipment. Complete infrastructure solutions.
              </h2>
              <p className="text-base text-[#555B66] leading-relaxed">
                Live events place relentless demands on back-of-house environments. A
                commercial kitchen cannot perform without properly rated three-phase power,
                consistent potable water pressure, grease-arrestor drainage, level
                weatherproof flooring and timed freight access.
              </p>
              <p className="text-base text-[#555B66] leading-relaxed">
                We exist to remove the coordination burden between those trades. Rather
                than acting as a conventional hire catalogue or general builder,
                InfraEvents aligns the facilities, resources, expertise and specialist
                delivery partners required to deliver dependable operational compounds.
              </p>
              <div className="pt-2">
                <a
                  href="/capabilities"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/capabilities');
                  }}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#17191D] hover:text-[#F36B21] transition-colors"
                >
                  <span>Explore Our Five Capability Areas</span>
                  <ArrowRight className="w-4 h-4 text-[#F36B21]" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What Differentiates InfraEvents */}
      <section className="bg-[#F5F6F7] text-[#17191D] border-b border-[#DFE2E6]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-20 lg:py-28">
          <div className="max-w-3xl space-y-4 mb-14">
            <div className="text-xs font-medium text-[#F36B21] tabular-nums">
              02 · Integrated Delivery Model
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.06]">
              Everything connected. Everything coordinated.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-[#DFE2E6]">
            {DIFFERENTIATORS.map((item) => (
              <div
                key={item.index}
                className="bg-white border-r border-b border-[#DFE2E6] p-8 sm:p-10 space-y-4"
              >
                <div className="text-xs font-bold text-[#F36B21] tabular-nums">
                  {item.index}
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-[#17191D]">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base text-[#555B66] leading-relaxed">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Five-Stage Governance & Accountability */}
      <section className="bg-white text-[#17191D]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-20 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-4">
              <div className="text-xs font-medium text-[#F36B21] tabular-nums">
                03 · Coordination Framework
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-[1.08]">
                Accountability from initial brief through bump-out.
              </h2>
              <p className="text-base text-[#555B66] leading-relaxed">
                Every engagement follows a transparent five-stage sequence designed for
                procurement teams, venue operators and executive producers.
              </p>
            </div>

            <div className="lg:col-span-7 divide-y divide-[#DFE2E6] border-t border-b border-[#DFE2E6]">
              {DELIVERY_STAGES.map((stage) => (
                <div
                  key={stage.index}
                  className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-4 items-baseline"
                >
                  <div className="sm:col-span-2 text-sm font-bold text-[#F36B21] tabular-nums">
                    {stage.index} · {stage.stage}
                  </div>
                  <div className="sm:col-span-4 text-base font-bold text-[#17191D]">
                    {stage.title}
                  </div>
                  <div className="sm:col-span-6 text-sm text-[#555B66] leading-relaxed">
                    {stage.description}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ClosingCta
        onNavigate={onNavigate}
        headline="Ready to simplify your next site build?"
        body="Speak with InfraEvents about an upcoming venue overlay, catering compound or integrated event infrastructure package."
      />
    </div>
  );
}
