import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import ParallaxSection from './ui/ParallaxSection';

const MotionButton = motion.button;
const MotionDiv = motion.div;
const MotionH2 = motion.h2;
const MotionImg = motion.img;
const MotionSpan = motion.span;

const WorkCard = ({ title, category, image, index, onExplore }) => (
  <MotionDiv 
    className="relative aspect-[4/5] overflow-hidden rounded-2xl group max-lg:flex-none max-lg:w-[45vw] max-lg:snap-center max-lg:aspect-[3/4] max-md:w-[85vw] max-md:aspect-[4/5]"
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay: index * 0.1 }}
    viewport={{ once: true }}
    whileHover="hover"
  >
    <div className="w-full h-full relative overflow-hidden">
      <MotionImg 
        src={image} 
        alt={title} 
        loading="lazy"
        decoding="async"
        className="w-full h-full object-cover transition-transform duration-600 ease-[cubic-bezier(0.33,1,0.68,1)]"
        variants={{
          hover: { scale: 1.1 }
        }}
        transition={{ duration: 0.6, ease: [0.33, 1, 0.68, 1] }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-60 transition-opacity duration-400 group-hover:opacity-90 max-lg:opacity-100 max-lg:bg-gradient-to-t max-lg:from-black/90 max-lg:via-black/50 max-lg:to-transparent"></div>
      
      <MotionDiv 
        className="absolute bottom-0 left-0 right-0 p-8 z-20 max-lg:opacity-100 max-lg:translate-y-0 max-lg:p-6"
        variants={{
          hover: { y: 0, opacity: 1 }
        }}
        initial={{ y: 20, opacity: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="mb-4">
          <span className="font-sans text-xs uppercase tracking-wider text-white bg-primary/80 px-3 py-1.5 rounded-full inline-block backdrop-blur-sm">{category}</span>
        </div>
        <div className="flex justify-between items-end">
          <h3 className="font-mono text-[1.75rem] text-white leading-[1.1] m-0 max-lg:text-[1.5rem] max-md:text-[1.35rem]">{title}</h3>
          <MotionButton 
            type="button"
            onClick={onExplore}
            aria-label={`Start a project inspired by ${title}`}
            className="w-12 h-12 rounded-full bg-white text-black border-none flex items-center justify-center cursor-pointer transition-all duration-300 max-lg:w-10 max-lg:h-10"
            whileHover={{ rotate: 45, scale: 1.1 }}
          >
            <ArrowUpRight size={20} />
          </MotionButton>
        </div>
      </MotionDiv>
    </div>
  </MotionDiv>
);

const Work = ({ scrollToSection }) => {
  const projects = [
    {
      title: "Neon Finance",
      category: "Fintech App",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop"
    },
    {
      title: "Aura Spaces",
      category: "Real Estate",
      image: "https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2000&auto=format&fit=crop"
    },
    {
      title: "Zenith Fitness",
      category: "Health & Wellness",
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop"
    },
    {
      title: "Echo Stream",
      category: "Media Platform",
      image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1974&auto=format&fit=crop"
    },
    {
      title: "Nova AI",
      category: "Artificial Intelligence",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=2070&auto=format&fit=crop"
    },
    {
      title: "Urban Threads",
      category: "E-Commerce",
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070&auto=format&fit=crop"
    }
  ];

  return (
    <ParallaxSection id="work" className="relative py-20 px-8 min-h-screen flex flex-col justify-center max-lg:py-16 max-lg:px-0 max-lg:overflow-hidden max-md:py-16 max-md:min-h-0">
      <div className="text-center mb-16 max-lg:px-8 max-lg:mb-12 max-md:px-6 max-md:text-center">
        <MotionSpan 
          className="font-syne font-bold uppercase tracking-widest text-primary text-sm mb-4 inline-block"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          Portfolio
        </MotionSpan>
        <MotionH2 
          className="font-serif text-[3.5rem] font-bold text-white leading-[1.1] mb-2 max-md:text-[2.25rem] max-sm:text-[2rem]"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          Selected <span className="bg-gradient-to-br from-primary to-secondary bg-clip-text text-transparent">Works</span>
        </MotionH2>
      </div>

      <div className="grid grid-cols-1 gap-8 max-w-[1200px] mx-auto md:grid-cols-2 xl:grid-cols-3 max-lg:flex max-lg:overflow-x-auto max-lg:gap-6 max-lg:px-8 max-lg:pb-8 max-lg:snap-x max-lg:snap-mandatory max-lg:scrollbar-hide max-md:px-6 max-md:gap-4">
        {projects.map((project, index) => (
          <WorkCard 
            key={project.title}
            index={index}
            onExplore={() => scrollToSection('contact')}
            {...project}
          />
        ))}
      </div>
    </ParallaxSection>
  );
};

export default Work;
