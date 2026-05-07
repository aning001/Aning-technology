import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, HelpCircle } from 'lucide-react';
import { useState } from 'react';

const faqs = [
  {
    question: "How long does it take to build a website?",
    answer: "A standard business website typically takes 7-10 days. More complex e-commerce or custom web applications can take 3-5 weeks depending on the features and design complexity."
  },
  {
    question: "Do you provide hosting and domain services?",
    answer: "Yes, our 'Static Business' and 'Dynamic Scale' plans include high-speed hosting and help with domain registration to make your launch as smooth as possible."
  },
  {
    question: "Will my website be mobile-friendly?",
    answer: "Absolutely. Every website we build follows a mobile-first approach, ensuring it looks and performs perfectly on smartphones, tablets, and desktops."
  },
  {
    question: "What is your SEO ranking strategy?",
    answer: "We use a mix of technical SEO (speed, site structure), Local GMB optimization, and high-quality backlink building to ensure your business ranks for relevant keywords in your city and across India."
  },
  {
    question: "How do I make payments for the services?",
    answer: "We accept all major UPI apps (GPay, PhonePe, Paytm) via our official QR code. You can also make direct bank transfers. We provide official invoices for all transactions."
  },
  {
    question: "Can you manage my social media presence too?",
    answer: "Yes, our Digital Marketing team handles social media strategy, creative design, and paid ad campaigns (Meta & Google Ads) to scale your brand reach."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 px-6 overflow-hidden">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-orange-600/10 border border-orange-600/20 rounded-full mb-4">
            <HelpCircle className="text-orange-500" size={14} />
            <span className="text-[10px] font-bold uppercase tracking-wider text-orange-500">Support Center</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold font-display text-white mb-6">Frequently Asked <span className="glow-text">Questions</span></h2>
          <p className="text-slate-400">Everything you need to know about our digital service delivery process.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className={`glass rounded-3xl overflow-hidden border-white/5 transition-all duration-300 ${openIndex === idx ? 'bg-white/5 border-orange-600/20' : 'hover:bg-white/[0.03]'}`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full px-8 py-6 flex items-center justify-between text-left"
              >
                <span className={`text-lg font-bold transition-colors ${openIndex === idx ? 'text-orange-400' : 'text-white'}`}>
                  {faq.question}
                </span>
                <div className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all ${openIndex === idx ? 'bg-orange-600 text-white rotate-180' : 'bg-white/5 text-slate-500'}`}>
                  {openIndex === idx ? <Minus size={18} /> : <Plus size={18} />}
                </div>
              </button>
              
              <AnimatePresence>
                {openIndex === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                  >
                    <div className="px-8 pb-8 text-slate-400 leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
