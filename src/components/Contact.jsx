import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, Twitter, Send, MapPin, Phone } from 'lucide-react';
import ParallaxSection from './ui/ParallaxSection';

const ContactItem = ({ icon: Icon, text, href, delay }) => (
  <motion.a 
    href={href} 
    className="flex items-center gap-4 text-white no-underline font-sans transition-transform duration-300 group hover:translate-x-2.5 max-md:flex-1 max-md:w-auto max-md:h-auto max-md:min-h-[90px] max-md:flex-col max-md:justify-center max-md:bg-white/5 max-md:p-3 max-md:rounded-[14px] max-md:border max-md:border-white/10 max-md:hover:-translate-y-1 max-md:hover:translate-x-0 max-md:hover:bg-white/10 max-md:hover:border-primary/30 max-[380px]:flex-row max-[380px]:justify-start max-[380px]:p-3 max-[380px]:text-left"
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    transition={{ delay, duration: 0.5 }}
    viewport={{ once: true }}
  >
    <div className="w-[50px] h-[50px] rounded-xl bg-white/5 flex items-center justify-center text-primary border border-white/10 transition-all duration-300 group-hover:bg-primary group-hover:text-white group-hover:border-primary max-md:w-7 max-md:h-7 max-md:mb-1.5 max-md:rounded-lg max-[380px]:mb-0 max-[380px]:mr-3">
      <Icon size={20} />
    </div>
    <span className="max-md:text-[0.65rem] max-md:leading-[1.2] max-md:text-gray-400 max-md:text-center max-md:break-words max-md:max-w-full max-md:px-0.5">{text}</span>
  </motion.a>
);

const SocialLink = ({ icon: Icon, href, delay }) => (
  <motion.a 
    href={href} 
    className="w-11 h-11 rounded-full bg-white/5 flex items-center justify-center text-gray-400 transition-all duration-300 border border-white/10 hover:bg-white hover:text-black hover:-translate-y-1 max-md:w-9 max-md:h-9"
    initial={{ opacity: 0, scale: 0 }}
    whileInView={{ opacity: 1, scale: 1 }}
    transition={{ delay, type: "spring", stiffness: 200 }}
    viewport={{ once: true }}
  >
    <Icon size={20} />
  </motion.a>
);

const Contact = () => {
  return (
    <ParallaxSection id="contact" className="relative py-32 px-8 min-h-screen flex flex-col justify-center overflow-hidden max-lg:py-24 max-md:py-16 max-md:px-4 max-md:min-h-0">
      <div className="grid grid-cols-1 gap-16 max-w-[1200px] mx-auto lg:grid-cols-[1fr_1.2fr] lg:items-center max-lg:gap-12 max-md:gap-8">
        {/* Left Side: Info */}
        <div className="flex flex-col gap-8 max-md:text-center max-md:items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="font-syne font-bold uppercase tracking-widest text-primary text-sm mb-4 inline-block">Get in Touch</span>
            <h2 className="font-serif text-[3.5rem] font-bold text-white leading-[1.1] mb-2 max-md:text-[2rem] max-md:mb-1">Let's <span className="bg-gradient-to-br from-primary to-secondary bg-clip-text text-transparent">Talk</span></h2>
          </motion.div>
          
          <motion.p 
            className="font-sans text-[1.125rem] leading-[1.7] text-gray-400 max-w-[500px] max-md:text-[0.9rem] max-md:mb-5 max-md:px-2"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            viewport={{ once: true }}
          >
            Have a project in mind? Looking for a partner who cares about the details? 
            Let's create something extraordinary together.
          </motion.p>

          <div className="flex flex-col gap-6 mt-4 max-md:flex-row max-md:justify-between max-md:gap-2 max-md:w-full max-md:mt-0 max-md:overflow-visible max-[380px]:grid max-[380px]:grid-cols-1">
            <ContactItem icon={Mail} text="arjunsathia@gmail.com" href="mailto:arjunsathia123@gmail.com" delay={0.2} />
            <ContactItem icon={Phone} text="+1 (555) 123-4567" href="tel:+15551234567" delay={0.3} />
            <ContactItem icon={MapPin} text="San Francisco, CA" href="#" delay={0.4} />
          </div>

          <div className="flex gap-4 mt-8 max-md:justify-center max-md:mt-6 max-md:gap-3">
            <SocialLink icon={Github} href="#" delay={0.5} />
            <SocialLink icon={Linkedin} href="#" delay={0.6} />
            <SocialLink icon={Twitter} href="#" delay={0.7} />
          </div>
        </div>

        {/* Right Side: Form */}
        <motion.form 
          className="bg-white/5 border border-white/5 p-12 rounded-3xl backdrop-blur-md max-md:p-5 max-md:rounded-2xl" 
          onSubmit={(e) => e.preventDefault()}
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <div className="mb-6 max-md:mb-3">
            <label className="block font-sans text-sm text-gray-400 mb-2 max-md:text-[0.8rem] max-md:mb-1">Your Name</label>
            <input type="text" placeholder="John Doe" className="w-full bg-black/30 border border-white/10 rounded-xl px-5 py-4 font-sans text-white text-base transition-all duration-300 focus:outline-none focus:border-primary focus:bg-black/50 focus:shadow-[0_0_0_4px_rgba(224,74,74,0.1)] max-md:px-3.5 max-md:py-2.5 max-md:text-base max-md:rounded-lg" />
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
            className="relative w-full px-10 py-5 text-base font-bold rounded-none cursor-pointer transition-all duration-300 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] font-sans tracking-widest inline-flex items-center justify-center gap-3 uppercase -skew-x-[15deg] bg-white text-black border-none hover:-skew-x-[15deg] hover:-translate-y-1.5 hover:-translate-x-0.5 hover:shadow-[8px_8px_0px_#8B0000] hover:bg-white hover:text-black group mt-4 max-md:skew-x-0 max-md:rounded-xl max-md:hover:translate-y-[-4px] max-md:hover:shadow-lg"
          >
            <span className="skew-x-[15deg] flex items-center gap-2 max-md:skew-x-0">
              Send Message <Send size={18} className="transition-transform duration-300 ease-out group-hover:skew-x-[15deg] group-hover:translate-x-1" />
            </span>
          </button>
        </motion.form>
      </div>
    </ParallaxSection>
  );
};

export default Contact;
