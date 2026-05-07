import { motion } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import { Phone, Mail, MapPin, Instagram, Facebook, Twitter, Linkedin, ArrowRight } from 'lucide-react';

const footerLinks = [
  {
    title: 'Services',
    links: [
      { name: 'Web Development', path: '/services' },
      { name: 'SEO Optimization', path: '/services' },
      { name: 'Graphic Designing', path: '/services' },
      { name: 'Digital Marketing', path: '/services' },
      { name: 'Data Management', path: '/services' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { name: 'Latest Blogs', path: '/blog' },
      { name: 'Case Studies', path: '/portfolio' },
      { name: 'Success Stories', path: '/testimonials' },
      { name: 'Payment Hub', path: '/payments' },
    ],
  },
  {
    title: 'Company',
    links: [
      { name: 'About Us', path: '/about' },
      { name: 'Portfolio', path: '/portfolio' },
      { name: 'Pricing Plans', path: '/pricing' },
      { name: 'Contact Us', path: '/contact' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-bg-dark border-t border-glass-border pt-20 pb-10 px-6 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-linear-to-r from-transparent via-primary to-transparent opacity-50" />
      
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16 relative z-10">
        {/* Brand Column */}
        <div className="space-y-8 lg:col-span-2">
          <NavLink to="/" className="flex items-center gap-3">
            <div className="w-12 h-12 relative">
               <img src="/input_file_1.png" alt="Aning Technology Logo" className="w-full h-full object-contain" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-xl font-bold tracking-tighter text-white font-display">ANING TECHNOLOGY</span>
              <span className="text-[10px] text-orange-400 font-medium tracking-[0.2em] uppercase">Digital Solutions Agency</span>
            </div>
          </NavLink>
          <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
            Transforming businesses across India with futuristic digital tools. Premium design, precision code, and result-driven marketing strategies.
          </p>
          <div className="flex gap-4">
            {[Instagram, Facebook, Twitter, Linkedin].map((Icon, idx) => (
              <a key={idx} href="#" className="w-10 h-10 glass rounded-full flex items-center justify-center text-slate-400 hover:text-orange-500 hover:border-orange-500 transition-all">
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        {/* Links Columns */}
        {footerLinks.map((section) => (
          <div key={section.title} className="space-y-6">
            <h4 className="text-white font-semibold text-lg">{section.title}</h4>
            <ul className="space-y-3">
              {section.links.map((link) => (
                <li key={link.name}>
                  <NavLink to={link.path} className="text-slate-400 text-sm hover:text-primary transition-colors flex items-center gap-2">
                    <ArrowRight size={12} className="opacity-0 -ml-4 transition-all group-hover:opacity-100 group-hover:ml-0" />
                    {link.name}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* Contact Column */}
        <div className="space-y-6">
          <h4 className="text-white font-semibold text-lg">Contact Detail</h4>
          <ul className="space-y-4">
            <li className="flex items-start gap-3 text-slate-400 text-sm">
              <Phone className="text-primary mt-1" size={18} />
              <div>
                <p>Call Us</p>
                <p className="text-white font-medium">+91 6287168644</p>
              </div>
            </li>
            <li className="flex items-start gap-3 text-slate-400 text-sm">
              <Mail className="text-primary mt-1" size={18} />
              <div>
                <p>Email Us</p>
                <p className="text-white font-medium">aningnet924@gmail.com</p>
              </div>
            </li>
            <li className="flex items-start gap-3 text-slate-400 text-sm">
              <MapPin className="text-primary mt-1" size={18} />
              <div>
                <p>Service Area</p>
                <p className="text-white font-medium">Pan India Delivery</p>
              </div>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-glass-border flex flex-col md:flex-row justify-between items-center gap-4 relative z-10">
        <p className="text-slate-500 text-xs text-center">
          © {new Date().getFullYear()} Aning Technology. All Rights Reserved. Designed by Expert UI/UX Team.
        </p>
        <div className="flex gap-8">
          <a href="#" className="text-slate-500 text-xs hover:text-slate-300">Privacy Policy</a>
          <a href="#" className="text-slate-500 text-xs hover:text-slate-300">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
