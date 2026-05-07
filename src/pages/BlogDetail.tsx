import { useParams, NavLink, Navigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, User, ArrowLeft, Share2, Bookmark, Clock, ChevronRight } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';

const blogPosts = [
  {
    id: 'sleek-ui-2026',
    title: 'Why Futuristic UI is Essential for Businesses in 2026',
    excerpt: 'Modern consumers expect cinematic experiences. How futuristic design increases retention and brand trust.',
    content: `
      <p>In the rapidly evolving digital landscape of 2026, a website is no longer just a digital brochure. It’s an interactive experience that defines your brand integrity. At Aning Technology, we've seen a massive shift in how users perceive "trust" online. It's no longer just about content; it's about the fluidity of the interface.</p>
      
      <h3>The Psychology of Motion</h3>
      <p>Futuristic UI isn't just about glowing colors and dark backgrounds. It's about 'Micro-interactions'. When a button responds with a subtle glow or a container shifts slightly on hover, it gives the user a sense of "living" technology. This psychological feedback reduces bounce rates by up to 40%.</p>

      <h3>Cinematic Branding</h3>
      <p>We use tools like React Three Fiber and Framer Motion to create depth. By adding 3D elements that respond to mouse movement, we create a 'Parallax of Trust'. If a business invests in high-end design, the customer subconsciously assumes they invest equally in high-end service.</p>

      <blockquote>"Design is not just what it looks like and feels like. Design is how it works in the hands of the user."</blockquote>

      <h3>Key Trends for 2026</h3>
      <ul>
        <li>Glassmorphism 2.0: Deeper blurs and dynamic lighting.</li>
        <li>Bento Grid Layouts: Organized, tile-based information architecture.</li>
        <li>Generative UI: Interfaces that adapt to the user's focus.</li>
      </ul>
    `,
    category: 'Design Trends',
    date: 'May 5, 2026',
    author: 'Admin',
    readTime: '6 min read',
    img: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=1200'
  }
  // ... other posts would follow same structure
];

export default function BlogDetail() {
  const { blogId } = useParams();
  const post = blogPosts.find(p => p.id === blogId) || blogPosts[0]; // Default to first for demo

  return (
    <div className="pt-32 pb-20 px-6 bg-bg-dark">
      <div className="max-w-4xl mx-auto">
        <NavLink to="/blog" className="inline-flex items-center gap-2 text-slate-500 hover:text-white transition-colors mb-12 group">
          <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
          Back to Insights
        </NavLink>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
        >
          <div className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-widest">
            <span className="bg-orange-600 text-white px-3 py-1 rounded-full">{post.category}</span>
            <span className="text-slate-500 flex items-center gap-1"><Clock size={12} /> {post.readTime}</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold font-display text-white leading-tight">
            {post.title}
          </h1>

          <div className="flex items-center gap-6 py-6 border-y border-white/5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-linear-to-tr from-orange-500 to-blue-500" />
              <div>
                <p className="text-white font-bold text-sm">{post.author}</p>
                <p className="text-[10px] text-slate-500 uppercase tracking-widest">Chief Strategy Officer</p>
              </div>
            </div>
            <div className="h-8 w-px bg-white/5" />
            <div className="text-xs text-slate-400 flex items-center gap-2">
              <Calendar size={14} className="text-orange-500" /> {post.date}
            </div>
          </div>

          <div className="aspect-video w-full rounded-[3rem] overflow-hidden glass border-white/10 my-12">
            <img src={post.img} alt={post.title} className="w-full h-full object-cover" />
          </div>

          <div 
            className="prose prose-invert prose-orange max-w-none 
            prose-headings:font-display prose-headings:text-white 
            prose-p:text-slate-400 prose-p:leading-relaxed prose-p:text-lg
            prose-strong:text-white prose-blockquote:border-orange-500
            prose-li:text-slate-400"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          <div className="pt-20 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-4">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Share this Insight:</span>
              <div className="flex gap-2">
                {[Share2, Bookmark].map((Icon, i) => (
                  <button key={i} className="w-10 h-10 glass rounded-full flex items-center justify-center text-slate-400 hover:text-orange-500 hover:border-orange-500 transition-all">
                    <Icon size={18} />
                  </button>
                ))}
              </div>
            </div>
            
            <a href="https://wa.me/916287168644" target="_blank" rel="noopener noreferrer" className="btn-primary">
              Discuss This Topic
            </a>
          </div>
        </motion.div>

        {/* Related Posts Simple */}
        <div className="mt-32">
          <h3 className="text-2xl font-bold font-display text-white mb-12">Continue Reading</h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="glass-card hover:bg-white/5 transition-colors cursor-pointer group">
               <p className="text-[10px] text-orange-500 font-bold uppercase tracking-widest mb-4">Up Next</p>
               <h4 className="text-xl font-bold text-white mb-4 group-hover:glow-text transition-all">Ranking on Google in 2026: AI Search</h4>
               <div className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase">
                  Read More <ChevronRight size={14} />
               </div>
            </div>
            <div className="glass-card hover:bg-white/5 transition-colors cursor-pointer group">
               <p className="text-[10px] text-orange-500 font-bold uppercase tracking-widest mb-4">Recommended</p>
               <h4 className="text-xl font-bold text-white mb-4 group-hover:glow-text transition-all">E-commerce Evolution: Custom Dashboards</h4>
               <div className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase">
                  Read More <ChevronRight size={14} />
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
