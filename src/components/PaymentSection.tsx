import { motion } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import { QrCode, ShieldCheck, CreditCard, Smartphone } from 'lucide-react';

export default function PaymentSection() {
  return (
    <div className="glass-card p-10 border-white/10 relative overflow-hidden group">
      <div className="absolute -top-20 -right-20 w-64 h-64 bg-orange-600/10 rounded-full blur-[80px]" />
      
      <div className="flex flex-col md:flex-row gap-12 items-center">
        <div className="md:w-1/2 space-y-6">
          <div className="w-12 h-12 rounded-xl bg-orange-600/20 flex items-center justify-center text-orange-400">
            <QrCode size={24} />
          </div>
          <h3 className="text-3xl font-bold font-display text-white">Instant Secure <br /><span className="glow-text">Payment Hub</span></h3>
          <p className="text-slate-400 leading-relaxed">
            Scan the QR code to make instant payments via any UPI app (GPay, PhonePe, Paytm). Your digital growth starts with a secure transaction.
          </p>
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-sm text-slate-300">
              <ShieldCheck className="text-orange-400" size={16} /> Encrypted Transactions
            </div>
            <div className="flex items-center gap-3 text-sm text-slate-300">
              <Smartphone className="text-orange-400" size={16} /> All UPI Apps Supported
            </div>
          </div>
        </div>
        
        <div className="md:w-1/2 flex justify-center">
          <NavLink 
            to="/payments"
            className="p-4 glass rounded-[2rem] border-white/10 bg-white/5 relative group cursor-pointer block"
          >
             {/* Payment QR placeholder */}
             <div className="w-64 h-80 bg-slate-800 rounded-2xl flex flex-col items-center justify-center border-2 border-dashed border-white/10 overflow-hidden relative">
                <img 
                  src="/input_file_0.png" 
                  alt="Aning Technology Payment QR" 
                  className="w-48 h-48 mb-4 grayscale group-hover:grayscale-0 transition-all duration-500 scale-125"
                />
                <div className="absolute inset-0 bg-orange-600/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                   <div className="bg-white text-orange-600 font-bold px-4 py-2 rounded-full text-xs animate-bounce">
                     View Full Details
                   </div>
                </div>
                <div className="text-center px-4 relative z-10">
                  <p className="text-[10px] text-orange-400 font-bold uppercase tracking-widest mb-1">UPI ID</p>
                  <p className="text-xs text-white font-mono">6287168644@airtel</p>
                </div>
             </div>
             <div className="absolute -top-3 -right-3 bg-orange-600 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-tighter shadow-lg shadow-orange-600/20">
               Official QR
             </div>
          </NavLink>
        </div>
      </div>
    </div>
  );
}
