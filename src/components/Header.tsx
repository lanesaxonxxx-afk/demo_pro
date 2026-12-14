import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X, ArrowUpRight } from 'lucide-react';
import {
  BRAND_LOGO_REVERSE_URL,
  CAPABILITIES,
  type CapabilityId,
  type PageRoute,
} from '../data/infraContent';

interface HeaderProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute, hash?: CapabilityId) => void;
}

export function Header({ currentRoute, onNavigate }: HeaderProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDropdownOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleLinkClick = (route: PageRoute, hash?: CapabilityId) => {
    setDropdownOpen(false);
    setMobileMenuOpen(false);
    onNavigate(route, hash);
  };

  const navLinkClass = (active: boolean) =>
    `relative py-1 text-sm font-medium tracking-tight transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F36B21] ${
      active ? 'text-white' : 'text-[#A6ACB8] hover:text-white'
    }`;

  return (
    <header className="sticky top-0 z-50 bg-[#17191D]/95 backdrop-blur-md border-b border-[#2D3139]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 h-16 lg:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Official InfraEvents Reverse Logo (Unaltered Asset) */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('/');
          }}
          aria-label="InfraEvents Home"
          className="flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F36B21]"
        >
          <img
            src={BRAND_LOGO_REVERSE_URL}
            alt="InfraEvents"
            className="h-6 sm:h-7 w-auto object-contain"
          />
        </a>

        {/* Zone 2: Primary Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-8"
        >
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/');
            }}
            className={navLinkClass(currentRoute === '/')}
          >
            Home
            {currentRoute === '/' && (
              <span className="absolute left-0 right-0 -bottom-1 h-[2px] bg-[#F36B21]" />
            )}
          </a>

          <a
            href="/about"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/about');
            }}
            className={navLinkClass(currentRoute === '/about')}
          >
            About
            {currentRoute === '/about' && (
              <span className="absolute left-0 right-0 -bottom-1 h-[2px] bg-[#F36B21]" />
            )}
          </a>

          {/* Capabilities Dropdown */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <div className="flex items-center gap-1">
              <a
                href="/capabilities"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick('/capabilities');
                }}
                className={navLinkClass(currentRoute === '/capabilities')}
              >
                Capabilities
                {currentRoute === '/capabilities' && (
                  <span className="absolute left-0 right-0 -bottom-1 h-[2px] bg-[#F36B21]" />
                )}
              </a>
              <button
                type="button"
                aria-label="Toggle Capabilities menu"
                aria-expanded={dropdownOpen}
                aria-haspopup="true"
                onClick={() => setDropdownOpen((prev) => !prev)}
                className="p-1 text-[#A6ACB8] hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-[#F36B21]"
              >
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-150 ${
                    dropdownOpen ? 'rotate-180 text-[#F36B21]' : ''
                  }`}
                />
              </button>
            </div>

            {dropdownOpen && (
              <div
                role="menu"
                aria-label="Capability Pillars"
                className="absolute left-0 top-full pt-3 w-[340px]"
              >
                <div className="bg-[#17191D] border border-[#2D3139] shadow-2xl p-2">
                  <div className="px-3 py-2 border-b border-[#2D3139] flex items-center justify-between">
                    <span className="text-xs font-medium text-[#A6ACB8]">
                      Five Integrated Capabilities
                    </span>
                    <a
                      href="/capabilities"
                      onClick={(e) => {
                        e.preventDefault();
                        handleLinkClick('/capabilities');
                      }}
                      className="text-xs font-medium text-[#F36B21] hover:underline whitespace-nowrap"
                    >
                      Overview
                    </a>
                  </div>
                  <div className="py-1">
                    {CAPABILITIES.map((cap) => (
                      <a
                        key={cap.id}
                        role="menuitem"
                        href={`/capabilities#${cap.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          handleLinkClick('/capabilities', cap.id);
                        }}
                        className="group flex items-start gap-3 px-3 py-2.5 hover:bg-[#202329] transition-colors"
                      >
                        <span className="text-xs font-medium text-[#F36B21] tabular-nums pt-0.5">
                          {cap.index}
                        </span>
                        <div className="min-w-0">
                          <div className="text-sm font-medium text-white group-hover:text-[#F36B21] transition-colors leading-snug">
                            {cap.title}
                          </div>
                          {cap.isPrimaryFocus && (
                            <div className="text-xs text-[#A6ACB8] mt-0.5">
                              Primary Specialist Focus
                            </div>
                          )}
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <a
            href="/projects"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/projects');
            }}
            className={navLinkClass(currentRoute === '/projects')}
          >
            Projects
            {currentRoute === '/projects' && (
              <span className="absolute left-0 right-0 -bottom-1 h-[2px] bg-[#F36B21]" />
            )}
          </a>

          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/contact');
            }}
            className={navLinkClass(currentRoute === '/contact')}
          >
            Contact
            {currentRoute === '/contact' && (
              <span className="absolute left-0 right-0 -bottom-1 h-[2px] bg-[#F36B21]" />
            )}
          </a>
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/contact');
            }}
            className="hidden sm:inline-flex items-center gap-2 bg-[#F36B21] hover:bg-[#DC5A14] text-white text-sm font-medium px-5 py-2.5 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <span>Enquire Now</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-white hover:text-[#F36B21] transition-colors focus-visible:outline-2 focus-visible:outline-[#F36B21]"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#17191D] border-t border-[#2D3139] px-5 py-6 space-y-6 max-h-[calc(100vh-4rem)] overflow-y-auto">
          <nav aria-label="Mobile Navigation" className="space-y-1">
            {(
              [
                { label: 'Home', route: '/' },
                { label: 'About Us', route: '/about' },
                { label: 'Capabilities', route: '/capabilities' },
                { label: 'Projects', route: '/projects' },
                { label: 'Contact', route: '/contact' },
              ] as Array<{ label: string; route: PageRoute }>
            ).map((item) => (
              <a
                key={item.route}
                href={item.route}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.route);
                }}
                className={`flex items-center justify-between py-3 px-2 text-lg font-medium border-b border-[#2D3139] ${
                  currentRoute === item.route ? 'text-[#F36B21]' : 'text-white'
                }`}
              >
                <span>{item.label}</span>
              </a>
            ))}
          </nav>

          <div className="space-y-2">
            <div className="text-xs font-medium text-[#A6ACB8] px-2">
              Capability Areas
            </div>
            <div className="space-y-1">
              {CAPABILITIES.map((cap) => (
                <a
                  key={cap.id}
                  href={`/capabilities#${cap.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick('/capabilities', cap.id);
                  }}
                  className="flex items-center gap-3 py-2.5 px-2 text-sm text-[#A6ACB8] hover:text-white"
                >
                  <span className="text-xs font-medium text-[#F36B21] tabular-nums">
                    {cap.index}
                  </span>
                  <span>{cap.title}</span>
                </a>
              ))}
            </div>
          </div>

          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/contact');
            }}
            className="w-full inline-flex items-center justify-center gap-2 bg-[#F36B21] hover:bg-[#DC5A14] text-white text-sm font-medium px-6 py-3.5 transition-colors"
          >
            <span>Discuss a Project</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      )}
    </header>
  );
}
