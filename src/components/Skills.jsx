import { motion } from 'framer-motion';
import ParallaxSection from './ui/ParallaxSection';
import { FaReact, FaNodeJs, FaGitAlt, FaFigma, FaDocker, FaAws } from 'react-icons/fa';
import { SiNextdotjs, SiTypescript, SiTailwindcss, SiJavascript, SiGraphql, SiMongodb, SiPostgresql, SiPython, SiDjango, SiFirebase } from 'react-icons/si';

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
    <ParallaxSection id="skills" className="skills-section-premium">
      <div className="section-header-premium">
        <motion.span 
          className="premium-tag"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          Technologies
        </motion.span>
        <motion.h2 
          className="premium-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          My Digital <span className="text-gradient-red">Arsenal</span>
        </motion.h2>
      </div>

      <div className="skills-grid-premium">
        {skills.map((skill, index) => (
          <motion.div 
            key={skill.name}
            className={`skill-card-premium ${skill.mobileOnly ? 'mobile-only-skill' : ''}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            viewport={{ once: true }}
            whileHover={{ y: -5 }}
          >
            <span className="skill-name-premium">{skill.name}</span>
            <div className="skill-icon-box" style={{ '--skill-color': skill.color }}>
              {skill.icon}
            </div>
            <span className="skill-category-label">{skill.category}</span>
            <div className="skill-glow" style={{ background: skill.color }}></div>
          </motion.div>
        ))}
      </div>
    </ParallaxSection>
  );
};

export default Skills;
