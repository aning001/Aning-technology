import { useParams, NavLink, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight, Rocket, Shield, Zap, Globe, BarChart, Palette, Database, Code } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';

const serviceDetails = {
  'web-development': {
    title: 'High-End Web Development',
    icon: Code,
    desc: 'We build cinematic, ultra-fast, and highly interactive websites that transform your business into a powerful digital brand.',
    longDesc: 'Our development process focuses on performance, scalability, and user experience. Whether you need a simple landing page or a complex e-commerce ecosystem, we use the latest tech stacks like React and Next.js to ensure your site is built for the future.',
    features: [
      'Static & Dynamic Architecture',
      'Advanced Framer Motion Animations',
      'Full Responsive Optimization',
      'SEO-Ready Code Structure',
      'Custom Admin Dashboards',
      'Secure Payment Integrations'
    ],
    caseStudy: {
      client: 'OK India',
      result: '400% increase in user session duration and 60% faster load times compared to their legacy portal.',
      img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200'
    },
    cta: 'Build My Website',
    whatsappMsg: "Hi Aning Tech, I'm interested in the Web Development solutions."
  },
  'seo-services': {
    title: 'Expert SEO Ranking',
    icon: BarChart,
    desc: 'Dominate the first page of Google with our data-driven SEO strategies tailored for the Indian market.',
    longDesc: 'SEO is not just about keywords; it is about authority and technical excellence. We perform deep technical audits, local map optimization, and high-quality backlink building to ensure your business stays at the top.',
    features: [
      'Local SEO (Google Map Pack)',
      'Technical SEO & Performance Audits',
      'Monthly Keyword Tracking',
      'Competitor Strategy Mapping',
      'Content Optimization',
      'High-Authority Link Building'
    ],
    caseStudy: {
      client: 'Krishna Car Rental',
      result: 'Ranked on #1 for 5 high-competition keywords within 3 months, leading to a 3x increase in direct inquiries.',
      img: 'https://images.unsplash.com/photo-1485182333460-bc3d2d001d35?auto=format&fit=crop&q=80&w=1200'
    },
    cta: 'Get Ranked Now',
    whatsappMsg: "Hi Aning Tech, I'm interested in the SEO Monthly Ranking plans."
  },
  'digital-marketing': {
    title: 'Strategic Digital Marketing',
    icon: Rocket,
    desc: 'ROI-focused campaigns designed to scale your business across Pan India and beyond.',
    longDesc: 'From Meta Ads to Google PPC, we manage your entire digital ad spend with a focus on conversion. We don\'t just look for clicks; we look for customers.',
    features: [
      'ROI-Focused Paid Ads',
      'Social Media Growth Strategy',
      'Conversion Rate Optimization',
      'Email Marketing Automation',
      'Brand Presence Scaling',
      'Performance Analytics'
    ],
    caseStudy: {
      client: 'Goa Prime Wheels',
      result: 'Achieved a 5:1 ROAS (Return on Ad Spend) through highly targeted social media campaigns.',
      img: 'https://images.unsplash.com/photo-1542744094-119325493019?auto=format&fit=crop&q=80&w=1200'
    },
    cta: 'Start Scaling',
    whatsappMsg: "Hi Aning Tech, I want to discuss Digital Marketing strategies for my business."
  },
  'graphic-design': {
    title: 'Premium Branding & Design',
    icon: Palette,
    desc: 'Visual identities that tell a story and leave a lasting impression on your target audience.',
    longDesc: 'Our design team creates unique branding assets, from logos to social media creatives, that align perfectly with your business goals and market positioning.',
    features: [
      'Logo & Brand Identity',
      'Social Media Creatives',
      'Advertisement Banners',
      'Professional Brochures',
      'UI/UX Prototyping',
      'Custom Illustrations'
    ],
    caseStudy: {
      client: 'Aning Technology Hub',
      result: 'Created a cohesive brand identity that resonated with a 70% growth in brand recognition.',
      img: 'https://images.unsplash.com/photo-1572044162444-ad60f128bde7?auto=format&fit=crop&q=80&w=1200'
    },
    cta: 'Design My Brand',
    whatsappMsg: "Hi Aning Tech, I need professional Branding and Design services."
  },
  'data-management': {
    title: 'Expert Data Services',
    icon: Database,
    desc: 'Clean, efficient, and automated data processing solutions for modern enterprises.',
    longDesc: 'Stop wasting time on manual entry. We provide high-end Excel automation, data cleaning, and processing services that save your team hundreds of hours.',
    features: [
      'Advanced Excel Automation',
      'Data Cleaning & Structuring',
      'File Management Systems',
      'Cloud Data Processing',
      'Automated Reporting',
      'Database Migration'
    ],
    caseStudy: {
      client: 'Multiple Logistics Firms',
      result: 'Automated 80% of manual data entry tasks, reducing operational errors by 95%.',
      img: 'https://images.unsplash.com/photo-1551288049-bbbda5366991?auto=format&fit=crop&q=80&w=1200'
    },
    cta: 'Automate Now',
    whatsappMsg: "Hi Aning Tech, I'm looking for Data Entry and Excel Automation services."
  }
};

