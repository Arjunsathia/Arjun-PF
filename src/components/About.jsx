import { motion } from 'framer-motion';
import ParallaxSection from './ui/ParallaxSection';
import { ArrowRight, Code2, Cpu, Globe2 } from 'lucide-react';
import heroImage from '../assets/img2.jpg';

const StatBadge = ({ icon: Icon, label, value }) => (
  <motion.div 
    className="stat-badge"
    whileHover={{ y: -5, backgroundColor: "rgba(255, 255, 255, 0.1)" }}
  >
    <div className="stat-icon-box">
      <Icon size={20} color="#e04a4a" />
    </div>
    <div className="stat-info">
      <span className="stat-value">{value}</span>
      <span className="stat-label">{label}</span>
    </div>
  </motion.div>
);

const About = () => {
  return (
    <ParallaxSection id="about" className="about-section-premium">
      <div className="about-container">
        {/* Left Column - Visual */}
        <div className="about-visual-col">
          <div className="image-frame">
            <div className="image-card">
              <img src={heroImage} alt="Profile" className="about-image" />
              <div className="image-overlay-gradient"></div>
            </div>
            <div className="frame-decoration top-right"></div>
            <div className="frame-decoration bottom-left"></div>
            
            {/* Floating Stats */}
            <motion.div 
              className="floating-stat-card card-1"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Code2 size={24} className="text-red" />
              <div>
                <span className="block font-bold">Clean Code</span>
                <span className="text-xs opacity-70">Architecture</span>
              </div>
            </motion.div>

            <motion.div 
              className="floating-stat-card card-2"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Globe2 size={24} className="text-red" />
              <div>
                <span className="block font-bold">Global</span>
                <span className="text-xs opacity-70">Clients</span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Right Column - Content */}
        <div className="about-content-col">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="premium-tag">About Me</span>
            <h2 className="premium-heading">
              Architecting <br />
              <span className="text-gradient-red">Digital Excellence</span>
            </h2>
          </motion.div>

          <div className="editorial-text">
            <p>
              I am a <span className="highlight-text">creative technologist</span> driven by the intersection of design and engineering. 
              My philosophy is simple: technology should not just function; it should <span className="italic-serif">inspire</span>.
            </p>
            <p>
              With a background in advanced frontend architecture, I specialize in building scalable, 
              high-performance applications that feel effortless to use. I don't just write code; 
              I craft <span className="highlight-text">immersive narratives</span> through the browser.
            </p>
          </div>

          <div className="stats-row">
            <StatBadge icon={Cpu} label="Performance" value="100%" />
            <StatBadge icon={Code2} label="Projects" value="50+" />
          </div>

          <motion.button 
            className="btn-link"
            whileHover={{ x: 10 }}
          >
            Read My Story <ArrowRight size={18} />
          </motion.button>
        </div>
      </div>
    </ParallaxSection>
  );
};

export default About;
