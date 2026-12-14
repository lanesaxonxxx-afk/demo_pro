import { useCallback, useEffect, useState } from 'react';
import {
  type CapabilityId,
  type PageRoute,
  type ProjectScope,
} from './data/infraContent';
import { getPageMeta, isValidCapabilityId, normalizeRoute } from './utils/siteLogic';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { CapabilitiesPage } from './pages/CapabilitiesPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ContactPage } from './pages/ContactPage';

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() =>
    normalizeRoute(window.location.pathname)
  );
  const [activeHash, setActiveHash] = useState<CapabilityId | undefined>(() => {
    const raw = window.location.hash.replace('#', '');
    return isValidCapabilityId(raw) ? raw : undefined;
  });
  const [preselectedCapability, setPreselectedCapability] =
    useState<CapabilityId | null>(null);
  const [preselectedScope, setPreselectedScope] = useState<ProjectScope | null>(null);

  const navigate = useCallback((nextRoute: PageRoute, hash?: CapabilityId) => {
    const targetUrl = hash ? `${nextRoute}#${hash}` : nextRoute;
    window.history.pushState({}, '', targetUrl);
    setRoute(nextRoute);
    setActiveHash(hash);

    if (hash) {
      requestAnimationFrame(() => {
        setTimeout(() => {
          const el = document.getElementById(hash);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 60);
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      const next = normalizeRoute(window.location.pathname);
      const rawHash = window.location.hash.replace('#', '');
      setRoute(next);
      setActiveHash(isValidCapabilityId(rawHash) ? rawHash : undefined);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const meta = getPageMeta(route);
    document.title = meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) {
      descEl.setAttribute('content', meta.description);
    }
  }, [route]);

  useEffect(() => {
    if (route === '/capabilities' && activeHash) {
      const timer = setTimeout(() => {
        const el = document.getElementById(activeHash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 80);
      return () => clearTimeout(timer);
    }
  }, [route, activeHash]);

  const clearPreselection = useCallback(() => {
    setPreselectedCapability(null);
    setPreselectedScope(null);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#17191D]">
      <Header currentRoute={route} onNavigate={navigate} />

      <main className="flex-1">
        {route === '/' && <HomePage onNavigate={navigate} />}
        {route === '/about' && <AboutPage onNavigate={navigate} />}
        {route === '/capabilities' && (
          <CapabilitiesPage
            activeHash={activeHash}
            onNavigate={navigate}
            onPreselectCapability={(id) => setPreselectedCapability(id)}
          />
        )}
        {route === '/projects' && (
          <ProjectsPage
            onNavigate={navigate}
            onSelectScopeForEnquiry={(scope) => setPreselectedScope(scope)}
          />
        )}
        {route === '/contact' && (
          <ContactPage
            preselectedCapability={preselectedCapability}
            preselectedScope={preselectedScope}
            onClearPreselection={clearPreselection}
          />
        )}
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}
