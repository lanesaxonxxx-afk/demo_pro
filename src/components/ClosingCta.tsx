import { ArrowUpRight } from 'lucide-react';
import { type PageRoute } from '../data/infraContent';
import { IeGraphicMark } from './IeGraphicMark';

interface ClosingCtaProps {
  onNavigate: (route: PageRoute) => void;
  eyebrow?: string;
  headline?: string;
  body?: string;
  ctaLabel?: string;
}

export function ClosingCta({
  onNavigate,
  eyebrow = 'Project & Tender Enquiries',
  headline = "Let's bring it all together.",
  body = 'Discuss your upcoming event, catering compound or site infrastructure requirement with a single accountable delivery partner across Australia.',
  ctaLabel = 'Start an Enquiry',
}: ClosingCtaProps) {
  return (
    <section className="relative bg-[#17191D] text-white overflow-hidden border-t border-[#2D3139]">
      <IeGraphicMark variant="edge-right" tone="dark" />
      <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-20 lg:py-28">
        <div className="max-w-3xl space-y-6">
          <div className="text-xs font-medium text-[#F36B21]">{eyebrow}</div>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.04]">
            {headline}
          </h2>
          <p className="text-base sm:text-lg text-[#A6ACB8] leading-relaxed max-w-2xl">
            {body}
          </p>
          <div className="pt-2 flex flex-wrap items-center gap-5">
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/contact');
              }}
              className="inline-flex items-center gap-2.5 bg-[#F36B21] hover:bg-[#DC5A14] text-white text-sm font-medium px-7 py-3.5 transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>{ctaLabel}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href="/capabilities"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/capabilities');
              }}
              className="inline-flex items-center gap-2 text-sm font-medium text-white hover:text-[#F36B21] transition-colors py-2 whitespace-nowrap"
            >
              <span>Explore All Capabilities</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
