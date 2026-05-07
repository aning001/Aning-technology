import { motion } from 'framer-motion';
import { Rocket, Code, Search, Palette, BarChart, Database, ArrowRight, Star, CheckCircle2 } from 'lucide-react';
import HeroScene from '../components/HeroScene';
import AnimatedSection from '../components/AnimatedSection';
import { NavLink } from 'react-router-dom';
import FAQ from '../components/FAQ';

const stats = [
  { label: 'Completed Projects', value: '80+' },
  { label: 'Happy Clients', value: '65+' },
  { label: 'Years Experience', value: '4+' },
  { label: 'Service Area', value: 'Pan India' },
];

const services = [
  {
    id: 'web-development',
    icon: Code,
    title: 'Web Development',
    desc: 'From high-speed static sites to complex E-commerce ecosystems and custom admin panels.',
    price: 'Starting ₹8,999'
  },
  {
    id: 'seo-services',
    icon: Search,
    title: 'Expert SEO',
    desc: 'Scale the Google rankings with local SEO, technical audits, and monthly ranking plans.',
    price: '₹2,500/month'
  },
  {
    id: 'graphic-design',
    icon: Palette,
    title: 'Graphic Design',
    desc: 'Premium branding, logos, and social media creatives designed for high engagement.',
    price: 'Custom Quotes'
  },
  {
    id: 'digital-marketing',
    icon: BarChart,
    title: 'Digital Marketing',
    desc: 'Paid Ads, GMB optimization, and social media strategy to boost your presence.',
    price: 'Scale Fast'
  },
];

