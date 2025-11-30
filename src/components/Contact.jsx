import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, Twitter, Send, MapPin, Phone } from 'lucide-react';
import ParallaxSection from './ui/ParallaxSection';

const ContactItem = ({ icon: Icon, text, href, delay }) => (
  <motion.a 
    href={href} 
    className="contact-detail-item"
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    transition={{ delay, duration: 0.5 }}
    viewport={{ once: true }}
  >
    <div className="contact-icon-box">
      <Icon size={20} />
    </div>
    <span>{text}</span>
  </motion.a>
);

const SocialLink = ({ icon: Icon, href, delay }) => (
  <motion.a 
    href={href} 
    className="social-link-premium"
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
    <ParallaxSection id="contact" className="contact-section-premium">
      <div className="contact-grid-premium">
        {/* Left Side: Info */}
        <div className="contact-info-premium">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="premium-tag">Get in Touch</span>
            <h2 className="premium-heading">Let's <span className="text-gradient-red">Talk</span></h2>
          </motion.div>
          
          <motion.p 
            className="contact-desc-premium"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            viewport={{ once: true }}
          >
            Have a project in mind? Looking for a partner who cares about the details? 
            Let's create something extraordinary together.
          </motion.p>

          <div className="contact-details-list">
            <ContactItem icon={Mail} text="arjunsathia@gmail.com" href="mailto:arjunsathia123@gmail.com" delay={0.2} />
            <ContactItem icon={Phone} text="+1 (555) 123-4567" href="tel:+15551234567" delay={0.3} />
            <ContactItem icon={MapPin} text="San Francisco, CA" href="#" delay={0.4} />
          </div>

          <div className="social-links-premium">
            <SocialLink icon={Github} href="#" delay={0.5} />
            <SocialLink icon={Linkedin} href="#" delay={0.6} />
            <SocialLink icon={Twitter} href="#" delay={0.7} />
          </div>
        </div>

        {/* Right Side: Form */}
        <motion.form 
          className="contact-form-premium" 
          onSubmit={(e) => e.preventDefault()}
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <div className="form-group-premium">
            <label className="form-label-premium">Your Name</label>
            <input type="text" placeholder="John Doe" className="form-input-premium" />
          </div>
          
          <div className="form-group-premium">
            <label className="form-label-premium">Your Email</label>
            <input type="email" placeholder="john@example.com" className="form-input-premium" />
          </div>
          
          <div className="form-group-premium">
            <label className="form-label-premium">Message</label>
            <textarea placeholder="Tell me about your project..." className="form-input-premium"></textarea>
          </div>
          
          <button className="btn primary" style={{ width: '100%', marginTop: '1rem' }}>
            <span>Send Message</span> <Send size={18} />
          </button>
        </motion.form>
      </div>
    </ParallaxSection>
  );
};

export default Contact;
