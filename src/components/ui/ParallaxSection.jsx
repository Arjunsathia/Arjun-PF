import { motion, useReducedMotion } from 'framer-motion';

const MotionDiv = motion.div;

const ParallaxSection = ({ id, className = "", contentClassName = "", children }) => {
  const shouldReduceMotion = useReducedMotion();

  const animationProps = shouldReduceMotion
    ? {}
    : {
        initial: { y: 36, opacity: 0, scale: 0.98 },
        whileInView: { y: 0, opacity: 1, scale: 1 },
        viewport: { margin: '0px 0px -80px 0px', once: true, amount: 0.12 },
        transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
      };

  return (
    <section 
      id={id} 
      className={`relative w-full ${className}`}
      style={{ scrollMarginTop: '24px' }}
    >
      <MotionDiv 
        className={`relative w-full h-full ${contentClassName}`}
        {...animationProps}
      >
        {children}
      </MotionDiv>
    </section>
  );
};

export default ParallaxSection;
