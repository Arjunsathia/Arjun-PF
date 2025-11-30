import { motion, useSpring, useScroll } from 'framer-motion';

const Navigation = ({ sections, activeSection, scrollToSection }) => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <>
      <motion.div className="progress-bar" style={{ scaleX }} />
      
      {/* Cupertino Style Picker Navigation */}
      <div className="cupertino-nav">
        <div className="picker-wheel">
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => scrollToSection(section.id)}
              className={`picker-item ${activeSection === section.id ? 'active' : ''}`}
            >
              <span className="picker-label">{section.label}</span>
              <span className="picker-dot"></span>
            </button>
          ))}
        </div>
      </div>
    </>
  );
};

export default Navigation;
