import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Send, Instagram, Facebook, Globe, MessageCircle } from 'lucide-react';
import { useState } from 'react';
import AnimatedSection from '../components/AnimatedSection';

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API call
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());
    
    // Construct WhatsApp message URL
    const message = `*New Contact Form Submission*%0A%0A*Name:* ${data.name}%0A*Email:* ${data.email}%0A*Service:* ${data.service}%0A*Message:* ${data.message}`;
    
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      window.open(`https://wa.me/916287168644?text=${message}`, '_blank');
    }, 1500);
  };

  return (
    <div className="pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-20 items-start">
          {/* Info Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold font-display mb-8">Get In <span className="glow-text">Touch</span></h1>
            <p className="text-xl text-slate-400 mb-12 max-w-lg leading-relaxed">
              Ready to take your business to the next level? Fill out the form or reach out directly via WhatsApp for an instant response.
            </p>

            <div className="space-y-8 mb-16">
              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 glass rounded-2xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-bg-dark transition-all duration-300">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-sm font-bold text-primary uppercase tracking-widest mb-1">Call Us</p>
                  <p className="text-2xl font-bold text-white tracking-tight">+91 6287168644</p>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 glass rounded-2xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-bg-dark transition-all duration-300">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-sm font-bold text-primary uppercase tracking-widest mb-1">Email Us</p>
                  <p className="text-2xl font-bold text-white tracking-tight">aningnet924@gmail.com</p>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 glass rounded-2xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-bg-dark transition-all duration-300">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-sm font-bold text-primary uppercase tracking-widest mb-1">Service Area</p>
                  <p className="text-2xl font-bold text-white tracking-tight">Pan India Coverage</p>
                </div>
              </div>
            </div>

            {/* Payment Details Reveal */}
            <div className="glass p-8 rounded-3xl border-primary/20">
               <h3 className="font-bold mb-4 flex items-center gap-2">
                 <Globe size={18} className="text-primary" /> Payment Options
               </h3>
               <p className="text-sm text-slate-400 mb-6">We accept all major UPI payments and bank transfers for your convenience.</p>
               <button onClick={() => alert("Check our payment QR on the checkout page or contact us on WhatsApp!")} className="text-xs font-bold text-primary border-b border-primary/40 pb-1">
                 View Payment Details
               </button>
            </div>
          </motion.div>

          {/* Form Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="glass-card p-10 relative overflow-hidden"
          >
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/10 rounded-full blur-[60px]" />
            
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">Full Name</label>
                    <input name="name" required type="text" placeholder="John Doe" className="w-full bg-white/5 border border-glass-border rounded-xl px-5 py-4 text-white focus:outline-hidden focus:border-primary focus:bg-white/10 transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">Email Address</label>
                    <input name="email" required type="email" placeholder="john@example.com" className="w-full bg-white/5 border border-glass-border rounded-xl px-5 py-4 text-white focus:outline-hidden focus:border-primary focus:bg-white/10 transition-all" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">Service Required</label>
                  <select name="service" required className="w-full bg-white/5 border border-glass-border rounded-xl px-5 py-4 text-white focus:outline-hidden focus:border-primary focus:bg-white/10 transition-all appearance-none">
                    <option value="website" className="bg-bg-dark">Website Development</option>
                    <option value="seo" className="bg-bg-dark">SEO Optimization</option>
                    <option value="design" className="bg-bg-dark">Graphic Designing</option>
                    <option value="marketing" className="bg-bg-dark">Digital Marketing</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">Project Details</label>
                  <textarea name="message" required rows={5} placeholder="Tell us about your project..." className="w-full bg-white/5 border border-glass-border rounded-xl px-5 py-4 text-white focus:outline-hidden focus:border-primary focus:bg-white/10 transition-all"></textarea>
                </div>

                <button 
                  disabled={loading}
                  className="w-full btn-primary h-16 flex items-center justify-center gap-3 text-lg"
                >
                  {loading ? "Transmitting..." : (
                    <>Send Message <Send size={20} /></>
                  )}
                </button>
                <p className="text-[10px] text-center text-slate-500 uppercase tracking-widest mt-4">
                  By clicking send, you will be redirected to WhatsApp for faster communication.
                </p>
              </form>
            ) : (
              <div className="py-20 text-center space-y-6 relative z-10">
                <div className="w-20 h-20 bg-primary/20 text-primary rounded-full flex items-center justify-center mx-auto mb-6">
                  <MessageCircle size={40} />
                </div>
                <h3 className="text-3xl font-bold">Successfully Sent!</h3>
                <p className="text-slate-400">Redirecting to WhatsApp to complete your request...</p>
                <button onClick={() => setSubmitted(false)} className="text-primary hover:underline font-bold">Send another message</button>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
