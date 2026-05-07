import { motion } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight, MessageCircle } from 'lucide-react';
import { useState } from 'react';

const testimonials = [
  {
    name: 'Ashish Kumar',
    role: 'CEO, OK India',
    text: 'Aning Technology transformed our digital presence. The news portal they built is blazing fast and handles thousands of daily visitors with ease. Exceptional quality!',
    rating: 5,
    industry: 'Media & News'
  },
  {
    name: 'Krishna Jha',
    role: 'Owner, Krishna Car Rental',
    text: 'The booking system they created for my rental business is incredible. Inquiries have increased by 40% since the new launch. The futuristic touch updated our entire brand image.',
    rating: 5,
    industry: 'Car Rental'
  },
  {
    name: 'Sameer Goa',
    role: 'Managing Director, Go Goa Car Booking',
    text: 'Best web development agency in India! They understood my custom requirements for a travel booking platform and delivered on time with a premium design.',
    rating: 5,
    industry: 'Travel & Tourism'
  },
  {
    name: 'Neha Sharma',
    role: 'Founder, Prime Wheels',
    text: 'The UI/UX expertise they have is top-tier. My website looks like an international high-budget project. Truly impressed with their SEO ranking plan as well.',
    rating: 5,
    industry: 'Logistics'
  },
  {
    name: 'Rahul Verma',
    role: 'CEO, Verma Logistics',
    text: 'Efficient, smart, and futuristic. Aning Tech automated our manual data entry processes, saving us hundreds of hours every month. Highly recommended.',
    rating: 5,
    industry: 'Supply Chain'
  },
  {
    name: 'Priyanka Singh',
    role: 'Owner, Singh Travels',
    text: 'Their SEO ranking plan actually works! We ranked on the first page of Google within 2 months. My travel bookings have doubled since then.',
    rating: 5,
    industry: 'Travel'
  },
  {
    name: 'Amit Sharma',
    role: 'Founder, Tech Gears India',
    text: 'High-end coding and premium design. They created a custom admin dashboard for my inventory that is both beautiful and functional.',
    rating: 5,
    industry: 'E-commerce'
  }
];

export default function Testimonials() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
          <h1 className="text-5xl md:text-7xl font-bold font-display mb-6">Client <span className="glow-text">Success</span></h1>
          <p className="text-xl text-slate-400 max-w-2xl leading-relaxed">
            See how Aning Technology has helped 80+ clients across India achieve their digital goals with premium solutions.
          </p>
        </div>

        {/* Highlight Section */}
        <div className="grid lg:grid-cols-2 gap-12 mb-32 items-center">
           <motion.div
             initial={{ opacity: 0, scale: 0.9 }}
             animate={{ opacity: 1, scale: 1 }}
             className="relative"
           >
              <div className="glass-card p-12 bg-primary/5 border-primary/20 relative z-10">
                 <Quote className="text-primary w-12 h-12 mb-8 opacity-50" />
                 <div className="flex gap-1 text-primary mb-6">
                    {[...Array(5)].map((_, i) => <Star key={i} size={20} fill="currentColor" />)}
                 </div>
                 <p className="text-2xl font-medium text-white mb-8 leading-relaxed italic">
                   "{testimonials[activeTab].text}"
                 </p>
                 <div>
                   <p className="text-xl font-bold text-white">{testimonials[activeTab].name}</p>
                   <p className="text-sm text-primary uppercase tracking-widest font-bold">{testimonials[activeTab].role}</p>
                 </div>
              </div>
              {/* Backglow */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
           </motion.div>

           <div className="space-y-6">
              <h3 className="text-3xl font-bold tracking-tighter">Real Stories from <br />Diverse Industries</h3>
              <p className="text-slate-400 leading-relaxed max-w-md">
                We've worked with everything from news media to travel agencies. Each project is a testament to our craft.
              </p>
              <div className="grid grid-cols-2 gap-4 pt-8">
                 {testimonials.map((t, idx) => (
                   <button
                     key={t.name}
                     onClick={() => setActiveTab(idx)}
                     className={`p-6 rounded-2xl border text-left transition-all ${
                       activeTab === idx ? 'bg-primary/10 border-primary border-2 animate-pulse' : 'glass border-glass-border grayscale opacity-60'
                     }`}
                   >
                     <p className="text-xs font-bold text-primary mb-2">{t.industry}</p>
                     <p className="font-bold text-white">{t.name}</p>
                   </button>
                 ))}
              </div>
           </div>
        </div>

        {/* Wall of Textimonials */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8 mb-20">
           {testimonials.map((t, idx) => (
             <motion.div
               key={idx}
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               className="break-inside-avoid glass-card"
             >
                <div className="flex justify-between items-start mb-6">
                   <div className="flex gap-0.5 text-primary">
                      {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                   </div>
                   <span className="text-[10px] uppercase font-bold text-slate-500 tracking-widest">{t.industry}</span>
                </div>
                <p className="text-slate-300 italic mb-6 leading-relaxed">"{t.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-linear-to-br from-primary to-secondary" />
                  <div>
                    <p className="font-bold text-white text-sm">{t.name}</p>
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{t.role}</p>
                  </div>
                </div>
             </motion.div>
           ))}
        </div>

        {/* CTA */}
        <div className="text-center bg-bg-dark py-20 border-y border-glass-border">
           <MessageCircle className="w-16 h-16 text-primary mx-auto mb-8 animate-bounce" />
           <h2 className="text-4xl font-bold font-display mb-6">Join the Digital Success Club</h2>
           <p className="text-slate-400 max-w-xl mx-auto mb-10">
             Your testimonial could be next! Start your success story with Aning Technology today.
           </p>
           <a href="/contact" className="btn-primary">Become Our Partner</a>
        </div>
      </div>
    </div>
  );
}
