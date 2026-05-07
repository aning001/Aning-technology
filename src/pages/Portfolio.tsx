import { motion } from 'framer-motion';
import { ExternalLink, Search, Layout, ShoppingCart, Smartphone, Globe } from 'lucide-react';
import { useState } from 'react';

const projects = [
  { 
    name: 'OK India', 
    category: 'News / Media', 
    img: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&q=80&w=800',
    tags: ['Next.js', 'SEO', 'CMS']
  },
  { 
    name: 'Krishna Car Rental', 
    category: 'Rental Service', 
    img: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800',
    tags: ['Booking Engine', 'React', 'GMB']
  },
  { 
    name: 'Goa Prime Wheels', 
    category: 'Automotive', 
    img: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&q=80&w=800',
    tags: ['Luxury UI', 'Motion', 'Pan India']
  },
  { 
    name: 'Go Goa Car Booking', 
    category: 'Travel & Tours', 
    img: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80&w=800',
    tags: ['Mobile First', 'Payments', 'E-commerce']
  },
  { 
    name: 'Prime Wheels Agency', 
    category: 'Logistics', 
    img: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800',
    tags: ['Admin Panel', 'Real-time', 'Enterprise']
  },
  { 
    name: 'Aning Fashion Hub', 
    category: 'E-commerce', 
    img: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=800',
    tags: ['Shopify', 'Analytics', 'Conversion']
  }
];

export default function Portfolio() {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'News / Media', 'Rental Service', 'Automotive', 'Travel & Tours', 'E-commerce'];

  const filteredProjects = filter === 'All' ? projects : projects.filter(p => p.category === filter);

  return (
    <div className="pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
          <h1 className="text-5xl md:text-7xl font-bold font-display mb-6 text-center">Our <span className="glow-text">Portfolio</span></h1>
          <p className="text-xl text-slate-400 mx-auto max-w-2xl text-center">
            Explore 8+ high-end projects that demonstrate our commitment to quality, performance, and futuristic design.
          </p>
        </div>

        {/* Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                filter === cat ? 'bg-primary text-bg-dark font-bold' : 'glass text-slate-400 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, idx) => (
            <motion.div
              layout
              key={project.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card p-0 group overflow-hidden"
            >
              <div className="h-64 overflow-hidden relative">
                <img src={project.img} alt={project.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-bg-dark/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                  <button className="w-12 h-12 bg-primary text-bg-dark rounded-full flex items-center justify-center transition-transform hover:scale-110">
                    <ExternalLink size={20} />
                  </button>
                </div>
              </div>
              <div className="p-8">
                <p className="text-xs text-primary font-bold uppercase tracking-widest mb-2">{project.category}</p>
                <h3 className="text-2xl font-bold text-white mb-4">{project.name}</h3>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-[10px] bg-white/5 border border-white/10 px-2 py-0.5 rounded text-slate-400">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        {/* Growth Proof Section */}
        <div className="mt-32 glass rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden">
           <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-primary/50 to-transparent" />
           <div className="max-w-3xl mx-auto">
             <Globe className="text-primary w-16 h-16 mx-auto mb-8 animate-pulse" />
             <h2 className="text-4xl font-bold font-display mb-6">Built for Success Across India</h2>
             <p className="text-slate-400 text-lg leading-relaxed mb-10">
               Every project in our portfolio isn't just about looks. We focus on conversion, speed, and real-world business impact. Our clients have seen up to 200% growth in online inquiries after launching with us.
             </p>
             <a href="https://wa.me/916287168644" target="_blank" rel="noopener noreferrer" className="btn-primary">
               Contact Us for Your Project
             </a>
           </div>
        </div>
      </div>
    </div>
  );
}
