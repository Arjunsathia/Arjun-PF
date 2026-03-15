import { motion, useSpring, useScroll } from 'framer-motion';

const Navigation = ({ activeSection, scrollToSection, sections }) => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <>
      <motion.div className="fixed top-0 left-0 right-0 h-0.5 bg-primary origin-left z-[1000] shadow-[0_0_15px_rgba(224,74,74,0.8)]" style={{ scaleX }} />
      
      <nav className="fixed right-10 top-1/2 -translate-y-1/2 z-[100] flex flex-col items-center max-lg:hidden">
        <div className="relative flex flex-col gap-8 py-4">
          {/* Vertical Line */}
          <div className="absolute top-0 bottom-0 left-1/2 w-[1px] bg-gradient-to-b from-transparent via-white/10 to-transparent -translate-x-1/2 z-0"></div>
          
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => scrollToSection(section.id)}
              className={`relative flex items-center justify-center bg-transparent border-none cursor-pointer p-0 w-5 h-5 z-10 group ${activeSection === section.id ? 'active' : ''}`}
            >
              <span className={`w-1.5 h-1.5 bg-[#0f0f0f] border border-white/40 rounded-full transition-all duration-400 relative z-20 group-hover:border-white group-hover:bg-white group-hover:scale-150 ${activeSection === section.id ? '!w-2.5 !h-2.5 !bg-primary !border-primary !shadow-[0_0_0_4px_rgba(224,74,74,0.2),0_0_20px_rgba(224,74,74,0.6)]' : ''}`}></span>
              <span className={`absolute right-[30px] font-syne text-[0.7rem] font-semibold tracking-widest uppercase text-white opacity-0 translate-x-2.5 transition-all duration-300 whitespace-nowrap pointer-events-none drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)] group-hover:opacity-100 group-hover:translate-x-0 ${activeSection === section.id ? '!opacity-100 !translate-x-0 !text-primary' : ''}`}>
                {section.label}
              </span>
            </button>
          ))}
        </div>
      </nav>

      {/* Mobile Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-[100] bg-[#050505]/95 backdrop-blur-md border-t border-white/10 px-4 py-3 lg:hidden safe-area-bottom">
        <div className="flex justify-between items-center max-w-[500px] mx-auto overflow-x-auto gap-4 scrollbar-hide">
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => scrollToSection(section.id)}
              className={`relative flex flex-col items-center justify-center bg-transparent border-none cursor-pointer p-2 min-w-[60px] group ${activeSection === section.id ? 'text-primary' : 'text-gray-400'}`}
            >
              <div className={`w-1 h-1 rounded-full mb-1 transition-all duration-300 ${activeSection === section.id ? 'bg-primary scale-100' : 'bg-transparent scale-0 group-hover:bg-white group-hover:scale-100'}`}></div>
              <span className={`text-[10px] uppercase font-bold tracking-wider transition-colors duration-300 ${activeSection === section.id ? 'text-primary' : 'group-hover:text-white'}`}>
                {section.label}
              </span>
            </button>
          ))}
        </div>
      </nav>
    </>
  );
};

export default Navigation;
