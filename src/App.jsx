
import { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Work from './components/Work';
import Blog from './components/Blog';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ChatWidget from './components/ChatWidget';

const sections = [
  { id: 'hero', label: 'Start' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Journey' },
  { id: 'work', label: 'Work' },
  { id: 'blog', label: 'Insights' },
  { id: 'contact', label: 'Connect' },
];

function App() {
  const [activeSection, setActiveSection] = useState('hero');

  // Scroll Spy with IntersectionObserver
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -60% 0px', // Trigger when section is in the top part of viewport
      threshold: 0
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sections.forEach((section) => {
      const element = document.getElementById(section.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-premium-gradient text-white overflow-x-hidden" style={{ backgroundSize: '15px 15px, 15px 15px, 100% 100%', backgroundAttachment: 'fixed, fixed, scroll' }}>
      <ChatWidget />
      <Navigation 
        sections={sections} 
        activeSection={activeSection} 
        scrollToSection={scrollToSection} 
      />

      <Hero scrollToSection={scrollToSection} />
      <About />
      <Services />
      <Skills />
      <Experience />
      <Work />
      <Blog />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