export default function ServiceDetail() {
  const { serviceId } = useParams();
  const service = serviceDetails[serviceId as keyof typeof serviceDetails];

  if (!service) return <Navigate to="/services" />;

  const Icon = service.icon;

  return (
    <div className="pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-500 mb-8">
          <NavLink to="/services" className="hover:text-primary transition-colors">Services</NavLink>
          <span className="text-orange-500">●</span>
          <span className="text-white">{service.title}</span>
        </div>

        {/* Hero Section */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="w-16 h-16 rounded-2xl bg-orange-600/20 flex items-center justify-center text-orange-500 mb-8">
              <Icon size={40} />
            </div>
            <h1 className="text-5xl md:text-7xl font-bold font-display mb-8 leading-tight tracking-tighter text-white">
              {service.title.split(' ').slice(0, -1).join(' ')} <span className="glow-text">{service.title.split(' ').pop()}</span>
            </h1>
            <p className="text-xl text-slate-400 mb-10 leading-relaxed font-medium">
              {service.desc}
            </p>
            <div className="flex flex-wrap gap-4">
              <a 
                href={`https://wa.me/916287168644?text=${encodeURIComponent(service.whatsappMsg)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                {service.cta}
              </a>
              <NavLink to="/contact" className="btn-outline">
                Discuss Strategy
              </NavLink>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="glass p-4 rounded-[3rem] border-white/10">
              <div className="aspect-video bg-slate-800 rounded-[2.5rem] overflow-hidden">
                <img src={service.caseStudy.img} alt={service.title} className="w-full h-full object-cover" />
              </div>
            </div>
            {/* Stats Overlay */}
            <div className="absolute -bottom-6 -right-6 glass-card p-6 border-white/10 z-10">
              <p className="text-[10px] text-orange-400 font-bold uppercase tracking-[0.2em] mb-2">Success Index</p>
              <p className="text-2xl font-bold text-white">100% Secure Delivery</p>
            </div>
          </motion.div>
        </div>

        {/* Features & Details */}
        <div className="grid lg:grid-cols-2 gap-20 items-start mb-32">
          <AnimatedSection className="space-y-8">
            <h2 className="text-3xl font-bold font-display text-white">Premium Capabilities</h2>
            <p className="text-slate-400 leading-relaxed text-lg">
              {service.longDesc}
            </p>
            <div className="grid sm:grid-cols-2 gap-4 pt-4">
              {service.features.map((feature, idx) => (
                <div key={idx} className="flex items-center gap-3 text-slate-300">
                  <CheckCircle2 className="text-orange-500 shrink-0" size={18} />
                  <span className="text-sm font-medium">{feature}</span>
                </div>
              ))}
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.2} className="glass-card p-12 bg-white/5 border-orange-600/20 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <Shield size={120} />
            </div>
            <p className="text-xs font-bold text-orange-400 uppercase tracking-widest mb-4">Case Study Snapshot</p>
            <h3 className="text-2xl font-bold text-white mb-6">Client Success: {service.caseStudy.client}</h3>
            <p className="text-lg text-slate-300 italic mb-8 leading-relaxed">
              "{service.caseStudy.result}"
            </p>
            <div className="pt-8 border-t border-white/5 flex items-center justify-between">
              <span className="text-xs text-slate-500 font-bold uppercase">Proven Track Record</span>
              <NavLink to="/portfolio" className="text-orange-400 font-bold text-sm flex items-center gap-2 hover:translate-x-1 transition-transform">
                View Full Portfolio <ArrowRight size={14} />
              </NavLink>
            </div>
          </AnimatedSection>
        </div>

        {/* Final CTA */}
        <section className="text-center bg-white/5 rounded-[4rem] p-20 border border-white/5 relative overflow-hidden">
          <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-orange-600/5 blur-[120px]" />
          <h2 className="text-4xl md:text-6xl font-bold font-display mb-8 text-white">Start Your <span className="glow-text">Digital Journey</span></h2>
          <p className="text-slate-400 max-w-xl mx-auto mb-12 text-lg">
            Aning Technology is ready to build your success story. Let's discuss your targets and achieve them together.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <a href="https://wa.me/916287168644" target="_blank" rel="noopener noreferrer" className="btn-primary px-12">
              WhatsApp Instant Chat
            </a>
            <NavLink to="/contact" className="btn-outline px-12">
              Request Full Audit
            </NavLink>
          </div>
        </section>
      </div>
    </div>
  );
}
