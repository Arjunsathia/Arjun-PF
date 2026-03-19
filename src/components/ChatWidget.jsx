import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { MessageCircle, X, Send } from 'lucide-react';
import { buildMailtoHref, socialLinks } from '../data/site';

const widgetFieldClass = "w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 font-sans text-sm text-white transition-all duration-300 focus:border-primary focus:bg-white/10 focus:outline-none";

const MotionA = motion.a;
const MotionButton = motion.button;
const MotionDiv = motion.div;

const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: '',
  });
  const shouldReduceMotion = useReducedMotion();

  const toggleModal = () => setIsOpen((currentValue) => !currentValue);

  const handleChange = ({ target: { name, value } }) => {
    setFormState((currentState) => ({
      ...currentState,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const subject = formState.name
      ? `Quick chat request from ${formState.name}`
      : 'Quick chat request';

    window.location.href = buildMailtoHref({
      subject,
      name: formState.name,
      email: formState.email,
      message: formState.message,
      contextLabel: 'Portfolio quick chat widget',
    });

    setIsOpen(false);
  };

  useEffect(() => {
    let frameId = null;

    const updateVisibility = () => {
      const contactSection = document.getElementById('contact');
      const footer = document.querySelector('.footer');
      const windowHeight = window.innerHeight;
      let shouldHide = false;

      if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 50) {
        shouldHide = true;
      }

      if (contactSection) {
        const contactRect = contactSection.getBoundingClientRect();
        if (contactRect.top <= windowHeight * 0.8) {
          shouldHide = true;
        }
      }

      if (footer) {
        const footerRect = footer.getBoundingClientRect();
        if (footerRect.top <= windowHeight) {
          shouldHide = true;
        }
      }

      setIsVisible(!shouldHide);
      frameId = null;
    };

    const requestVisibilityUpdate = () => {
      if (frameId !== null) return;
      frameId = window.requestAnimationFrame(updateVisibility);
    };

    requestVisibilityUpdate();
    window.addEventListener('scroll', requestVisibilityUpdate, { passive: true });
    window.addEventListener('resize', requestVisibilityUpdate);

    return () => {
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
      window.removeEventListener('scroll', requestVisibilityUpdate);
      window.removeEventListener('resize', requestVisibilityUpdate);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return undefined;

    const previousOverflow = document.body.style.overflow;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  return (
    <>
      <AnimatePresence>
        {isVisible && (
          <div className="fixed left-4 top-4 z-[1000] sm:left-8 sm:top-8">
            <MotionButton
              type="button"
              aria-label="Open quick contact panel"
              className="group relative flex h-[56px] w-[56px] items-center justify-center overflow-hidden rounded-full border border-white/10 bg-[#141414]/60 shadow-[0_10px_30px_rgba(0,0,0,0.3)] backdrop-blur-md transition-all duration-300 hover:scale-110 hover:border-primary hover:bg-primary/10 hover:shadow-[0_0_20px_rgba(224,74,74,0.4)] sm:h-[60px] sm:w-[60px]"
              onClick={toggleModal}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={shouldReduceMotion ? { opacity: 1, scale: 1 } : {
                opacity: 1,
                scale: [1, 1.05, 1],
                y: [0, -10, 0],
                rotate: [0, 4, -4, 0],
              }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={shouldReduceMotion ? { duration: 0.2 } : {
                y: {
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
                scale: {
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
                rotate: {
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
                opacity: { duration: 0.3 },
              }}
              whileHover={{ scale: 1.12, rotate: 0 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="absolute -inset-0.5 rounded-full border-2 border-primary opacity-0 animate-[pulse-ring_2s_infinite]"></div>
              <MessageCircle className="text-white transition-all duration-300 group-hover:text-primary" size={26} />
            </MotionButton>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <MotionDiv
            className="fixed inset-0 z-[1001] flex items-center justify-center bg-black/60 backdrop-blur-[4px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={toggleModal}
          >
            <MotionDiv
              role="dialog"
              aria-modal="true"
              aria-labelledby="chat-widget-title"
              className="relative w-[90%] max-w-[400px] overflow-hidden rounded-3xl border border-white/10 bg-dark p-8 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)]"
              initial={shouldReduceMotion ? { opacity: 1, scale: 1 } : { scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="relative z-10">
                <div className="mb-6 flex items-center justify-between">
                  <h3 id="chat-widget-title" className="m-0 font-mono text-2xl text-white">Let's Talk</h3>
                  <button
                    type="button"
                    aria-label="Close quick contact panel"
                    className="flex items-center justify-center border-none bg-transparent p-2 text-gray-400 transition-colors duration-300 hover:text-primary"
                    onClick={toggleModal}
                  >
                    <X size={24} />
                  </button>
                </div>

                <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
                  <input
                    name="name"
                    type="text"
                    placeholder="Your Name"
                    value={formState.name}
                    onChange={handleChange}
                    required
                    className={widgetFieldClass}
                  />
                  <input
                    name="email"
                    type="email"
                    placeholder="Your Email"
                    value={formState.email}
                    onChange={handleChange}
                    required
                    className={widgetFieldClass}
                  />
                  <textarea
                    name="message"
                    placeholder="How can I help you?"
                    value={formState.message}
                    onChange={handleChange}
                    required
                    className={`${widgetFieldClass} min-h-[100px] resize-y`}
                  ></textarea>

                  <button
                    type="submit"
                    className="group mt-2 inline-flex w-full items-center justify-center gap-3 border-none bg-white px-10 py-4 font-sans text-base font-bold uppercase tracking-widest text-black transition-all duration-300 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] -skew-x-[15deg] hover:-translate-x-0.5 hover:-translate-y-1.5 hover:bg-white hover:text-black hover:shadow-[8px_8px_0px_#8B0000]"
                  >
                    <span className="flex skew-x-[15deg] items-center gap-2">
                      Send Message <Send size={18} className="transition-transform duration-300 ease-out group-hover:translate-x-1" />
                    </span>
                  </button>
                </form>

                <div className="mt-6 flex justify-center gap-4 border-t border-white/10 pt-6">
                  {socialLinks.map((link) => (
                    <MotionA
                      key={link.label}
                      href={link.href}
                      target={link.external ? '_blank' : undefined}
                      rel={link.external ? 'noreferrer' : undefined}
                      aria-label={link.label}
                      title={link.label}
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-gray-400 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-black"
                      whileHover={{ y: -2 }}
                    >
                      <link.icon size={20} />
                    </MotionA>
                  ))}
                </div>
              </div>
            </MotionDiv>
          </MotionDiv>
        )}
      </AnimatePresence>
    </>
  );
};

export default ChatWidget;
