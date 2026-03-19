import { motion } from 'framer-motion';
import ParallaxSection from './ui/ParallaxSection';

const MotionDiv = motion.div;
const MotionH2 = motion.h2;
const MotionSpan = motion.span;

const TimelineItem = ({ year, role, company, desc, index }) => (
  <MotionDiv 
    className="relative mb-16 pl-8 group max-md:mb-12 max-md:pl-6 max-sm:mb-10 max-sm:pl-4"
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    transition={{ delay: index * 0.1 }}
    viewport={{ once: true }}
  >
    <div className="absolute -left-[2.6rem] top-0 w-5 h-5 bg-[#0a0a0a] border-2 border-primary rounded-full z-20 transition-all duration-300 shadow-[0_0_0_4px_#0a0a0a] group-hover:bg-primary group-hover:shadow-[0_0_0_4px_#0a0a0a,0_0_15px_rgba(224,74,74,0.5)] max-md:w-4 max-md:h-4 max-md:-left-[2.05rem] max-md:top-1 max-sm:-left-[1.55rem] max-sm:top-[0.35rem] max-sm:w-[14px] max-sm:h-[14px]"></div>
    <div className="bg-white/5 border border-white/5 rounded-2xl p-8 transition-all duration-300 group-hover:bg-white/10 group-hover:border-white/10 group-hover:translate-x-2.5 max-md:p-6 max-sm:p-5">
      <div className="flex flex-col gap-2 mb-6 sm:flex-row sm:items-baseline sm:gap-4 sm:flex-wrap max-sm:flex-col max-sm:gap-1 max-sm:mb-4">
        <span className="font-syne font-bold text-primary text-sm px-3 py-1 bg-primary/10 rounded-full inline-block max-sm:text-xs max-sm:px-2.5 max-sm:py-0.5 max-sm:mb-2">{year}</span>
        <h3 className="font-mono text-2xl text-white leading-tight max-md:text-[1.35rem] max-sm:text-[1.2rem] max-sm:mb-1">{role}</h3>
        <span className="font-sans text-base text-gray-400 font-normal max-md:text-sm max-sm:text-[0.85rem] before:content-['@'] before:text-primary before:mr-2">{company}</span>
      </div>
      <p className="font-sans text-base leading-relaxed text-gray-400 max-sm:text-[0.9rem] max-sm:leading-[1.6]">{desc}</p>
    </div>
  </MotionDiv>
);

const Experience = () => {
  const experiences = [
    {
      year: "2024 - Present",
      role: "Senior Frontend Engineer",
      company: "TechFlow Solutions",
      desc: "Spearheading the frontend architecture for enterprise-scale applications. Implementing micro-frontends and establishing a robust design system used across 5+ products."
    },
    {
      year: "2022 - 2024",
      role: "Web Developer",
      company: "Creative Pulse Agency",
      desc: "Crafted award-winning digital experiences for global brands. Specialized in WebGL interactions and performance optimization, achieving a 40% improvement in load times."
    },
    {
      year: "2020 - 2022",
      role: "Freelance Developer",
      company: "Self-Employed",
      desc: "Partnered with early-stage startups to build MVPs and scalable web platforms. Delivered 15+ successful projects ranging from e-commerce to SaaS dashboards."
    }
  ];

  return (
    <ParallaxSection id="experience" className="relative py-20 px-8 min-h-screen flex flex-col justify-center max-lg:py-16 max-lg:px-8 max-md:py-16 max-md:px-6 max-md:min-h-0">
      <div className="text-center mb-16 max-md:mb-12">
        <MotionSpan 
          className="font-syne font-bold uppercase tracking-widest text-primary text-sm mb-4 inline-block"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          Career Path
        </MotionSpan>
        <MotionH2 
          className="font-serif text-[3.5rem] font-bold text-white leading-[1.1] mb-2 max-md:text-[2.25rem] max-sm:text-[2rem]"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          Professional <span className="bg-gradient-to-br from-primary to-secondary bg-clip-text text-transparent">Journey</span>
        </MotionH2>
      </div>

      <div className="relative max-w-[800px] mx-auto pl-8 max-md:pl-6 max-sm:pl-4">
        <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-white/10">
          <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-primary to-transparent opacity-50"></div>
        </div>
        {experiences.map((exp, index) => (
          <TimelineItem 
            key={index}
            index={index}
            {...exp}
          />
        ))}
      </div>
    </ParallaxSection>
  );
};

export default Experience;
