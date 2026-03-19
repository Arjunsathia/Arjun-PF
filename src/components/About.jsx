import { createElement } from 'react';
import { motion } from 'framer-motion';
import ParallaxSection from './ui/ParallaxSection';
import { ArrowRight, Code2, Cpu, Globe2 } from 'lucide-react';
import heroImage from '../assets/img2.jpg';

const MotionA = motion.a;
const MotionDiv = motion.div;

const StatBadge = ({ icon: IconComponent, label, value }) => (
  <MotionDiv 
    className="flex items-center gap-4 bg-white/5 px-5 py-3 rounded-full border border-white/5 cursor-pointer hover:bg-white/10 hover:-translate-y-1 transition-all max-md:w-full max-md:justify-center max-md:px-4"
    whileHover={{ y: -5, backgroundColor: "rgba(255, 255, 255, 0.1)" }}
  >
    <div className="bg-primary/10 p-2 rounded-full flex items-center justify-center">
      {createElement(IconComponent, { size: 20, color: '#e04a4a' })}
    </div>
    <div className="flex flex-col min-w-0">
      <span className="font-syne font-bold text-[1.1rem] text-white leading-none">{value}</span>
      <span className="text-xs text-gray-500 uppercase tracking-wider">{label}</span>
    </div>
  </MotionDiv>
);

const About = () => {
  return (
    <ParallaxSection id="about" className="relative py-32 px-8 overflow-hidden min-h-screen flex flex-col justify-center max-lg:py-24 max-md:py-16 max-md:px-6 max-md:min-h-0">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 gap-16 items-center lg:grid-cols-2 lg:gap-24 max-md:gap-12">
        {/* Left Column - Visual */}
        <div className="relative flex justify-center">
          <div className="relative w-full max-w-[450px] aspect-[3/4] group max-sm:max-w-full">
            <div className="w-full h-full rounded-3xl overflow-hidden relative z-20 shadow-[0_20px_40px_rgba(0,0,0,0.4)]">
              <img
                src={heroImage}
                alt="Profile"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-700 ease-out grayscale group-hover:scale-105 group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent pointer-events-none"></div>
            </div>
            <div className="absolute w-[150px] h-[150px] border-2 border-primary/30 z-10 transition-transform duration-500 ease-out -top-5 -right-5 rounded-tr-3xl border-l-0 border-b-0 group-hover:translate-x-2.5 group-hover:-translate-y-2.5"></div>
            <div className="absolute w-[150px] h-[150px] border-2 border-primary/30 z-10 transition-transform duration-500 ease-out -bottom-5 -left-5 rounded-bl-3xl border-r-0 border-t-0 group-hover:-translate-x-2.5 group-hover:translate-y-2.5"></div>
            
            {/* Floating Stats */}
            <MotionDiv 
              className="absolute bg-[#141414]/90 backdrop-blur-md border border-white/10 p-4 rounded-xl flex items-center gap-4 z-30 shadow-[0_10px_20px_rgba(0,0,0,0.3)] max-md:p-3 max-sm:scale-90 top-[10%] -left-[30px] max-md:-left-2.5 max-md:top-[5%] max-sm:left-0 max-sm:top-[2%] max-sm:origin-top-left"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Code2 size={24} className="text-primary" />
              <div>
                <span className="block font-bold text-white">Clean Code</span>
                <span className="text-xs opacity-70 text-gray-400">Architecture</span>
              </div>
            </MotionDiv>

            <MotionDiv 
              className="absolute bg-[#141414]/90 backdrop-blur-md border border-white/10 p-4 rounded-xl flex items-center gap-4 z-30 shadow-[0_10px_20px_rgba(0,0,0,0.3)] max-md:p-3 max-sm:scale-90 bottom-[15%] -right-[30px] max-md:-right-2.5 max-md:bottom-[10%] max-sm:right-0 max-sm:bottom-[5%] max-sm:origin-bottom-right"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Globe2 size={24} className="text-primary" />
              <div>
                <span className="block font-bold text-white">Global</span>
                <span className="text-xs opacity-70 text-gray-400">Clients</span>
              </div>
            </MotionDiv>
          </div>
        </div>

        {/* Right Column - Content */}
        <div className="max-md:flex max-md:flex-col max-md:items-center max-md:text-center">
          <MotionDiv 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="font-syne font-bold uppercase tracking-widest text-primary text-sm mb-4 block max-md:text-center">About Me</span>
            <h2 className="font-serif text-5xl leading-[1.1] mb-8 text-white max-lg:text-[2.5rem] max-md:text-[2.25rem] max-sm:text-[2rem]">
              Architecting <br />
              <span className="bg-gradient-to-r from-white to-primary bg-clip-text text-transparent">Digital Excellence</span>
            </h2>
          </MotionDiv>

          <div className="mb-6">
            <p className="font-sans text-[1.1rem] leading-[1.8] text-gray-400 mb-6 max-md:text-base">
              I am a <span className="text-white font-medium">creative technologist</span> driven by the intersection of design and engineering. 
              My philosophy is simple: technology should not just function; it should <span className="font-serif italic text-primary">inspire</span>.
            </p>
            <p className="font-sans text-[1.1rem] leading-[1.8] text-gray-400 mb-6 max-md:text-base">
              With a background in advanced frontend architecture, I specialize in building scalable, 
              high-performance applications that feel effortless to use. I don't just write code; 
              I craft <span className="text-white font-medium">immersive narratives</span> through the browser.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 my-10 w-full max-md:gap-3">
            <StatBadge icon={Cpu} label="Performance" value="100%" />
            <StatBadge icon={Code2} label="Projects" value="50+" />
          </div>

          <MotionA 
            href="#experience"
            className="border-none bg-transparent text-white font-syne font-bold text-base flex items-center gap-2 cursor-pointer p-0 border-b border-primary pb-0.5 hover:translate-x-2.5 transition-transform"
            whileHover={{ x: 10 }}
          >
            Read My Story <ArrowRight size={18} />
          </MotionA>
        </div>
      </div>
    </ParallaxSection>
  );
};

export default About;
