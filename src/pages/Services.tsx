import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Code, Search, Palette, Rocket, BarChart, Database, Terminal, Shield, Cpu, ArrowRight } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';
import FAQ from '../components/FAQ';

const serviceList = [
  {
    category: 'Development',
    items: [
      { id: 'web-development', name: 'Static Website', desc: 'Fast, secure, and visually stunning one-pagers or multi-page sites.', price: '₹8,999' },
      { id: 'web-development', name: 'Dynamic Website', desc: 'Content-driven powerhouses for businesses that evolve.', price: '₹12,999' },
      { id: 'web-development', name: 'Business Website', desc: 'Custom solutions for professional agencies and firms.', price: 'Custom' },
      { id: 'web-development', name: 'Booking Website', desc: 'Integrated appointment and reservation systems.', price: 'Exclusive' },
      { id: 'web-development', name: 'E-commerce', desc: 'Complete online stores with secure checkout and inventory.', price: 'Enterprise' },
      { id: 'web-development', name: 'Custom Admin Panels', desc: 'Internal tools tailored to your workflow.', price: 'Advanced' },
    ]
  },
  {
    category: 'SEO & Marketing',
    items: [
      { id: 'seo-services', name: 'Google Ranking', desc: 'Get your business to the first page of search results.', price: 'Monthly' },
      { id: 'seo-services', name: 'On-page SEO', desc: 'Optimizing your content and structure professionally.', price: 'Technical' },
      { id: 'seo-services', name: 'Google My Business', desc: 'Win the local map pack in your service area.', price: 'Local' },
      { id: 'digital-marketing', name: 'Paid Ads Management', desc: 'ROI-focused Google and Meta ad campaigns.', price: 'Performance' },
    ]
  },
  {
    category: 'Design & Data',
    items: [
      { id: 'graphic-design', name: 'Logo Branding', desc: 'Distinctive visual identity that tells your story.', price: 'Premium' },
      { id: 'data-management', name: 'Excel Automation', desc: 'Clean, process, and manage your data efficiently.', price: 'File Ops' },
      { id: 'graphic-design', name: 'Social Media Posters', desc: 'Eye-catching creatives for your platforms.', price: 'Creative' },
    ]
  }
];

export default function Services() {
  return (
    <div className="pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
          <h1 className="text-5xl md:text-7xl font-bold font-display mb-6">Our <span className="glow-text">Services</span></h1>
          <p className="text-xl text-slate-400 max-w-3xl leading-relaxed">
            We provide a comprehensive suite of digital solutions designed to help businesses across India scale with futuristic technology and premium branding.
          </p>
        </div>

        {serviceList.map((section, sidx) => (
          <div key={section.category} className="mb-24">
            <h2 className="text-2xl font-bold text-primary uppercase tracking-widest mb-12 flex items-center gap-4">
              <span className="h-px w-12 bg-primary/30" />
              {section.category}
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {section.items.map((item, idx) => (
                <NavLink
                  to={`/services/${item.id}`}
                  key={idx}
                  className="block"
                >
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="glass-card group h-full flex flex-col"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-xl font-bold group-hover:text-primary transition-colors">{item.name}</h3>
                      <span className="text-[10px] font-bold text-primary border border-primary/30 px-2 py-0.5 rounded tracking-widest">{item.price}</span>
                    </div>
                    <p className="text-slate-400 text-sm leading-relaxed mb-6 flex-grow">
                      {item.desc}
                    </p>
                    <div className="flex items-center gap-2 text-xs font-bold text-white uppercase tracking-widest group-hover:translate-x-2 transition-transform">
                      Learn More <ArrowRight size={14} className="text-primary" />
                    </div>
                  </motion.div>
                </NavLink>
              ))}
            </div>
          </div>
        ))}
        
        {/* Special SEO Section */}
        <AnimatedSection className="glass p-12 rounded-[3rem] border-primary/20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[80px]" />
          <div className="lg:flex items-center justify-between gap-12 relative z-10">
            <div className="mb-8 lg:mb-0">
               <h3 className="text-3xl font-bold mb-4">SEO Monthly Success Plan</h3>
               <p className="text-slate-400 max-w-xl">
                 Dominate your niche with our signature monthly plan. Includes 3 selected keywords, full technical audit, and backlink strategy.
               </p>
            </div>
            <div className="flex items-center gap-8">
              <div className="text-center">
                <p className="text-5xl font-bold font-display text-white mb-2">₹2,500</p>
                <p className="text-xs text-primary font-bold uppercase tracking-widest">Per Month</p>
              </div>
              <NavLink to="/services/seo-services" className="btn-primary">
                Get Rank Now
              </NavLink>
            </div>
          </div>
        </AnimatedSection>
      </div>

      <FAQ />
    </div>
  );
}
