import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ParallaxSection = ({ id, className, contentClassName = "", children }) => {
  const sectionRef = useRef(null);
  const contentRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(contentRef.current,
        { 
          y: 80, 
          opacity: 0,
          scale: 0.92,
          willChange: "transform, opacity",
          force3D: true
        },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1.5,
          ease: "expo.out",
          overwrite: "auto",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%", // Trigger earlier for better visibility
            end: "bottom 20%",
            toggleActions: "play reverse play reverse"
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      id={id} 
      ref={sectionRef}
      className={`relative w-full ${className}`}
      style={{ scrollMarginTop: '0px' }}
    >
      <div 
        ref={contentRef} 
        className={`relative w-full h-full ${contentClassName}`}
      >
        {children}
      </div>
    </section>
  );
};

export default ParallaxSection;
