import {
  BRAND_LOGO_REVERSE_URL,
  CAPABILITIES,
  type CapabilityId,
  type PageRoute,
} from '../data/infraContent';
import { IeGraphicMark } from './IeGraphicMark';

interface FooterProps {
  onNavigate: (route: PageRoute, hash?: CapabilityId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="relative bg-[#17191D] text-white overflow-hidden border-t border-[#2D3139]">
      <IeGraphicMark variant="footer" tone="dark" />

      <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 pt-16 pb-12 lg:pt-20 lg:pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-14 border-b border-[#2D3139]">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-5">
            <img
              src={BRAND_LOGO_REVERSE_URL}
              alt="InfraEvents"
              className="h-7 w-auto object-contain"
            />
            <p className="text-xl sm:text-2xl font-bold tracking-tight text-white max-w-md">
              Behind every great event.
            </p>
            <p className="text-sm text-[#A6ACB8] leading-relaxed max-w-md">
              Integrated event infrastructure, specialist Event Kitchens &amp; Catering Infrastructure,
              and coordinated delivery across Australia through one point of accountability.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-3 space-y-4">
            <div className="text-xs font-medium text-[#A6ACB8]">Navigation</div>
            <ul className="space-y-2.5 text-sm">
              {(
                [
                  { label: 'Home', route: '/' },
                  { label: 'About Us', route: '/about' },
                  { label: 'Capabilities Overview', route: '/capabilities' },
                  { label: 'Projects & Scopes', route: '/projects' },
                  { label: 'Contact & Enquiries', route: '/contact' },
                ] as Array<{ label: string; route: PageRoute }>
              ).map((item) => (
                <li key={item.route}>
                  <a
                    href={item.route}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.route);
                    }}
                    className="text-white/90 hover:text-[#F36B21] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Capabilities Anchor Column */}
          <div className="lg:col-span-4 space-y-4">
            <div className="text-xs font-medium text-[#A6ACB8]">Capabilities</div>
            <ul className="space-y-2.5 text-sm">
              {CAPABILITIES.map((cap) => (
                <li key={cap.id}>
                  <a
                    href={`/capabilities#${cap.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/capabilities', cap.id);
                    }}
                    className="inline-flex items-baseline gap-2.5 text-white/90 hover:text-[#F36B21] transition-colors"
                  >
                    <span className="text-xs font-medium text-[#F36B21] tabular-nums">
                      {cap.index}
                    </span>
                    <span>{cap.title}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#A6ACB8]">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span>© {new Date().getFullYear()} InfraEvents</span>
            <span aria-hidden="true">·</span>
            <span>Australia</span>
            <span aria-hidden="true">·</span>
            <span>Integrated Event Infrastructure</span>
          </div>
          <div>
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/contact');
              }}
              className="text-white hover:text-[#F36B21] transition-colors font-medium"
            >
              Project &amp; Tender Enquiries →
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
