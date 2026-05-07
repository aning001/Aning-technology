import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import GeminiChat from './components/GeminiChat';
import ParticlesBackground from './components/ParticlesBackground';
import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Layout() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col selection:bg-primary selection:text-bg-dark bg-bg-dark">
      <div className="scroll-progress" />
      <ParticlesBackground />
      <Navbar />
      <main className="flex-grow relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.3 }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />

      {/* AI Chatbot */}
      <GeminiChat />

      {/* Floating WhatsApp Button */}
      <motion.a
        href="https://wa.me/916287168644"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        className="fixed bottom-8 right-8 z-50 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg shadow-[#25D366]/20 text-white"
        title="Chat with us"
      >
        <svg viewBox="0 0 24 24" className="w-8 h-8 fill-current">
          <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.025 3.107l-.696 2.54 2.597-.681c.812.479 1.838.82 2.842.821 3.18 0 5.767-2.587 5.768-5.766.001-3.182-2.588-5.757-5.768-5.787zm3.846 8.035c-.149.413-.884.781-1.21.809-.311.027-.598.158-1.814-.319-1.291-.507-2.131-1.813-2.197-1.899-.066-.086-.553-.732-.553-1.398 0-.665.348-.994.472-1.122.124-.128.271-.191.359-.191.09 0 .179.001.258.004.083.003.195-.032.304.23.113.274.386.94.419 1.006.033.066.055.143.011.231-.044.088-.066.11-.132.186-.066.077-.139.171-.199.23-.066.066-.135.138-.058.271.077.132.341.564.733.914.506.45 1.033.45 1.181.587.148.132.233.111.319.011.086-.1.371-.433.469-.582.098-.148.196-.123.33-.073.134.05.852.404 1.001.478.148.074.248.11.285.172.037.062.037.359-.112.772z" />
        </svg>
      </motion.a>
    </div>
  );
}
