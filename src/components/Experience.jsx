import { motion } from 'framer-motion';
import ParallaxSection from './ui/ParallaxSection';

const TimelineItem = ({ year, role, company, desc, index }) => (
  <motion.div 
    className="timeline-item-premium"
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    transition={{ delay: index * 0.1 }}
    viewport={{ once: true }}
  >
    <div className="timeline-marker-premium"></div>
    <div className="timeline-content-premium">
      <div className="timeline-header">
        <span className="timeline-year-premium">{year}</span>
        <h3 className="timeline-role-premium">{role}</h3>
        <span className="timeline-company-premium">{company}</span>
      </div>
      <p className="timeline-desc-premium">{desc}</p>
    </div>
  </motion.div>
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
    <ParallaxSection id="experience" className="experience-section-premium">
      <div className="section-header-premium">
        <motion.span 
          className="premium-tag"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          Career Path
        </motion.span>
        <motion.h2 
          className="premium-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          Professional <span className="text-gradient-red">Journey</span>
        </motion.h2>
      </div>

      <div className="timeline-premium">
        <div className="timeline-line"></div>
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
