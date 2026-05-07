import { motion } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import { Menu, X, Phone, Mail } from 'lucide-react';
import { useState, useEffect } from 'react';
import { cn } from '../lib/utils';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Portfolio', path: '/portfolio' },
  { name: 'Pricing', path: '/pricing' },
  { name: 'Blog', path: '/blog' },
  { name: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
      scrolled ? "bg-bg-dark/80 backdrop-blur-md border-b border-glass-border py-3" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <NavLink to="/" className="flex items-center gap-2">
          <div className="w-12 h-12 relative">
             <img src="/input_file_1.png" alt="Aning Technology Logo" className="w-full h-full object-contain" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-xl font-bold tracking-tighter text-white font-display">
              ANING <span className="text-orange-500">TECHNOLOGY</span>
            </span>
            <span className="text-[10px] text-orange-400 font-medium tracking-[0.2em] uppercase">Digital Solutions Agency</span>
          </div>
        </NavLink>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) => cn(
                "text-sm font-medium transition-colors hover:text-primary",
                isActive ? "text-primary" : "text-slate-400"
              )}
            >
              {link.name}
            </NavLink>
          ))}
          <a href="https://wa.me/916287168644" target="_blank" rel="noopener noreferrer" className="btn-primary py-2 px-6 text-sm">
            Quick Hub
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <motion.div
        initial={false}
        animate={isOpen ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }}
        className="md:hidden overflow-hidden bg-bg-dark/95 backdrop-blur-xl border-b border-glass-border"
      >
        <div className="flex flex-col gap-4 p-6">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) => cn(
                "text-lg font-medium transition-colors",
                isActive ? "text-primary" : "text-slate-400"
              )}
            >
              {link.name}
            </NavLink>
          ))}
          <div className="flex flex-col gap-3 pt-4 border-t border-glass-border">
            <div className="flex items-center gap-2 text-slate-400 text-sm">
              <Phone size={16} /> +91 6287168644
            </div>
            <div className="flex items-center gap-2 text-slate-400 text-sm">
              <Mail size={16} /> aningnet924@gmail.com
            </div>
          </div>
        </div>
      </motion.div>
    </nav>
  );
}
