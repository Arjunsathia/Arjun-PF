
import { useState, useEffect, useRef } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Work from './components/Work';
import Blog from './components/Blog';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ChatWidget from './components/ChatWidget';

const sections = [
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Journey' },
  { id: 'work', label: 'Work' },
  { id: 'blog', label: 'Insights' },
  { id: 'contact', label: 'Connect' },
];

const trackedSectionIds = ['hero', ...sections.map((section) => section.id)];

function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const pendingSectionRef = useRef(null);
  const pendingSectionTimeoutRef = useRef(null);

  useEffect(() => {
    let frameId = null;
    const viewportAnchorRatio = 0.38;
    const targetTolerance = 36;

    const clearPendingSection = () => {
      pendingSectionRef.current = null;
      if (pendingSectionTimeoutRef.current !== null) {
        window.clearTimeout(pendingSectionTimeoutRef.current);
        pendingSectionTimeoutRef.current = null;
      }
    };

    const getActiveSection = () => {
      const viewportAnchor = window.innerHeight * viewportAnchorRatio;
      let nextSection = trackedSectionIds[0];
      let closestDistance = Number.POSITIVE_INFINITY;

      trackedSectionIds.forEach((sectionId) => {
        const element = document.getElementById(sectionId);
        if (!element) return;

        const rect = element.getBoundingClientRect();
        const sectionContainsAnchor = rect.top <= viewportAnchor && rect.bottom >= viewportAnchor;

        if (sectionContainsAnchor) {
          nextSection = sectionId;
          closestDistance = -1;
          return;
        }

        if (closestDistance !== -1) {
          const distance = Math.abs(rect.top - viewportAnchor);
          if (distance < closestDistance) {
            closestDistance = distance;
            nextSection = sectionId;
          }
        }
      });

      return nextSection;
    };

    const isPendingTargetReached = (sectionId) => {
      const element = document.getElementById(sectionId);
      if (!element) return true;

      const viewportAnchor = window.innerHeight * viewportAnchorRatio;
      const rect = element.getBoundingClientRect();

      return rect.top <= viewportAnchor + targetTolerance && rect.bottom >= viewportAnchor - targetTolerance;
    };

    const updateActiveSection = () => {
      const pendingSection = pendingSectionRef.current;

      if (pendingSection) {
        if (isPendingTargetReached(pendingSection)) {
          clearPendingSection();
          setActiveSection(pendingSection);
          return;
        }

        setActiveSection((currentSection) => (
          currentSection === pendingSection ? currentSection : pendingSection
        ));
        return;
      }

      const nextSection = getActiveSection();
      setActiveSection((currentSection) => (
        currentSection === nextSection ? currentSection : nextSection
      ));
    };

    const requestSectionUpdate = () => {
      if (frameId !== null) return;
      frameId = window.requestAnimationFrame(() => {
        updateActiveSection();
        frameId = null;
      });
    };

    updateActiveSection();
    window.addEventListener('scroll', requestSectionUpdate, { passive: true });
    window.addEventListener('resize', requestSectionUpdate);
    window.addEventListener('wheel', clearPendingSection, { passive: true });
    window.addEventListener('touchstart', clearPendingSection, { passive: true });

    return () => {
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
      clearPendingSection();
      window.removeEventListener('scroll', requestSectionUpdate);
      window.removeEventListener('resize', requestSectionUpdate);
      window.removeEventListener('wheel', clearPendingSection);
      window.removeEventListener('touchstart', clearPendingSection);
    };
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (pendingSectionTimeoutRef.current !== null) {
        window.clearTimeout(pendingSectionTimeoutRef.current);
      }

      pendingSectionRef.current = id;
      pendingSectionTimeoutRef.current = window.setTimeout(() => {
        pendingSectionRef.current = null;
        pendingSectionTimeoutRef.current = null;
      }, 1200);

      setActiveSection(id);
      const top = window.scrollY + element.getBoundingClientRect().top;
      window.scrollTo({ top, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-dark text-white">
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute inset-0 bg-premium-gradient [background-position:center_top] [background-size:14px_14px,14px_14px,100%_100%] sm:[background-size:15px_15px,15px_15px,100%_100%] lg:[background-size:18px_18px,18px_18px,100%_100%]"></div>
        <div className="absolute inset-y-0 left-1/2 w-[92vw] max-w-[760px] -translate-x-1/2 bg-[radial-gradient(circle_at_center,rgba(224,74,74,0.14),transparent_68%)] opacity-80"></div>
      </div>

      <div className="relative z-10">
        <ChatWidget />
        <Navigation 
          sections={sections} 
          activeSection={activeSection} 
          scrollToSection={scrollToSection} 
        />

        <Hero scrollToSection={scrollToSection} />
        <About />
        <Services />
        <Skills />
        <Experience />
        <Work scrollToSection={scrollToSection} />
        <Blog scrollToSection={scrollToSection} />
        <Contact />
        <Footer />
      </div>
    </div>
  )
}

export default App
