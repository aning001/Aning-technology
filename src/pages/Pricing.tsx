import { motion } from 'framer-motion';
import { Check, Zap, Sparkles, Trophy, Star } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';
import PaymentSection from '../components/PaymentSection';

const plans = [
  {
    name: 'Static Business',
    price: '₹8,999',
    tag: 'One Time',
    desc: 'The perfect choice for startups needing a high-speed professional landing page.',
    features: ['Modern Responsive Design', 'Premium Animations', 'SEO Optimized Structure', 'WhatsApp Integration', 'Lead Form', 'Super Fast Hosting'],
    color: 'primary',
    popular: false
  },
  {
    name: 'Dynamic Scale',
    price: '₹12,999',
    tag: 'Popular Choices',
    desc: 'For businesses that need content updates and multi-page engagement.',
    features: ['Everything in Static', 'Custom Admin Panel', 'Up to 10 Pages', 'Dynamic Content Support', 'Integrations Hub', 'SSL Certificate'],
    color: 'secondary',
    popular: true
  },
  {
    name: 'SEO Ranking',
    price: '₹2,500',
    tag: 'Per Month',
    desc: 'Monthly growth plan to dominate your niche search results in India.',
    features: ['3 Targeted Keywords', 'Competitor Analysis', 'Technical SEO Audit', 'Monthly Progress Report', 'Local Map Optimization', 'Backlink Strategy'],
    color: 'primary',
    popular: false
  }
];

export default function Pricing() {
  return (
    <div className="pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h1 className="text-5xl md:text-7xl font-bold font-display mb-6">Premium <span className="glow-text">Pricing</span></h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Choose a plan that matches your ambition. No hidden costs, just high-performance results.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-24">
          {plans.map((plan, idx) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={`glass-card p-10 flex flex-col relative overflow-hidden ${plan.popular ? 'border-primary/50 shadow-2xl shadow-primary/10' : ''}`}
            >
              {plan.popular && (
                <div className="absolute top-6 right-6 flex items-center gap-1 bg-primary text-bg-dark px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest animate-pulse">
                  <Star size={10} fill="currentColor" /> Best Value
                </div>
              )}
              
              <div className="mb-8">
                <p className={`text-xs font-bold uppercase tracking-widest mb-4 ${plan.color === 'primary' ? 'text-primary' : 'text-secondary'}`}>{plan.tag}</p>
                <h3 className="text-3xl font-bold mb-4">{plan.name}</h3>
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl font-bold font-display">{plan.price}</span>
                  <span className="text-slate-500 font-medium">{plan.name.includes('SEO') ? '/mo' : ''}</span>
                </div>
              </div>

              <p className="text-slate-400 text-sm mb-10 leading-relaxed flex-grow">
                {plan.desc}
              </p>

              <ul className="space-y-4 mb-12">
                {plan.features.map(f => (
                  <li key={f} className="flex items-center gap-3 text-sm text-slate-300">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${plan.color === 'primary' ? 'bg-primary/20 text-primary' : 'bg-secondary/20 text-secondary'}`}>
                      <Check size={12} strokeWidth={4} />
                    </div>
                    {f}
                  </li>
                ))}
              </ul>

              <a 
                href={`https://wa.me/916287168644?text=Hi Aning Tech, I'm interested in the ${plan.name} plan.`}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-full py-4 rounded-xl font-bold transition-all text-center ${plan.popular ? 'btn-primary' : 'btn-outline'}`}
              >
                Choose This Plan
              </a>
            </motion.div>
          ))}
        </div>

        {/* Custom Pricing CTA */}
        <div className="mb-24">
          <PaymentSection />
        </div>

        <AnimatedSection className="glass rounded-[3rem] p-12 text-center border-glass-border">
          <div className="max-w-2xl mx-auto">
             <Sparkles className="text-primary w-12 h-12 mx-auto mb-8" />
             <h3 className="text-3xl font-bold mb-4 tracking-tighter">Need a Custom Enterprise Solution?</h3>
             <p className="text-slate-400 mb-8 leading-relaxed">
               We build complex e-commerce platforms, custom CRMs, and full-scale branding packages tailored to your specific requirements.
             </p>
             <a href="/contact" className="text-primary font-bold hover:underline flex items-center justify-center gap-2">
               Get a Custom Quote <Zap size={18} />
             </a>
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
}
