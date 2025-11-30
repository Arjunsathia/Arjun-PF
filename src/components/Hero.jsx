import { ArrowUpRight } from 'lucide-react';
import heroImage from '../assets/IMG_20251129_164531.png';
import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

const Hero = ({ scrollToSection }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const y = useTransform(smoothProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(smoothProgress, [0, 0.5], [1, 0]);

  return (
    <section id="hero" ref={ref} className="min-h-screen relative overflow-hidden">
      <motion.div 
        className="min-h-screen relative z-10 p-0 flex flex-col w-full bg-black md:flex-row md:items-center" 
        style={{ y, opacity }}
      >
        <div className="flex-1 h-[50vh] relative flex justify-center items-center overflow-hidden md:h-screen md:justify-end group">
          <div className="relative w-full h-full max-w-[800px]">
            <img src={heroImage} alt="Portfolio Portrait" className="w-full h-full object-cover opacity-85 contrast-[1.1] saturate-[1.1] transition-transform duration-700 ease-out group-hover:scale-[1.02]" />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/60 to-black pointer-events-none md:bg-gradient-to-r"></div>
          </div>
        </div>
        
        <div className="flex-1 p-16 flex flex-col justify-center items-start relative z-20 bg-black max-md:p-6 max-md:items-center max-md:text-center">
          <div className="max-w-[680px]">
            <h1 className="font-mono text-[4.5rem] leading-[0.9] font-black italic mb-6 tracking-wide text-white uppercase max-w-full md:text-[6rem] max-md:text-[2.5rem]">
              <motion.span 
                style={{ display: 'inline-block', marginRight: '0.5rem' }}
                initial={{ x: 100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
              >
                Digital
              </motion.span>
              <motion.span 
                style={{ display: 'inline-block' }}
                initial={{ x: 100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
              >
                Craft,
              </motion.span>
              <motion.span 
                className="font-mono italic font-black uppercase block text-[1em] mt-0 bg-gradient-to-b from-[#D23F3F] via-[#D23F3F] to-[#4a0f0f] bg-clip-text text-transparent text-[#D23F3F]"
                initial={{ x: 100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 0.6 }}
              >
                Refined
              </motion.span>
            </h1>
            
            <motion.p 
              className="font-mono text-xl text-gray-400 mb-10 leading-relaxed max-w-[520px] font-light"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.9 }}
            >
              I transform ideas into high-performance, pixel-perfect web interfaces. 
              Focusing on modern aesthetics and seamless user interactions to leave a lasting impression.
            </motion.p>

            <motion.div 
              className="flex gap-8 items-center mb-12 max-md:flex-col max-md:w-full max-md:gap-6"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 1.2 }}
            >
              <button 
                className="relative px-10 py-4 text-base font-bold rounded-none cursor-pointer transition-all duration-300 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] font-sans tracking-widest inline-flex items-center justify-center gap-3 uppercase -skew-x-[15deg] max-md:w-full max-md:skew-x-0 max-md:rounded bg-white text-black border-none hover:-skew-x-[15deg] hover:-translate-y-1.5 hover:-translate-x-0.5 hover:shadow-[8px_8px_0px_#8B0000] hover:bg-white hover:text-black max-md:hover:translate-y-[-4px] max-md:hover:shadow-lg group" 
                onClick={() => scrollToSection('work')}
              >
                <span className="skew-x-[15deg] max-md:skew-x-0 flex items-center gap-2">
                  Explore Work <ArrowUpRight size={20} className="transition-transform duration-300 ease-out group-hover:skew-x-[15deg] group-hover:translate-x-1" />
                </span>
              </button>
              <button 
                className="relative px-10 py-4 text-base font-bold rounded-none cursor-pointer transition-all duration-300 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] font-sans tracking-widest inline-flex items-center justify-center gap-3 uppercase -skew-x-[15deg] max-md:w-full max-md:skew-x-0 max-md:rounded bg-transparent text-white border border-white/30 hover:-skew-x-[15deg] hover:-translate-y-1.5 hover:-translate-x-0.5 hover:shadow-[8px_8px_0px_#8B0000] hover:border-[#8B0000] hover:bg-[#1a0505] hover:text-white max-md:hover:translate-y-[-4px] max-md:hover:shadow-lg" 
                onClick={() => scrollToSection('contact')}
              >
                <span className="skew-x-[15deg] max-md:skew-x-0">Contact Me</span>
              </button>
            </motion.div>

            <motion.div 
              className="flex gap-14 mb-12 pt-6 border-t border-white/10 max-md:justify-center max-md:gap-8 max-md:w-full"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 1.5 }}
            >
              <div className="flex flex-col gap-2">
                <span className="font-serif text-[2.5rem] font-normal italic text-white leading-none">03+</span>
                <span className="font-sans text-xs text-gray-400 uppercase tracking-[2px] font-medium">Years Exp.</span>
              </div>
              <div className="flex flex-col gap-2">
                <span className="font-serif text-[2.5rem] font-normal italic text-white leading-none">20+</span>
                <span className="font-sans text-xs text-gray-400 uppercase tracking-[2px] font-medium">Projects</span>
              </div>
              <div className="flex flex-col gap-2">
                <span className="font-serif text-[2.5rem] font-normal italic text-white leading-none">100%</span>
                <span className="font-sans text-xs text-gray-400 uppercase tracking-[2px] font-medium">Clients</span>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
