import { motion } from 'framer-motion';

const ParallaxSection = ({ id, className = "", contentClassName = "", children }) => {
  return (
    <section 
      id={id} 
      className={`relative w-full ${className}`}
      style={{ scrollMarginTop: '0px' }}
    >
      <motion.div 
        className={`relative w-full h-full ${contentClassName}`}
        initial={{ y: 80, opacity: 0, scale: 0.92 }}
        whileInView={{ y: 0, opacity: 1, scale: 1 }}
        viewport={{ margin: "-100px", once: false, amount: 0.1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        {children}
      </motion.div>
    </section>
  );
};

export default ParallaxSection;
