import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import ParallaxSection from './ui/ParallaxSection';

const BlogCard = ({ date, title, excerpt, image, category, readTime, index }) => (
  <motion.article 
    className="blog-card-premium"
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay: index * 0.1, duration: 0.5 }}
    viewport={{ once: true }}
  >
    <div className="blog-image-wrapper">
      <img src={image} alt={title} className="blog-image-premium" />
      <span className="blog-category-tag">{category}</span>
    </div>
    
    <div className="blog-content-premium">
      <div className="blog-meta-row">
        <span className="blog-date-premium">{date}</span>
        <span className="blog-read-time">{readTime}</span>
      </div>
      
      <h3 className="blog-title-premium">{title}</h3>
      <p className="blog-excerpt-premium">{excerpt}</p>
      
      <a href="#" className="blog-link-premium">
        Read Article <ArrowRight size={16} />
      </a>
    </div>
  </motion.article>
);

const Blog = () => {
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
    <ParallaxSection id="blog" className="blog-section-premium">
      <div className="section-header-premium">
        <motion.span 
          className="premium-tag"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          Thoughts & Ideas
        </motion.span>
        <motion.h2 
          className="premium-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          Latest <span className="text-gradient-red">Insights</span>
        </motion.h2>
      </div>

      <div className="blog-grid-premium">
        {posts.map((post, index) => (
          <BlogCard 
            key={index}
            index={index}
            {...post}
          />
        ))}
      </div>
    </ParallaxSection>
  );
};

export default Blog;
