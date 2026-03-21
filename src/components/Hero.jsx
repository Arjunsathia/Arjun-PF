import { ArrowUpRight } from 'lucide-react';
import heroImage from '../assets/IMG_20251129_164531.png';
import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform, useSpring } from 'framer-motion';

const heroStats = [
  { value: '03+', label: 'Experience' },
  { value: '20+', label: 'Projects' },
  { value: '100%', label: 'Clients' },
];

const ctaBaseClass = 'group relative inline-flex w-full min-h-[50px] min-w-0 cursor-pointer items-center justify-center gap-3 border px-3 py-3 text-[0.66rem] font-bold uppercase tracking-[0.08em] transition-all duration-300 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] [-webkit-tap-highlight-color:transparent] -skew-x-[15deg] rounded-none sm:min-h-[54px] sm:px-4 sm:text-[0.72rem] sm:tracking-[0.12em] md:w-auto md:flex-none md:px-10 md:py-4 md:text-base md:tracking-widest';
const MotionDiv = motion.div;
const MotionSpan = motion.span;
const MotionP = motion.p;

const Hero = ({ scrollToSection }) => {
  const ref = useRef(null);
  const shouldReduceMotion = useReducedMotion();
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
    <section id="hero" ref={ref} className="relative overflow-hidden bg-black min-h-[100svh] md:min-h-screen">
      <MotionDiv 
        className="relative z-10 flex min-h-[100svh] w-full flex-col gap-6 bg-black sm:gap-10 md:min-h-screen md:flex-row md:items-stretch md:gap-0"
        style={shouldReduceMotion ? undefined : { y, opacity }}
      >
        <div className="group relative flex w-full items-end justify-center overflow-hidden md:min-h-screen md:flex-1 md:items-center md:justify-end">
          <div className="relative h-[40svh] min-h-[280px] max-h-[420px] w-full max-w-[800px] sm:h-[49svh] sm:min-h-[380px] sm:max-h-[560px] md:h-full md:min-h-screen md:max-h-none">
            <img
              src={heroImage}
              alt="Portfolio Portrait"
              fetchPriority="high"
              decoding="async"
              draggable="false"
              className="h-full w-full object-cover object-[center_20%] opacity-[0.92] transition-transform duration-700 ease-out group-hover:scale-[1.02] sm:object-[center_16%] md:object-center"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/0 via-black/18 via-[64%] to-black/95 md:bg-gradient-to-r md:from-black/5 md:via-black/35 md:to-black"></div>
          </div>
        </div>
        
        <div className="relative z-20 flex flex-1 items-start bg-black px-4 pb-8 pt-8 sm:px-8 sm:pb-14 sm:pt-14 md:items-center md:px-16 md:py-16">
          <div className="mx-auto mt-2 flex w-full max-w-[680px] flex-col items-center text-center sm:mt-7 md:mt-0 md:mx-0 md:items-start md:text-left">
            <h1 className="mb-4 max-w-full font-mono text-[clamp(1.75rem,9vw,5.2rem)] font-black italic uppercase leading-[0.88] tracking-[0.02em] text-white sm:mb-5 sm:tracking-[0.03em] md:tracking-[0.08em]">
              <span className="block whitespace-nowrap">
                <MotionSpan 
                  className="mr-2 inline-block sm:mr-3"
                  initial={{ x: 100, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                >
                  Digital
                </MotionSpan>
                <MotionSpan 
                  className="inline-block"
                  initial={{ x: 100, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
                >
                  Craft
                </MotionSpan>
              </span>
              <MotionSpan 
                className="mt-1 block bg-gradient-to-b from-[#D23F3F] via-[#D23F3F] to-[#4a0f0f] bg-clip-text font-mono text-[1em] font-black text-transparent"
                initial={{ x: 100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 0.6 }}
              >
                Refined
              </MotionSpan>
            </h1>
            
            <MotionP 
              className="mb-5 max-w-[22rem] font-mono text-[0.9rem] font-light leading-6 text-gray-400 sm:mb-6 sm:max-w-[32rem] sm:text-base sm:leading-7 md:mb-10 md:text-xl"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.9 }}
            >
              I transform ideas into high-performance, pixel-perfect web interfaces. 
              Focusing on modern aesthetics and seamless user interactions to leave a lasting impression.
            </MotionP>

            <MotionDiv 
              className="order-3 grid w-full max-w-[360px] grid-cols-2 gap-3 sm:max-w-[420px] md:order-none md:mb-10 md:flex md:w-auto md:max-w-none md:justify-start md:gap-4"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 1.2 }}
            >
              <button 
                className={`${ctaBaseClass} border-none bg-white text-black hover:-translate-x-0.5 hover:-translate-y-1.5 hover:bg-white hover:text-black hover:shadow-[8px_8px_0px_#8B0000]`}
                onClick={() => scrollToSection('work')}
              >
                <span className="flex skew-x-[15deg] items-center justify-center gap-1.5 text-center md:gap-2">
                  Explore Work <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform duration-300 ease-out group-hover:translate-x-1 md:h-[18px] md:w-[18px]" />
                </span>
              </button>
              <button 
                className={`${ctaBaseClass} border border-white/30 bg-transparent text-white hover:-translate-x-0.5 hover:-translate-y-1.5 hover:border-[#8B0000] hover:bg-[#1a0505] hover:text-white hover:shadow-[8px_8px_0px_#8B0000]`}
                onClick={() => scrollToSection('contact')}
              >
                <span className="skew-x-[15deg] text-center">Contact Me</span>
              </button>
            </MotionDiv>

            <MotionDiv 
              className="order-2 mb-6 grid w-full max-w-[360px] grid-cols-3 gap-2.5 border-t border-white/10 pt-5 sm:max-w-none sm:gap-3 md:order-none md:mb-0 md:pt-6"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 1.5 }}
            >
              {heroStats.map((stat) => (
                <div
                  key={stat.label}
                  className="flex min-w-0 min-h-[78px] flex-col items-center justify-center gap-1 rounded-xl border border-white/10 bg-white/[0.03] px-2 py-3 text-center md:min-h-0 md:items-start md:justify-start md:gap-2 md:rounded-none md:border-none md:bg-transparent md:px-0 md:py-0 md:text-left"
                >
                  <span className="font-serif text-[1.45rem] leading-none text-white sm:text-[1.8rem] md:text-[2.35rem]">{stat.value}</span>
                  <span className="font-sans text-[0.54rem] font-medium uppercase leading-[1.35] tracking-[0.14em] text-gray-400 sm:text-[0.62rem] md:text-xs md:tracking-[0.22em]">{stat.label}</span>
                </div>
              ))}
            </MotionDiv>
          </div>
        </div>
      </MotionDiv>
    </section>
  );
};

export default Hero;
