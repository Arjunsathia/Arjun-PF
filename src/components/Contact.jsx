import { createElement } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Phone, Send } from 'lucide-react';
import { FaXTwitter } from 'react-icons/fa6';
import ParallaxSection from './ui/ParallaxSection';

const MotionA = motion.a;
const MotionDiv = motion.div;
const MotionForm = motion.form;
const MotionP = motion.p;

const iconLinks = [
  {
    icon: Mail,
    href: 'mailto:arjunsathia123@gmail.com',
    label: 'Email',
  },
  {
    icon: Phone,
    href: 'tel:+15551234567',
    label: 'Phone',
  },
  {
    icon: Github,
    href: 'https://github.com/Arjunsathia',
    label: 'GitHub',
    external: true,
  },
  {
    icon: Linkedin,
    href: 'https://www.linkedin.com/in/arjunsathia/',
    label: 'LinkedIn',
    external: true,
  },
  {
    icon: FaXTwitter,
    href: 'https://x.com/Arjunsathia',
    label: 'X',
    external: true,
  },
];

const ContactIconLink = ({ icon: IconComponent, href, delay, label, external = false }) => (
  <MotionA
    href={href}
    target={external ? '_blank' : undefined}
    rel={external ? 'noreferrer' : undefined}
    aria-label={label}
    title={label}
    className="flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-white/5 text-primary no-underline transition-all duration-300 group hover:-translate-y-1 hover:border-primary hover:bg-primary hover:text-white hover:shadow-[0_16px_30px_rgba(224,74,74,0.22)] max-md:h-12 max-md:w-12"
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    transition={{ delay, duration: 0.5 }}
    viewport={{ once: true }}
  >
    {createElement(IconComponent, { size: 20 })}
  </MotionA>
);

const Contact = () => {
  return (
    <ParallaxSection id="contact" className="relative py-32 px-8 min-h-screen flex flex-col justify-center overflow-hidden max-lg:py-24 max-md:py-16 max-md:px-4 max-md:min-h-0">
      <div className="grid grid-cols-1 gap-16 max-w-[1200px] mx-auto lg:grid-cols-[1fr_1.2fr] lg:items-center max-lg:gap-12 max-md:gap-8">
        <div className="flex flex-col gap-8 max-md:text-center max-md:items-center">
          <MotionDiv
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="font-syne font-bold uppercase tracking-widest text-primary text-sm mb-4 inline-block">Get in Touch</span>
            <h2 className="font-serif text-[3.5rem] font-bold text-white leading-[1.1] mb-2 max-md:text-[2rem] max-md:mb-1">Let's <span className="bg-gradient-to-br from-primary to-secondary bg-clip-text text-transparent">Talk</span></h2>
          </MotionDiv>

          <MotionP
            className="font-sans text-[1.125rem] leading-[1.7] text-gray-400 max-w-[500px] max-md:text-[0.9rem] max-md:mb-5 max-md:px-2"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            viewport={{ once: true }}
          >
            Have a project in mind? Looking for a partner who cares about the details?
            Let's create something extraordinary together.
          </MotionP>

          <div className="mt-4 flex flex-wrap gap-4 max-md:mt-0 max-md:justify-center max-md:gap-3">
            {iconLinks.map((link, index) => (
              <ContactIconLink
                key={link.label}
                delay={0.2 + index * 0.1}
                {...link}
              />
            ))}
          </div>
        </div>

        <MotionForm
          className="bg-white/5 border border-white/5 p-12 rounded-3xl backdrop-blur-md max-md:p-5 max-md:rounded-2xl"
          onSubmit={(event) => event.preventDefault()}
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <div className="mb-6 max-md:mb-3">
            <label className="block font-sans text-sm text-gray-400 mb-2 max-md:text-[0.8rem] max-md:mb-1">Your Name</label>
            <input type="text" placeholder="John" className="w-full bg-black/30 border border-white/10 rounded-xl px-5 py-4 font-sans text-white text-base transition-all duration-300 focus:outline-none focus:border-primary focus:bg-black/50 focus:shadow-[0_0_0_4px_rgba(224,74,74,0.1)] max-md:px-3.5 max-md:py-2.5 max-md:text-base max-md:rounded-lg" />
          </div>

          <div className="mb-6 max-md:mb-3">
            <label className="block font-sans text-sm text-gray-400 mb-2 max-md:text-[0.8rem] max-md:mb-1">Your Email</label>
            <input type="email" placeholder="john@example.com" className="w-full bg-black/30 border border-white/10 rounded-xl px-5 py-4 font-sans text-white text-base transition-all duration-300 focus:outline-none focus:border-primary focus:bg-black/50 focus:shadow-[0_0_0_4px_rgba(224,74,74,0.1)] max-md:px-3.5 max-md:py-2.5 max-md:text-base max-md:rounded-lg" />
          </div>

          <div className="mb-6 max-md:mb-3">
            <label className="block font-sans text-sm text-gray-400 mb-2 max-md:text-[0.8rem] max-md:mb-1">Message</label>
            <textarea placeholder="Tell me about your project..." className="w-full bg-black/30 border border-white/10 rounded-xl px-5 py-4 font-sans text-white text-base transition-all duration-300 focus:outline-none focus:border-primary focus:bg-black/50 focus:shadow-[0_0_0_4px_rgba(224,74,74,0.1)] max-md:px-3.5 max-md:py-2.5 max-md:text-base max-md:rounded-lg"></textarea>
          </div>

          <button
            type="submit"
            className="group relative mt-4 inline-flex w-full min-h-[50px] min-w-0 cursor-pointer items-center justify-center gap-3 border-none bg-white px-3 py-3 text-[0.66rem] font-bold uppercase tracking-[0.08em] text-black transition-all duration-300 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] -skew-x-[15deg] rounded-none sm:min-h-[54px] sm:px-4 sm:text-[0.72rem] sm:tracking-[0.12em] md:px-10 md:py-4 md:text-base md:tracking-widest hover:-translate-x-0.5 hover:-translate-y-1.5 hover:bg-white hover:text-black hover:shadow-[8px_8px_0px_#8B0000]"
          >
            <span className="flex skew-x-[15deg] items-center justify-center gap-2 text-center">
              Send Message <Send className="h-4 w-4 shrink-0 transition-transform duration-300 ease-out group-hover:translate-x-1 md:h-[18px] md:w-[18px]" />
            </span>
          </button>
        </MotionForm>
      </div>
    </ParallaxSection>
  );
};

export default Contact;
