import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Mail, Linkedin, Github } from 'lucide-react';
import '../styles/chat-widget.css';

const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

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

    window.addEventListener('scroll', handleScroll);
    
    // Initial check with a small delay to ensure DOM is ready
    setTimeout(handleScroll, 100);

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Floating Circle Button */}
      <AnimatePresence>
        {isVisible && (
          <div className="chat-widget-container">
            <motion.div
              className="chat-circle"
              onClick={toggleModal}
              initial={{ opacity: 0, scale: 0 }}
              animate={{
                opacity: 1,
                scale: 1,
                y: [0, -8, 0],
              }}
              exit={{ opacity: 0, scale: 0 }}
              transition={{
                y: {
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                },
                opacity: { duration: 0.3 },
                scale: { duration: 0.3 }
              }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <MessageCircle className="chat-icon" size={28} />
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Modal Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="chat-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={toggleModal}
          >
            <motion.div
              className="chat-modal"
              initial={{ scale: 0.8, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside modal
            >
              <div className="chat-modal-content">
                <div className="chat-header">
                  <h3 className="chat-title">Let's Talk</h3>
                  <button className="chat-close-btn" onClick={toggleModal}>
                    <X size={24} />
                  </button>
                </div>

                <form className="chat-form" onSubmit={(e) => e.preventDefault()}>
                  <input 
                    type="text" 
                    placeholder="Your Name" 
                    className="chat-input" 
                  />
                  <input 
                    type="email" 
                    placeholder="Your Email" 
                    className="chat-input" 
                  />
                  <textarea 
                    placeholder="How can I help you?" 
                    className="chat-input chat-textarea"
                  ></textarea>
                  
                  <button type="submit" className="chat-submit-btn">
                    <span>Send Message</span>
                    <Send size={18} />
                  </button>
                </form>

                <div className="quick-links">
                  <a href="#" className="quick-link-icon" title="Email">
                    <Mail size={20} />
                  </a>
                  <a href="#" className="quick-link-icon" title="LinkedIn">
                    <Linkedin size={20} />
                  </a>
                  <a href="#" className="quick-link-icon" title="GitHub">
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
