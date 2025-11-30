import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import ParallaxSection from './ui/ParallaxSection';

const WorkCard = ({ title, category, image, index }) => (
  <motion.div 
    className="work-card-premium"
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay: index * 0.1 }}
    viewport={{ once: true }}
    whileHover="hover"
  >
    <div className="work-image-wrapper">
      <motion.img 
        src={image} 
        alt={title} 
        className="work-image-premium"
        variants={{
          hover: { scale: 1.1 }
        }}
        transition={{ duration: 0.6, ease: [0.33, 1, 0.68, 1] }}
      />
      <div className="work-overlay-premium"></div>
      
      <motion.div 
        className="work-content-premium"
        variants={{
          hover: { y: 0, opacity: 1 }
        }}
        initial={{ y: 20, opacity: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="work-tags">
          <span className="work-category-premium">{category}</span>
        </div>
        <div className="work-header-row">
          <h3 className="work-title-premium">{title}</h3>
          <motion.button 
            className="work-btn-premium"
            whileHover={{ rotate: 45, scale: 1.1 }}
          >
            <ArrowUpRight size={20} />
          </motion.button>
        </div>
      </motion.div>
    </div>
  </motion.div>
);

const Work = () => {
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
    <ParallaxSection id="work" className="work-section-premium">
      <div className="section-header-premium">
        <motion.span 
          className="premium-tag"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          Portfolio
        </motion.span>
        <motion.h2 
          className="premium-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          Selected <span className="text-gradient-red">Works</span>
        </motion.h2>
      </div>

      <div className="work-gallery-premium">
        {projects.map((project, index) => (
          <WorkCard 
            key={index}
            index={index}
            {...project}
          />
        ))}
      </div>
    </ParallaxSection>
  );
};

export default Work;
