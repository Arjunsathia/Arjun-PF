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
    <section id="hero" ref={ref} style={{ position: 'relative', height: '100vh', overflow: 'hidden' }}>
      <motion.div 
        className="hero-section" 
        style={{ y, opacity }}
      >
        <div className="hero-image-container">
          <div className="image-wrapper">
            <img src={heroImage} alt="Portfolio Portrait" className="hero-image" />
            <div className="image-overlay"></div>
          </div>
        </div>
        
        <div className="hero-content">
          <div className="content-wrapper">
            <h1 className="title">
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
                className="italic-text"
                initial={{ x: 100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 0.6 }}
              >
                Refined
              </motion.span>
            </h1>
            
            <motion.p 
              className="description"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.9 }}
            >
              I transform ideas into high-performance, pixel-perfect web interfaces. 
              Focusing on modern aesthetics and seamless user interactions to leave a lasting impression.
            </motion.p>

            <motion.div 
              className="cta-group"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 1.2 }}
            >
              <button className="btn primary" onClick={() => scrollToSection('work')}>
                Explore Work
                <ArrowUpRight size={20} />
              </button>
              <button className="btn secondary" onClick={() => scrollToSection('contact')}>Contact Me</button>
            </motion.div>

            <motion.div 
              className="stats-container"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 1.5 }}
            >
              <div className="stat-item">
                <span className="stat-value">03+</span>
                <span className="stat-label">Years Exp.</span>
              </div>
              <div className="stat-item">
                <span className="stat-value">20+</span>
                <span className="stat-label">Projects</span>
              </div>
              <div className="stat-item">
                <span className="stat-value">100%</span>
                <span className="stat-label">Clients</span>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
