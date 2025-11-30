import { motion } from 'framer-motion';
import { Code, Palette, Smartphone, Globe, ArrowUpRight } from 'lucide-react';
import ParallaxSection from './ui/ParallaxSection';

const ServiceCard = ({ index, icon: Icon, title, desc }) => (
  <motion.div 
    className="service-card-premium"
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay: index * 0.1 }}
    viewport={{ once: true }}
  >
    <div className="card-content">
      <div className="service-header">
        <div className="icon-box">
          <Icon size={28} strokeWidth={1.5} />
        </div>
        <span className="service-index">0{index + 1}</span>
      </div>
      
      <h3 className="service-title-premium">{title}</h3>
      <p className="service-desc-premium">{desc}</p>
      
      <div className="service-footer">
        <span className="learn-more">Explore</span>
        <div className="arrow-icon">
          <ArrowUpRight size={18} />
        </div>
      </div>
    </div>
    <div className="card-gradient-border"></div>
  </motion.div>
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
    <ParallaxSection id="services" className="services-section-premium">
      <div className="section-header-premium">
        <motion.span 
          className="premium-tag"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          Expertise
        </motion.span>
        <motion.h2 
          className="premium-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          Curated <span className="text-gradient-red">Digital Services</span>
        </motion.h2>
      </div>

      <div className="services-grid-premium">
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
