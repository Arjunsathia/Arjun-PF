import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Mail, Linkedin, Github } from 'lucide-react';


const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const toggleModal = () => setIsOpen(!isOpen);

  useEffect(() => {
    const handleScroll = () => {
      const contactSection = document.getElementById('contact');
      const footer = document.querySelector('.footer');
      
      const windowHeight = window.innerHeight;
      let shouldHide = false;

      // Check if we are at the very bottom of the page
      if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 50) {
        shouldHide = true;
      }

      // Check if Contact section is in view
      if (contactSection) {
        const contactRect = contactSection.getBoundingClientRect();
        // If the top of the contact section is within the viewport (e.g., top 80% of screen)
        if (contactRect.top <= windowHeight * 0.8) {
          shouldHide = true;
        }
      }

      // Check if footer is in view (fallback)
      if (footer) {
        const footerRect = footer.getBoundingClientRect();
        if (footerRect.top <= windowHeight) {
          shouldHide = true;
        }
      }

      setIsVisible(!shouldHide);
    };

    // Delay the initial check and event listener attachment by 1 second
    const timer = setTimeout(() => {
      handleScroll(); // Initial check
      window.addEventListener('scroll', handleScroll);
    }, 1000);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <>
      {/* Floating Circle Button */}
      <AnimatePresence>
        {isVisible && (
          <div className="fixed top-8 left-8 z-[1000]">
            <motion.div
              className="w-[60px] h-[60px] rounded-full bg-[#141414]/60 backdrop-blur-md border border-white/10 flex items-center justify-center cursor-pointer relative shadow-[0_10px_30px_rgba(0,0,0,0.3)] transition-all duration-300 overflow-hidden group hover:bg-primary/10 hover:border-primary hover:scale-110 hover:shadow-[0_0_20px_rgba(224,74,74,0.4)]"
              onClick={toggleModal}
              initial={{ opacity: 0, scale: 0 }}
              animate={{
                opacity: 1,
                scale: [1, 1.05, 1],
                y: [0, -12, 0],
                rotate: [0, 5, -5, 0]
              }}
              exit={{ opacity: 0, scale: 0 }}
              transition={{
                y: {
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                },
                scale: {
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                },
                rotate: {
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut"
                },
                opacity: { duration: 0.3 }
              }}
              whileHover={{ scale: 1.15, rotate: 0 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="absolute -inset-0.5 rounded-full border-2 border-primary opacity-0 animate-[pulse-ring_2s_infinite]"></div>
              <MessageCircle className="text-white transition-all duration-300 group-hover:text-primary" size={28} />
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Modal Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 bg-black/60 backdrop-blur-[4px] z-[1001] flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={toggleModal}
          >
            <motion.div
              className="w-[90%] max-w-[400px] bg-dark border border-white/10 rounded-3xl p-8 relative shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] overflow-hidden"
              initial={{ scale: 0.8, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside modal
            >
              <div className="relative z-10">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="font-mono text-2xl text-white m-0">Let's Talk</h3>
                  <button className="bg-transparent border-none text-gray-400 cursor-pointer transition-colors duration-300 p-2 flex items-center justify-center hover:text-primary" onClick={toggleModal}>
                    <X size={24} />
                  </button>
                </div>

                <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
                  <input 
                    type="text" 
                    placeholder="Your Name" 
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white font-sans text-sm transition-all duration-300 focus:outline-none focus:border-primary focus:bg-white/10" 
                  />
                  <input 
                    type="email" 
                    placeholder="Your Email" 
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white font-sans text-sm transition-all duration-300 focus:outline-none focus:border-primary focus:bg-white/10" 
                  />
                  <textarea 
                    placeholder="How can I help you?" 
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white font-sans text-sm transition-all duration-300 focus:outline-none focus:border-primary focus:bg-white/10 min-h-[100px] resize-y"
                  ></textarea>
                  
                  <button 
                    type="submit" 
                    className="relative px-10 py-4 text-base font-bold rounded-none cursor-pointer transition-all duration-300 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] font-sans tracking-widest inline-flex items-center justify-center gap-3 uppercase -skew-x-[15deg] w-full bg-white text-black border-none hover:-skew-x-[15deg] hover:-translate-y-1.5 hover:-translate-x-0.5 hover:shadow-[8px_8px_0px_#8B0000] hover:bg-white hover:text-black group mt-2"
                  >
                    <span className="skew-x-[15deg] flex items-center gap-2">
                      Send Message <Send size={18} className="transition-transform duration-300 ease-out group-hover:skew-x-[15deg] group-hover:translate-x-1" />
                    </span>
                  </button>
                </form>

                <div className="mt-6 flex justify-center gap-4 border-t border-white/10 pt-6">
                  <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 transition-all duration-300 hover:bg-white hover:text-black hover:-translate-y-1" title="Email">
                    <Mail size={20} />
                  </a>
                  <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 transition-all duration-300 hover:bg-white hover:text-black hover:-translate-y-1" title="LinkedIn">
                    <Linkedin size={20} />
                  </a>
                  <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 transition-all duration-300 hover:bg-white hover:text-black hover:-translate-y-1" title="GitHub">
                    <Github size={20} />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ChatWidget;