const portfolioItems = [
  { name: 'OK India', category: 'News / Media', img: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&q=80&w=800' },
  { name: 'Krishna Car Rental', category: 'Automotive', img: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800' },
  { name: 'Goa Prime Wheels', category: 'Rental Services', img: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&q=80&w=800' },
  { name: 'Go Goa Car Booking', category: 'Travel', img: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80&w=800' },
];

const testimonials = [
  {
    name: 'Ashish Kumar',
    role: 'CEO, OK India',
    text: 'Aning Technology transformed our digital presence. The news portal they built is blazing fast and handles thousands of daily visitors with ease.',
  },
  {
    name: 'Krishna Jha',
    role: 'Owner, Krishna Car Rental',
    text: 'The booking system they created for my rental business is incredible. Inquiries have increased by 40% since the new launch.',
  },
  {
    name: 'Sameer Goa',
    role: 'Managing Director, Go Goa Car Booking',
    text: 'Best web development agency in India! They understood my custom requirements for a travel booking platform and delivered on time.',
  },
  {
    name: 'Neha Sharma',
    role: 'Founder, Prime Wheels',
    text: 'The UI/UX expertise they have is top-tier. My website looks like an international high-budget project.',
  }
];

export default function Home() {
  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 px-6 overflow-hidden">
        <HeroScene />
        <div className="absolute top-[-100px] left-[-100px] w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-50px] right-[-50px] w-[400px] h-[400px] bg-orange-600/10 rounded-full blur-[100px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

        <div className="max-w-7xl mx-auto w-full relative z-10 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full mb-6"
            >
              <span className="flex h-2 w-2 rounded-full bg-orange-500 animate-pulse"></span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-300">Pan India Digital Growth Partner</span>
            </motion.div>
            <h1 className="text-5xl md:text-7xl font-extrabold font-display leading-[0.9] mb-6 tracking-tighter text-white">
              Transform Your Business <br />
              Into a <span className="glow-text">Powerful Brand</span>
            </h1>
            <p className="text-lg text-slate-400 mb-10 max-w-xl leading-relaxed">
              Aning Technology helps businesses across India grow with modern websites, SEO, branding, and digital marketing solutions.
            </p>
            <div className="flex flex-wrap gap-4">
              <NavLink to="/contact" className="btn-primary flex items-center gap-2">
                Start Your Project <ArrowRight size={18} />
              </NavLink>
              <NavLink to="/services" className="btn-outline">
                View Services
              </NavLink>
            </div>
            
            <div className="mt-16 flex items-center gap-8">
              {stats.map((stat, idx) => (
                <div key={idx} className="space-y-1">
                  <p className="text-3xl font-bold text-white font-display">{stat.value}</p>
                  <p className="text-xs text-slate-500 uppercase tracking-widest">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="hidden lg:block relative"
          >
            <div className="relative z-10 glass rounded-3xl p-4 overflow-hidden group">
               <img 
                 src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200" 
                 alt="Digital Agency" 
                 className="rounded-2xl transition-transform duration-700 group-hover:scale-105"
               />
               <div className="absolute inset-0 bg-linear-to-t from-bg-dark/80 to-transparent flex items-end p-8">
                 <div>
                   <p className="text-primary font-bold mb-2">Futuristic Solutions</p>
                   <p className="text-white text-lg font-medium">Delivering Excellence Across India</p>
                 </div>
               </div>
            </div>
            {/* Floating Cards */}
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-10 -right-10 glass-card p-4 flex items-center gap-4 z-20"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center text-primary">
                <CheckCircle2 size={24} />
              </div>
              <div>
                <p className="text-white font-bold">8+ Projects</p>
                <p className="text-slate-400 text-xs">Live Now</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <AnimatedSection className="py-24 px-6 relative bg-white/1">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold font-display mb-4">Innovative Services</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Everything you need to succeed in the digital world under one roof.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, idx) => (
              <NavLink
                to={`/services/${service.id}`}
                key={idx}
                className="block"
              >
                <motion.div
                  whileHover={{ y: -10 }}
                  className="glass-card flex flex-col items-center text-center group h-full"
                >
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-6 transition-all duration-500 group-hover:bg-primary group-hover:text-bg-dark group-hover:rotate-12">
                    <service.icon size={32} />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                  <p className="text-slate-400 text-sm mb-6 flex-grow">{service.desc}</p>
                  <div className="w-full pt-6 border-t border-glass-border flex justify-between items-center">
                    <span className="text-primary font-bold text-sm">{service.price}</span>
                    <ArrowRight size={18} className="text-slate-600 group-hover:text-primary transition-colors" />
                  </div>
                </motion.div>
              </NavLink>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Portfolio Highlight */}
      <AnimatedSection className="py-24 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold font-display mb-4">Selected Works</h2>
              <p className="text-slate-400 max-w-xl">
                A glimpse of our successful digital transformations across India.
              </p>
            </div>
            <NavLink to="/portfolio" className="btn-outline flex items-center gap-2">
              View Full Portfolio <ArrowRight size={18} />
            </NavLink>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {portfolioItems.map((item, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -10 }}
                className="group relative h-[400px] rounded-3xl overflow-hidden glass"
              >
                <img 
                  src={item.img} 
                  alt={item.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-linear-to-t from-bg-dark via-bg-dark/20 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-primary font-bold text-xs uppercase tracking-widest mb-1">{item.category}</p>
                  <h3 className="text-2xl font-bold text-white">{item.name}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* CTA Section */}
      <AnimatedSection className="py-24 px-6">
        <div className="max-w-5xl mx-auto glass rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden">
          <div className="absolute -top-20 -right-20 w-80 h-80 bg-primary/10 rounded-full blur-[100px]" />
          <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-secondary/10 rounded-full blur-[100px]" />
          
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-bold font-display mb-8">Ready to Build Something <br /><span className="glow-text">Extraordinary?</span></h2>
            <p className="text-xl text-slate-400 mb-12 max-w-2xl mx-auto">
              Join 80+ successful businesses that chose Aning Technology for their digital growth.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <a href="https://wa.me/916287168644" target="_blank" rel="noopener noreferrer" className="btn-primary inline-flex items-center justify-center gap-2">
                 Chat on WhatsApp
              </a>
              <NavLink to="/contact" className="btn-outline">
                Contact Office
              </NavLink>
            </div>
          </div>
        </div>
      </AnimatedSection>

      <FAQ />

      {/* Testimonials Marquee */}
      <section className="py-24 px-6 overflow-hidden bg-white/1">
         <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold font-display mb-4">Client Love</h2>
          </div>
          <div className="flex gap-8 animate-marquee whitespace-nowrap py-4">
            {[...testimonials, ...testimonials].map((t, idx) => (
              <div key={idx} className="glass-card min-w-[350px] inline-block whitespace-normal border-white/5">
                <div className="flex gap-1 text-orange-500 mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                </div>
                <p className="text-slate-400 text-sm italic mb-6 leading-relaxed">
                  "{t.text.length > 100 ? t.text.substring(0, 100) + '...' : t.text}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-linear-to-tr from-orange-500/20 to-blue-500/20" />
                  <div>
                    <p className="font-bold text-white text-sm">{t.name}</p>
                    <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
      </section>
    </div>
  );
}
