import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight, Activity, Globe, Search } from 'lucide-react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { scrollY } = useScroll();
  
  // Tonal-style header transition: transparent to solid black
  const headerBgOpacity = useTransform(scrollY, [0, 100], [0, 1]);
  const headerBackdrop = useTransform(scrollY, [0, 100], ["blur(0px)", "blur(20px)"]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
    window.scrollTo(0,0);
  }, [location]);

  return (
    <div className="min-h-screen bg-dark-bg text-dark-text font-sans relative">
      
      {/* Noise Texture Overlay */}
      <div className="fixed inset-0 bg-noise opacity-20 pointer-events-none z-[1]"></div>

      {/* Navigation */}
      <motion.header 
        style={{ 
          backgroundColor: `rgba(5, 5, 5, ${scrolled ? 0.9 : 0})`,
          backdropFilter: `blur(${scrolled ? 12 : 0}px)`
        }}
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-white/0"
      >
        <div className={`absolute bottom-0 left-0 right-0 h-[1px] bg-white/10 transition-opacity duration-300 ${scrolled ? 'opacity-100' : 'opacity-0'}`}></div>

        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 z-50 group">
            <span className="text-xl font-bold tracking-tighter uppercase text-white group-hover:text-emerald-400 transition-colors">
              Peptide<span className="font-light text-white/70">Experts</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center space-x-10">
            <Link to="/" className="text-xs font-bold uppercase tracking-widest text-white/70 hover:text-white hover:scale-105 transition-all duration-300">Home</Link>
            <Link to="/research" className="text-xs font-bold uppercase tracking-widest text-white/70 hover:text-white hover:scale-105 transition-all duration-300">Research</Link>
            <Link to="/reviews" className="text-xs font-bold uppercase tracking-widest text-white/70 hover:text-white hover:scale-105 transition-all duration-300">Reviews</Link>
          </nav>

          <div className="hidden lg:flex items-center space-x-6">
             <Link to="/research" className="text-white hover:text-emerald-400 transition-colors">
                <Search size={18} />
             </Link>
             <button className="bg-white text-black px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-emerald-400 hover:text-black transition-all transform hover:-translate-y-1">
               Start Protocol
             </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="lg:hidden text-white z-50">
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </motion.header>

      {/* Full Screen Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 bg-black z-40 pt-32 px-6 lg:hidden"
          >
            <div className="flex flex-col space-y-8">
              <Link to="/" className="text-4xl font-bold text-white tracking-tighter border-b border-white/10 pb-4">Home</Link>
              <Link to="/research" className="text-4xl font-bold text-white tracking-tighter border-b border-white/10 pb-4">Research Library</Link>
              <Link to="/reviews" className="text-4xl font-bold text-white tracking-tighter border-b border-white/10 pb-4">Reviews</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="relative z-10">
        {children}
      </main>

      {/* Footer */}
      <footer className="relative bg-black text-white pt-24 pb-12 border-t border-white/10">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
            <div className="col-span-1 md:col-span-1">
              <Link to="/" className="text-2xl font-bold tracking-tighter uppercase block mb-6">
                Peptide<span className="font-light text-white/50">Experts</span>
              </Link>
              <p className="text-sm text-gray-400 leading-relaxed mb-6">
                Intelligence for your biology. We provide the data, you optimize the machine.
              </p>
              <div className="flex space-x-4">
                 <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-colors cursor-pointer">
                    <Activity size={14} />
                 </div>
                 <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-colors cursor-pointer">
                    <Globe size={14} />
                 </div>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-8">Platform</h4>
              <ul className="space-y-4 text-sm font-medium">
                <li><Link to="/research" className="hover:text-emerald-400 transition-colors">Research Library</Link></li>
                <li><Link to="/reviews" className="hover:text-emerald-400 transition-colors">Verified Vendors</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-8">Support</h4>
              <ul className="space-y-4 text-sm font-medium">
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Methodology</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Contact Analysts</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition-colors">API Docs</a></li>
              </ul>
            </div>

            <div>
               <h4 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-8">Stay Ahead</h4>
               <div className="relative">
                  <input 
                    type="email" 
                    placeholder="ENTER EMAIL" 
                    className="w-full bg-transparent border-b border-white/30 py-3 text-sm focus:border-emerald-400 focus:outline-none transition-colors uppercase placeholder:text-gray-600"
                  />
                  <button className="absolute right-0 top-1/2 -translate-y-1/2 text-emerald-400 hover:text-emerald-300">
                    <ArrowRight size={20} />
                  </button>
               </div>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-center text-[10px] text-gray-600 uppercase tracking-widest font-bold border-t border-white/10 pt-8">
            <p>© {new Date().getFullYear()} PEPTIDE EXPERTS INC.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
               <a href="#" className="hover:text-white transition-colors">Privacy</a>
               <a href="#" className="hover:text-white transition-colors">Terms</a>
               <a href="#" className="hover:text-white transition-colors">Sitemap</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;