import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, User, ArrowRight, Share2, Bookmark } from 'lucide-react';

const posts = [
  {
    id: 'sleek-ui-2026',
    title: 'Why Futuristic UI is Essential for Businesses in 2026',
    excerpt: 'Modern consumers expect cinematic experiences. How futuristic design increases retention and brand trust.',
    category: 'Design Trends',
    date: 'May 5, 2026',
    img: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'seo-ai-revolution',
    title: 'Ranking on Google in 2026: The AI Search Revolution',
    excerpt: 'SEO is changing rapidly with AI. Learn our unique strategies for high keyword ranking in the Indian market.',
    category: 'SEO News',
    date: 'April 28, 2026',
    img: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'ecommerce-evolution',
    title: 'How E-commerce is Evolving with Custom Admin Tooling',
    excerpt: 'Managing an online store doesn’t have to be complex. A look into Aning Technology’s custom CRM solutions.',
    category: 'Tech Stack',
    date: 'April 20, 2026',
    img: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'branding-india-startup',
    title: 'Branding for the New Generation of Indian Entrepreneurs',
    excerpt: 'Establishing a visual identity that resonates across a Pan India audience.',
    category: 'Marketing',
    date: 'March 15, 2026',
    img: 'https://images.unsplash.com/photo-1542744094-24638eff58bb?auto=format&fit=crop&q=80&w=800'
  }
];

export default function Blog() {
  return (
    <div className="pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
          <h1 className="text-5xl md:text-7xl font-bold font-display mb-6 text-white">Expert <span className="glow-text">Insights</span></h1>
          <p className="text-xl text-slate-400 max-w-2xl leading-relaxed text-slate-400">
            Stay ahead of the digital curve with our latest articles on design, SEO, and futuristic tech solutions.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-12 mb-24">
          {posts.slice(0, 2).map((post, idx) => (
            <NavLink
              to={`/blog/${post.id}`}
              key={post.id}
              className="block"
            >
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="group relative h-[500px] rounded-[3rem] overflow-hidden glass border-white/10"
              >
                <img src={post.img} alt={post.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-linear-to-t from-bg-dark via-bg-dark/40 to-transparent" />
                <div className="absolute inset-0 p-12 flex flex-col justify-end">
                  <span className="bg-orange-600 text-white text-[10px] font-bold uppercase tracking-widest py-1 px-3 rounded-full w-fit mb-6 animate-pulse">Featured Article</span>
                  <h2 className="text-4xl font-bold text-white mb-6 group-hover:text-orange-500 transition-colors leading-tight">{post.title}</h2>
                  <div className="flex items-center gap-6 text-slate-400 text-xs font-bold uppercase tracking-[0.2em]">
                     <span className="flex items-center gap-2"><Calendar size={14} /> {post.date}</span>
                     <span className="flex items-center gap-2"><User size={14} /> Admin</span>
                  </div>
                </div>
              </motion.div>
            </NavLink>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
           {posts.slice(2).map((post, idx) => (
             <NavLink
               to={`/blog/${post.id}`}
               key={post.id}
               className="block"
             >
               <motion.div
                 initial={{ opacity: 0, y: 20 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 className="glass-card flex flex-col items-start group h-full"
               >
                  <div className="h-48 w-full rounded-2xl overflow-hidden mb-6">
                    <img src={post.img} alt={post.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  </div>
                  <span className="text-[10px] text-orange-500 font-bold uppercase tracking-widest mb-4">{post.category}</span>
                  <h3 className="text-xl font-bold text-white mb-4 group-hover:text-orange-500 transition-colors">{post.title}</h3>
                  <p className="text-slate-400 text-sm mb-6 flex-grow leading-relaxed">{post.excerpt}</p>
                  <div className="w-full pt-6 border-t border-white/5 flex justify-between items-center">
                     <div className="text-xs font-bold text-white uppercase tracking-widest flex items-center gap-2 group-hover:text-orange-500 transition-colors">
                       Read Post <ArrowRight size={14} />
                     </div>
                     <div className="flex gap-3 text-slate-500">
                       <Share2 size={16} className="hover:text-white transition-colors cursor-pointer" />
                       <Bookmark size={16} className="hover:text-white transition-colors cursor-pointer" />
                     </div>
                  </div>
               </motion.div>
             </NavLink>
           ))}
        </div>
        
        {/* Newsletter Section */}
        <div className="mt-32 glass p-16 rounded-[4rem] border-primary/20 bg-linear-to-br from-primary/5 to-transparent relative overflow-hidden">
           <div className="absolute top-0 right-0 w-80 h-80 bg-primary/10 blur-[100px]" />
           <div className="max-w-xl relative z-10">
             <h2 className="text-4xl font-bold font-display mb-6 tracking-tighter">Stay Digitally <span className="glow-text">Advanced</span></h2>
             <p className="text-slate-400 mb-10 leading-relaxed uppercase text-xs tracking-widest font-bold">Join 500+ Indian leaders receiving our weekly tech briefings.</p>
             <form className="flex flex-col sm:flex-row gap-4" onSubmit={(e) => { e.preventDefault(); alert("Subscribed to Aning Tech Insights!"); }}>
               <input type="email" placeholder="Your Digital Email" className="bg-white/5 border border-glass-border rounded-2xl px-6 py-4 flex-grow focus:outline-hidden focus:border-primary transition-all text-white" />
               <button className="btn-primary py-4 px-10">Join Insights</button>
             </form>
           </div>
        </div>
      </div>
    </div>
  );
}
