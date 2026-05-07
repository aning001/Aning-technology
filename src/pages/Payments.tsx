import { motion } from 'framer-motion';
import { ShieldCheck, Smartphone, CheckCircle, Copy, ArrowLeft } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import AnimatedSection from '../components/AnimatedSection';

export default function Payments() {
  const upiId = "6287168644@airtel";

  const copyUpi = () => {
    navigator.clipboard.writeText(upiId);
    alert("UPI ID copied to clipboard!");
  };

  return (
    <div className="pt-32 pb-20 px-6 bg-bg-dark">
      <div className="max-w-4xl mx-auto">
        <NavLink to="/pricing" className="inline-flex items-center gap-2 text-slate-500 hover:text-white transition-colors mb-12 group">
          <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
          Back to Pricing
        </NavLink>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-500/10 border border-green-500/20 rounded-full">
              <span className="flex h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-green-500">Official Payment Portal</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold font-display leading-tight text-white">
              Secure Your <br /><span className="glow-text">Digital Assets</span>
            </h1>
            
            <p className="text-lg text-slate-400 leading-relaxed">
              We've simplified our payment process to ensure your project kicks off instantly. Scan the QR code or use the UPI ID below to make a secure transaction.
            </p>

            <div className="space-y-4">
              {[
                "Instant Transaction Confirmation",
                "Official GST Invoices Provided",
                "Fully Encrypted & Secure",
                "All Indian Banking Apps Supported"
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 text-slate-300">
                  <CheckCircle className="text-orange-500" size={18} />
                  <span className="text-sm font-medium">{item}</span>
                </div>
              ))}
            </div>

            <div className="p-6 glass rounded-2xl border-white/5 space-y-4 bg-white/5">
              <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Manual UPI Transfer</p>
              <div className="flex items-center justify-between gap-4 p-4 bg-black/40 rounded-xl border border-white/5">
                <code className="text-orange-400 font-mono text-sm">{upiId}</code>
                <button 
                  onClick={copyUpi}
                  className="p-2 hover:bg-white/10 rounded-lg transition-colors text-slate-400 hover:text-white"
                  title="Copy UPI ID"
                >
                  <Copy size={18} />
                </button>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative"
          >
            <div className="glass p-8 rounded-[3rem] border-orange-600/30 bg-linear-to-br from-orange-600/5 to-transparent relative z-10">
              <div className="bg-white p-6 rounded-3xl shadow-2xl shadow-orange-600/20">
                <img 
                  src="/input_file_0.png" 
                  alt="Aning Technology Payment QR" 
                  className="w-full h-auto rounded-xl"
                />
              </div>
              
              <div className="mt-8 text-center">
                <p className="text-white font-bold text-lg mb-2 underline decoration-orange-500 underline-offset-4 tracking-tighter">Aning Technology Official QR</p>
                <div className="flex items-center justify-center gap-4 text-xs text-slate-400 font-bold uppercase tracking-widest">
                  <Smartphone size={14} className="text-orange-500" /> WhatsApp us after payment
                </div>
              </div>
            </div>
            
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-orange-600/10 rounded-full blur-[120px] -z-10" />
          </motion.div>
        </div>

        <AnimatedSection className="mt-32 p-12 glass rounded-[3rem] text-center border-white/5">
          <ShieldCheck className="w-16 h-16 text-green-500 mx-auto mb-6" />
          <h2 className="text-3xl font-bold font-display mb-4 text-white">100% Secure Transaction</h2>
          <p className="text-slate-400 max-w-xl mx-auto mb-8">
            Your payments are processed directly via BharatQR / UPI infrastructure. Once completed, please share a screenshot of the transaction on our official WhatsApp number for immediate project initiation.
          </p>
          <a href="https://wa.me/916287168644" target="_blank" rel="noopener noreferrer" className="btn-primary py-4 px-12">
            Share Screenshot on WhatsApp
          </a>
        </AnimatedSection>
      </div>
    </div>
  );
}
