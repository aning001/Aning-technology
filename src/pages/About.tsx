import { motion } from 'framer-motion';
import { Target, Eye, Award, Users, Search, Code, Cpu } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';

const values = [
  { icon: Award, title: 'Quality First', desc: 'We never compromise on the premium feel and technical accuracy of our work.' },
  { icon: Target, title: 'Results Driven', desc: 'Our SEO and marketing strategies are built to deliver actual business growth.' },
  { icon: Users, title: 'Client Centric', desc: 'Your vision is our blueprint. We work closely with you at every step.' },
];

export default function About() {
  return (
    <div className="pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Story Section */}
        <div className="lg:flex gap-20 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:w-1/2 mb-12 lg:mb-0"
          >
            <h1 className="text-5xl md:text-7xl font-bold font-display mb-8">Crafting Digital <span className="glow-text">Excellence</span></h1>
            <p className="text-xl text-slate-400 leading-relaxed mb-6">
              Aning Technology was founded with a singular vision: to bring high-end, international-grade digital solutions to businesses across India.
            </p>
            <p className="text-slate-400 leading-relaxed">
              In an era where everyone has a website, we believe in building digital experiences that stand out. From precision-engineered code to pixel-perfect design, we ensure your brand leaves an unforgettable impression.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:w-1/2 relative"
          >
            <div className="glass rounded-[3rem] p-4 rotate-3 group transition-transform hover:rotate-0 duration-500">
               <div className="aspect-video bg-slate-800 rounded-[2.5rem] overflow-hidden">
                 <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1200" alt="Team Work" className="w-full h-full object-cover" />
               </div>
            </div>
            <div className="absolute -bottom-10 -left-10 glass-card p-6 border-primary/20 z-10 translate-y-4">
              <p className="text-4xl font-bold text-white mb-1">80+</p>
              <p className="text-xs text-primary font-bold uppercase tracking-widest">Projects Done</p>
            </div>
          </motion.div>
        </div>

        {/* Mission/Vision */}
        <div className="grid md:grid-cols-2 gap-8 mb-32">
          <div className="glass-card p-12 bg-primary/5 border-primary/20">
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
              <Target className="text-primary" /> Our Mission
            </h2>
            <p className="text-slate-400 leading-relaxed">
              To empower Indian SMEs and enterprises with futuristic digital tools that drive growth, enhance visibility, and set new industry standards for design and performance.
            </p>
          </div>
          <div className="glass-card p-12 bg-secondary/5 border-secondary/20">
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
              <Eye className="text-secondary" /> Our Vision
            </h2>
            <p className="text-slate-400 leading-relaxed">
              To be the most trusted and innovative digital agency in Pan India, known for transforming traditional businesses into modern, tech-forward digital brands.
            </p>
          </div>
        </div>

        {/* Values */}
        <AnimatedSection className="text-center mb-32">
          <h2 className="text-4xl font-bold font-display mb-16">The Values We Live By</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((v, idx) => (
              <div key={idx} className="glass-card flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-6">
                  <v.icon size={32} />
                </div>
                <h3 className="text-xl font-bold mb-4">{v.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
}
