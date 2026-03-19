import { createElement } from 'react';
import { motion } from 'framer-motion';
import { Code, Palette, Smartphone, Globe, ArrowUpRight } from 'lucide-react';
import ParallaxSection from './ui/ParallaxSection';

const MotionDiv = motion.div;
const MotionH2 = motion.h2;
const MotionSpan = motion.span;

const ServiceCard = ({ index, icon: IconComponent, title, desc }) => (
  <MotionDiv 
    className="relative bg-white/5 rounded-2xl overflow-hidden transition-all duration-400 h-full flex flex-col group hover:-translate-y-2.5 hover:bg-white/10 border border-white/10 hover:border-primary/50 max-md:p-0 max-md:rounded-xl"
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay: index * 0.1 }}
    viewport={{ once: true }}
  >
    <div className="p-10 flex flex-col h-full z-10 max-md:p-5 max-sm:p-4">
      <div className="flex justify-between items-start mb-8 max-md:mb-4 max-md:flex-col max-md:gap-2">
        <div className="w-[50px] h-[50px] bg-primary/10 rounded-xl flex items-center justify-center text-primary transition-all duration-400 group-hover:bg-primary group-hover:text-white group-hover:scale-110 group-hover:-rotate-6 group-hover:shadow-[0_10px_20px_rgba(224,74,74,0.3)] max-md:w-9 max-md:h-9 max-md:rounded-lg">
          {createElement(IconComponent, { size: 28, strokeWidth: 1.5 })}
        </div>
        <span className="font-syne text-5xl font-extrabold text-white/5 leading-[0.8] transition-all duration-400 group-hover:text-white/10 group-hover:-translate-x-1 max-md:text-2xl max-md:absolute max-md:top-4 max-md:right-4">0{index + 1}</span>
      </div>
      
      <h3 className="font-mono text-2xl text-white mb-4 leading-tight max-md:text-lg max-md:mb-2 max-sm:text-base">{title}</h3>
      <p className="font-sans text-[0.95rem] text-gray-400 leading-relaxed mb-8 flex-grow max-md:text-xs max-md:mb-4 max-md:line-clamp-3">{desc}</p>
      
      <div className="flex items-center justify-between mt-auto pt-6 border-t border-white/5 max-md:pt-4">
        <span className="font-syne text-sm font-bold text-white uppercase tracking-wider max-md:text-xs">Explore</span>
        <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-white transition-all duration-300 group-hover:bg-white group-hover:text-black group-hover:rotate-45 max-md:w-6 max-md:h-6">
          <ArrowUpRight size={18} />
        </div>
      </div>
    </div>
  </MotionDiv>
);

const Services = () => {
  const services = [
    {
      icon: Code,
      title: "Web Development",
      desc: "Architecting scalable, high-performance web applications using modern frameworks like React and Next.js."
    },
    {
      icon: Palette,
      title: "UI/UX Design",
      desc: "Crafting intuitive, user-centric interfaces that blend aesthetics with functionality for maximum engagement."
    },
    {
      icon: Smartphone,
      title: "Responsive Design",
      desc: "Ensuring flawless experiences across all devices, from large desktop displays to mobile screens."
    },
    {
      icon: Globe,
      title: "SEO Optimization",
      desc: "Implementing technical SEO strategies to maximize visibility and drive organic traffic to your digital assets."
    }
  ];

  return (
    <ParallaxSection id="services" className="relative py-32 px-8 min-h-screen flex flex-col justify-center max-lg:py-24 max-md:py-16 max-md:px-4 max-md:min-h-0">
      <div className="mb-20 text-center max-w-[1200px] mx-auto max-md:mb-10">
        <MotionSpan 
          className="font-syne font-bold uppercase tracking-widest text-primary text-sm mb-4 inline-block"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          Expertise
        </MotionSpan>
        <MotionH2 
          className="font-serif text-5xl leading-[1.1] mb-8 text-white max-md:text-[2rem]"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          Curated <span className="bg-gradient-to-r from-white to-primary bg-clip-text text-transparent">Digital Services</span>
        </MotionH2>
      </div>

      <div className="grid grid-cols-2 gap-8 max-w-[1200px] mx-auto md:grid-cols-2 xl:grid-cols-4 max-md:gap-4 max-sm:gap-3">
        {services.map((service, index) => (
          <ServiceCard 
            key={index}
            index={index}
            {...service}
          />
        ))}
      </div>
    </ParallaxSection>
  );
};

export default Services;
