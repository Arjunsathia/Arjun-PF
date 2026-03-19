import { motion } from 'framer-motion';
import ParallaxSection from './ui/ParallaxSection';
import { FaReact, FaNodeJs, FaGitAlt, FaFigma, FaDocker, FaAws } from 'react-icons/fa';
import { SiNextdotjs, SiTypescript, SiTailwindcss, SiJavascript, SiGraphql, SiMongodb, SiPostgresql, SiPython, SiDjango, SiFirebase } from 'react-icons/si';

const MotionDiv = motion.div;
const MotionH2 = motion.h2;
const MotionSpan = motion.span;

const skills = [
  // Languages
  { name: 'JavaScript', icon: <SiJavascript />, color: '#F7DF1E', category: 'Language' },
  { name: 'TypeScript', icon: <SiTypescript />, color: '#3178C6', category: 'Language' },
  { name: 'Python', icon: <SiPython />, color: '#3776AB', category: 'Language' },
  
  // Frontend
  { name: 'React', icon: <FaReact />, color: '#61DAFB', category: 'Frontend' },
  { name: 'Next.js', icon: <SiNextdotjs />, color: '#ffffff', category: 'Frontend' },
  { name: 'Tailwind', icon: <SiTailwindcss />, color: '#06B6D4', category: 'Frontend' },
  
  // Backend
  { name: 'Node.js', icon: <FaNodeJs />, color: '#339933', category: 'Backend' },
  { name: 'Django', icon: <SiDjango />, color: '#092E20', category: 'Backend' },
  { name: 'GraphQL', icon: <SiGraphql />, color: '#E10098', category: 'Backend' },
  { name: 'Firebase', icon: <SiFirebase />, color: '#FFCA28', category: 'Backend', mobileOnly: true },
  
  // Database
  { name: 'MongoDB', icon: <SiMongodb />, color: '#47A248', category: 'Database' },
  { name: 'PostgreSQL', icon: <SiPostgresql />, color: '#4169E1', category: 'Database' },
  
  // DevOps & Cloud
  { name: 'Docker', icon: <FaDocker />, color: '#2496ED', category: 'DevOps' },
  { name: 'AWS', icon: <FaAws />, color: '#FF9900', category: 'Cloud' },
  { name: 'Git', icon: <FaGitAlt />, color: '#F05032', category: 'Version Control' },
  
  // Design
  { name: 'Figma', icon: <FaFigma />, color: '#F24E1E', category: 'Design' },
];

const Skills = () => {
  return (
    <ParallaxSection id="skills" className="relative py-20 px-8 min-h-screen flex flex-col justify-center max-md:py-16 max-md:px-0 max-md:min-h-0">
      <div className="text-center mb-16 max-md:mb-6 max-md:px-4">
        <MotionSpan 
          className="font-syne font-bold uppercase tracking-widest text-primary text-sm mb-4 inline-block"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          Technologies
        </MotionSpan>
        <MotionH2 
          className="font-serif text-[3.5rem] font-bold text-white leading-[1.1] mb-2 max-md:text-[1.75rem] max-md:mb-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          My Digital <span className="bg-gradient-to-br from-primary to-secondary bg-clip-text text-transparent">Arsenal</span>
        </MotionH2>
      </div>

      <div className="grid grid-cols-2 gap-6 max-w-[1200px] mx-auto px-4 sm:grid-cols-3 lg:grid-cols-5 max-md:grid-cols-3 max-md:gap-2 max-md:px-3 max-sm:gap-1.5 max-sm:px-2">
        {skills.map((skill, index) => (
          <MotionDiv 
            key={skill.name}
            className={`relative bg-white/5 border border-white/5 rounded-2xl p-5 flex flex-col items-center justify-between gap-3 overflow-hidden cursor-pointer transition-all duration-400 min-h-[160px] group hover:bg-white/10 hover:border-white/20 hover:-translate-y-1 hover:shadow-[0_10px_30px_-10px_rgba(0,0,0,0.5)] max-md:p-3 max-md:min-h-0 max-md:h-[100px] max-md:gap-1 max-md:rounded-[10px] max-md:backdrop-blur-sm max-sm:h-[95px] ${skill.mobileOnly ? 'hidden' : ''}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            viewport={{ once: true }}
            whileHover={{ y: -5 }}
          >
            <span className="font-mono text-[0.95rem] font-medium text-gray-200 transition-all duration-300 text-center z-10 group-hover:text-white max-md:text-[0.7rem] max-md:font-semibold max-md:whitespace-nowrap max-md:overflow-hidden max-md:text-ellipsis max-md:max-w-full max-md:px-0.5">{skill.name}</span>
            <div 
              className="w-[45px] h-[45px] rounded-xl bg-white/5 flex items-center justify-center text-[1.35rem] text-gray-400 border border-white/10 transition-all duration-300 z-10 group-hover:bg-white/10 group-hover:text-[var(--skill-color)] group-hover:border-[var(--skill-color)] group-hover:shadow-[0_0_15px_var(--skill-color)] group-hover:scale-110 max-md:w-[30px] max-md:h-[30px] max-md:text-base max-md:rounded-lg max-md:mb-0" 
              style={{ '--skill-color': skill.color }}
            >
              {skill.icon}
            </div>
            <span className="font-sans text-[0.7rem] text-gray-500 uppercase tracking-wider bg-white/5 px-2.5 py-1 rounded-full border border-white/5 transition-all duration-300 z-10 group-hover:text-gray-400 group-hover:border-white/10 group-hover:bg-white/5 max-md:text-[0.5rem] max-md:px-1.5 max-md:py-0.5 max-md:rounded max-md:bg-white/5 max-md:tracking-normal">{skill.category}</span>
            <div className="absolute top-1/2 left-1/2 w-[120%] h-[120%] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0 blur-[40px] pointer-events-none transition-opacity duration-400 z-0 group-hover:opacity-15" style={{ background: skill.color }}></div>
          </MotionDiv>
        ))}
      </div>
    </ParallaxSection>
  );
};

export default Skills;
