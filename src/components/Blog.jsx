import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import ParallaxSection from './ui/ParallaxSection';

const MotionArticle = motion.article;
const MotionButton = motion.button;
const MotionH2 = motion.h2;
const MotionSpan = motion.span;

const BlogCard = ({ date, title, excerpt, image, category, readTime, index, onDiscuss }) => (
  <MotionArticle 
    className="bg-white/2 border border-white/5 rounded-2xl overflow-hidden transition-all duration-400 flex flex-col h-full group hover:-translate-y-2 hover:bg-white/5 hover:border-primary/30 hover:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.5)] max-lg:flex-none max-lg:w-[45vw] max-lg:snap-center max-lg:h-auto max-lg:min-h-full max-md:w-[85vw]"
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay: index * 0.1, duration: 0.5 }}
    viewport={{ once: true }}
  >
    <div className="relative w-full aspect-video overflow-hidden">
      <img
        src={image}
        alt={title}
        loading="lazy"
        decoding="async"
        className="w-full h-full object-cover transition-transform duration-600 ease-[cubic-bezier(0.33,1,0.68,1)] group-hover:scale-105"
      />
      <span className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full font-sans text-xs text-white uppercase tracking-wider border border-white/10">{category}</span>
    </div>
    
    <div className="p-8 flex-1 flex flex-col max-lg:p-6">
      <div className="flex items-center gap-4 mb-4 font-sans text-sm text-gray-500">
        <span className="text-primary font-medium">{date}</span>
        <span className="relative pl-4 before:content-['•'] before:absolute before:left-0 before:text-gray-600">{readTime}</span>
      </div>
      
      <h3 className="font-mono text-2xl leading-tight text-white mb-4 transition-colors duration-300 group-hover:text-primary max-lg:text-[1.35rem] max-sm:text-[1.25rem]">{title}</h3>
      <p className="font-sans text-base leading-relaxed text-gray-400 mb-8 flex-1 max-sm:text-[0.9rem] max-sm:line-clamp-3 max-sm:mb-6">{excerpt}</p>
      
      <MotionButton
        type="button"
        onClick={onDiscuss}
        className="inline-flex items-center gap-2 border-none bg-transparent p-0 text-left font-sans text-sm font-semibold text-white transition-all duration-300 group-hover:gap-3 group-hover:text-primary"
      >
        Discuss This Idea <ArrowRight size={16} />
      </MotionButton>
    </div>
  </MotionArticle>
);

const Blog = ({ scrollToSection }) => {
  const posts = [
    {
      date: "Nov 28, 2024",
      title: "The Future of Micro-Interactions",
      excerpt: "How subtle animations are reshaping user expectations and experience design in modern interfaces.",
      image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop",
      category: "UX Design",
      readTime: "5 min read"
    },
    {
      date: "Nov 15, 2024",
      title: "Mastering Dark Mode Design",
      excerpt: "Best practices for creating comfortable, accessible, and aesthetically pleasing dark themes.",
      image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2670&auto=format&fit=crop",
      category: "UI Trends",
      readTime: "4 min read"
    },
    {
      date: "Oct 30, 2024",
      title: "React 19: What to Expect",
      excerpt: "A deep dive into the upcoming features, server components, and how they will change our workflow.",
      image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=2670&auto=format&fit=crop",
      category: "Development",
      readTime: "7 min read"
    }
  ];

  return (
    <ParallaxSection id="blog" className="relative py-20 px-8 min-h-screen flex flex-col justify-center max-lg:py-16 max-lg:px-0 max-lg:overflow-hidden max-md:py-16 max-md:min-h-0">
      <div className="text-center mb-16 max-lg:px-8 max-lg:mb-12 max-md:px-6 max-md:text-center">
        <MotionSpan 
          className="font-syne font-bold uppercase tracking-widest text-primary text-sm mb-4 inline-block"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          Thoughts & Ideas
        </MotionSpan>
        <MotionH2 
          className="font-serif text-[3.5rem] font-bold text-white leading-[1.1] mb-2 max-md:text-[2.25rem] max-sm:text-[2rem]"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          Latest <span className="bg-gradient-to-br from-primary to-secondary bg-clip-text text-transparent">Insights</span>
        </MotionH2>
      </div>

      <div className="grid grid-cols-1 gap-10 max-w-[1200px] mx-auto md:grid-cols-2 xl:grid-cols-3 max-lg:flex max-lg:overflow-x-auto max-lg:gap-6 max-lg:px-8 max-lg:pb-8 max-lg:snap-x max-lg:snap-mandatory max-lg:scrollbar-hide max-md:px-6 max-md:gap-4">
        {posts.map((post, index) => (
          <BlogCard 
            key={post.title}
            index={index}
            onDiscuss={() => scrollToSection('contact')}
            {...post}
          />
        ))}
      </div>
    </ParallaxSection>
  );
};

export default Blog;
