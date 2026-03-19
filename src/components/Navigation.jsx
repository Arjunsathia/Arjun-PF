import { useEffect, useRef } from 'react';
import { motion, useReducedMotion, useSpring, useScroll } from 'framer-motion';

const MotionDiv = motion.div;

const Navigation = ({ activeSection, scrollToSection, sections }) => {
  const { scrollYProgress } = useScroll();
  const mobileItemRefs = useRef({});
  const shouldReduceMotion = useReducedMotion();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });
  const showNavigation = activeSection !== 'hero';

  useEffect(() => {
    if (!showNavigation) return;

    const activeButton = mobileItemRefs.current[activeSection];
    activeButton?.scrollIntoView({
      behavior: shouldReduceMotion ? 'auto' : 'smooth',
      block: 'nearest',
      inline: 'center'
    });
  }, [activeSection, shouldReduceMotion, showNavigation]);

  return (
    <>
      <MotionDiv className="fixed top-0 left-0 right-0 h-0.5 bg-primary origin-left z-[1000] shadow-[0_0_15px_rgba(224,74,74,0.8)]" style={{ scaleX }} />
      
      <nav className={`fixed right-10 top-1/2 z-[100] flex -translate-y-1/2 flex-col items-center transition-all duration-500 max-lg:hidden ${showNavigation ? 'translate-x-0 opacity-100' : 'pointer-events-none translate-x-6 opacity-0'}`}>
        <div className="relative flex flex-col gap-8 py-4">
          {/* Vertical Line */}
          <div className="absolute top-0 bottom-0 left-1/2 w-[1px] bg-gradient-to-b from-transparent via-white/10 to-transparent -translate-x-1/2 z-0"></div>
          
          {sections.map((section) => (
            <button
              key={section.id}
              type="button"
              onClick={() => scrollToSection(section.id)}
              aria-label={`Go to ${section.label}`}
              aria-current={activeSection === section.id ? 'true' : 'false'}
              className={`relative flex h-8 w-8 items-center justify-center border-none bg-transparent p-0 z-10 group ${activeSection === section.id ? 'active' : ''}`}
            >
              <span className={`relative z-20 flex h-3.5 w-3.5 items-center justify-center rounded-full border transition-all duration-300 ${activeSection === section.id ? 'border-primary/40 bg-primary/10 shadow-[0_0_0_4px_rgba(224,74,74,0.12),0_0_18px_rgba(224,74,74,0.3)]' : 'border-white/18 bg-[#070707] group-hover:border-white/40 group-hover:bg-white/[0.05]'}`}>
                <span className={`h-1.5 w-1.5 rounded-full transition-all duration-300 ${activeSection === section.id ? 'bg-primary' : 'bg-white/45 group-hover:bg-white/80'}`}></span>
              </span>
              <span className={`absolute right-[30px] font-syne text-[0.7rem] font-semibold tracking-widest uppercase text-white opacity-0 translate-x-2.5 transition-all duration-300 whitespace-nowrap pointer-events-none drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)] group-hover:opacity-100 group-hover:translate-x-0 ${activeSection === section.id ? '!opacity-100 !translate-x-0 !text-primary' : ''}`}>
                {section.label}
              </span>
            </button>
          ))}
        </div>
      </nav>

      {/* Mobile Navigation */}
      <nav className={`safe-area-bottom fixed bottom-0 left-0 right-0 z-[100] px-4 pb-4 transition-all duration-500 lg:hidden ${showNavigation ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-full opacity-0'}`}>
        <div className="mx-auto max-w-[560px]">
          <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[#070707]/80 p-2 shadow-[0_20px_60px_rgba(0,0,0,0.45)] ring-1 ring-white/[0.04] backdrop-blur-2xl">
            <div className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"></div>
            <div className="flex items-center gap-1 overflow-x-auto px-1 scrollbar-hide">
              {sections.map((section) => (
                <button
                  key={section.id}
                  type="button"
                  ref={(element) => {
                    mobileItemRefs.current[section.id] = element;
                  }}
                  onClick={() => scrollToSection(section.id)}
                  aria-label={`Go to ${section.label}`}
                  aria-current={activeSection === section.id ? 'true' : 'false'}
                  className={`group relative flex min-w-fit shrink-0 items-center gap-2 rounded-full px-4 py-3 transition-all duration-300 ${activeSection === section.id ? 'bg-white/[0.08] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_8px_20px_rgba(0,0,0,0.24)]' : 'text-white/45 hover:bg-white/[0.04] hover:text-white/80'}`}
                >
                  <span className={`flex h-2.5 w-2.5 items-center justify-center rounded-full border transition-all duration-300 ${activeSection === section.id ? 'border-primary/35 bg-primary/10' : 'border-white/10 bg-white/[0.03] group-hover:border-white/30'}`}>
                    <span className={`h-1 w-1 rounded-full transition-all duration-300 ${activeSection === section.id ? 'bg-primary shadow-[0_0_10px_rgba(224,74,74,0.75)]' : 'bg-white/30 group-hover:bg-white/70'}`}></span>
                  </span>
                  <span className="whitespace-nowrap text-[0.62rem] font-semibold uppercase tracking-[0.18em]">
                    {section.label}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navigation;
