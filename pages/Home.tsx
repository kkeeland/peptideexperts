import React, { useEffect, useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { getAllPosts } from '../services/wordpressService';
import { Post } from '../types';
import ArticleCard from '../components/ArticleCard';
import ResearchAssistant from '../components/ResearchAssistant';
import { ArrowRight, ChevronRight, Play, Search, X, ArrowUpRight, Loader2, Star } from 'lucide-react';

const Home: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -100]);
  const navigate = useNavigate();

  // Determine if the search interface should be in "Active/Top" mode
  const isSearchActive = isFocused || searchTerm.length > 0;

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      const postsData = await getAllPosts();
      setPosts(postsData);
      setLoading(false);
    };
    loadData();
  }, []);

  // Filter logic for autocomplete
  const suggestions = useMemo(() => {
    if (!searchTerm) return [];
    const lower = searchTerm.toLowerCase();
    return posts.filter(p => 
      p.title.toLowerCase().includes(lower) || 
      p.tags.some(t => t.toLowerCase().includes(lower)) ||
      p.category.toLowerCase().includes(lower)
    ).slice(0, 5);
  }, [posts, searchTerm]);

  const handleFocus = () => {
    setIsFocused(true);
    // Smooth scroll to top to ensure the layout shift puts the search bar in the correct visual spot
    // especially on mobile where keyboard resizes viewport
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 150);
  };

  const handleBlur = () => {
    // Delay blur to allow clicks on dropdown items
    setTimeout(() => {
      setIsFocused(false);
    }, 200);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      if (suggestions.length > 0) {
        navigate(`/article/${suggestions[0].id}`);
      } else {
        (e.target as HTMLInputElement).blur();
      }
    }
  };

  return (
    <div className="bg-dark-bg">
      {/* Hero Section */}
      <section className={`relative transition-all duration-300 ${isSearchActive ? 'min-h-[100dvh] overflow-visible pb-32' : 'h-[100dvh] overflow-hidden'}`}>
        
        {/* Background Image/Video Placeholder */}
        <div className="absolute inset-0 z-0">
           <img 
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-1.2.1&auto=format&fit=crop&w=2000&q=90" 
            className="w-full h-full object-cover opacity-30 grayscale"
            alt="Fitness and Science Background"
           />
           <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-transparent to-transparent"></div>
           <div className="absolute inset-0 bg-black/50"></div>
        </div>

        <div className={`container mx-auto px-6 relative z-10 h-full flex flex-col transition-all duration-700 ${isSearchActive ? 'justify-start pt-28 md:pt-32' : 'justify-center items-center'}`}>
          
          {/* Title Section - Collapses when search is active */}
          <AnimatePresence>
            {!isSearchActive && (
              <motion.div 
                initial={{ opacity: 0, y: 30, height: 'auto' }}
                animate={{ opacity: 1, y: 0, height: 'auto' }}
                exit={{ opacity: 0, y: -20, height: 0, overflow: 'hidden', marginBottom: 0 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="max-w-5xl mx-auto text-center mb-12 origin-top"
              >
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-white mb-8 leading-[0.9]">
                  RESEARCH<br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-emerald-600">INTELLIGENCE</span>
                </h1>
                <p className="text-xl md:text-2xl text-gray-300 max-w-xl mx-auto font-light leading-relaxed">
                  Global database of bioregulator protocols, clinical analysis, and verified sources.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
            
          {/* Global Search Component */}
          <motion.div 
            layout
            transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
            className="w-full max-w-2xl mx-auto text-left relative z-50"
          >
              <div className={`relative flex items-center group transition-all duration-300 ${isSearchActive ? 'shadow-[0_0_50px_rgba(16,185,129,0.15)]' : 'shadow-2xl'}`}>
                  <Search className={`absolute left-6 z-10 transition-colors duration-300 ${isSearchActive ? 'text-emerald-400' : 'text-emerald-500'}`} size={24} />
                  <input
                      type="text"
                      value={searchTerm}
                      onFocus={handleFocus}
                      onBlur={handleBlur}
                      onKeyDown={handleKeyDown}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      placeholder="Search peptides, protocols, or mechanisms..."
                      className={`w-full bg-white/10 backdrop-blur-md border rounded-full py-6 pl-16 pr-6 text-lg md:text-xl text-white placeholder:text-gray-400 focus:outline-none focus:bg-black/90 transition-all ${isSearchActive ? 'border-emerald-500/50 bg-black/90 ring-1 ring-emerald-500/20' : 'border-white/20'}`}
                  />
                  {searchTerm && (
                      <button 
                        onClick={() => {
                          setSearchTerm('');
                          const input = document.querySelector('input');
                          if(input) input.focus();
                        }}
                        className="absolute right-6 text-gray-500 hover:text-white z-10"
                      >
                        <X size={24} />
                      </button>
                  )}
              </div>

              {/* Autocomplete Dropdown */}
                <AnimatePresence>
                  {isSearchActive && (
                      <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.98 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full left-0 right-0 mt-4 bg-[#0A0A0A] border border-white/10 rounded-2xl overflow-hidden shadow-2xl z-[100] text-left ring-1 ring-white/10 max-h-[60vh] overflow-y-auto custom-scrollbar"
                      style={{ pointerEvents: 'auto' }}
                      >
                        {suggestions.length > 0 ? (
                          <div className="py-2">
                            <div className="px-6 py-3 text-[10px] font-bold uppercase tracking-widest text-gray-500 border-b border-white/5 sticky top-0 bg-[#0A0A0A] z-10">
                              Suggested Protocols
                            </div>
                            {suggestions.map(post => (
                              <Link 
                                key={post.id} 
                                to={`/article/${post.id}`}
                                className="flex items-center justify-between px-6 py-4 hover:bg-white/5 transition-colors group border-b border-white/5 last:border-0"
                              >
                                <div>
                                  <div className="font-bold text-white text-lg group-hover:text-emerald-400 transition-colors">
                                    {post.title}
                                  </div>
                                  <div className="text-xs text-gray-500 mt-1 flex items-center space-x-2">
                                    <span className="uppercase tracking-widest text-emerald-500/80">{post.category}</span>
                                    <span>•</span>
                                    <span>{new Date(post.date).toLocaleDateString()}</span>
                                  </div>
                                </div>
                                <ArrowUpRight size={18} className="text-gray-600 group-hover:text-emerald-400 transition-colors" />
                              </Link>
                            ))}
                          </div>
                        ) : searchTerm ? (
                          <div className="p-8 text-center text-gray-500">
                            {loading ? (
                              <div className="flex items-center justify-center space-x-2">
                                <Loader2 className="animate-spin text-emerald-500" size={20} />
                                <span>Accessing Database...</span>
                              </div>
                            ) : (
                              <>
                                <p className="mb-2">No direct matches found for "{searchTerm}"</p>
                                <Link to="/research" className="text-emerald-400 text-sm hover:underline">Browse Full Library</Link>
                              </>
                            )}
                          </div>
                        ) : (
                           // Empty state / Recent or featured suggestions
                           <div className="p-6">
                              <div className="text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-4">Trending Now</div>
                              <div className="flex flex-wrap gap-2">
                                {['BPC-157', 'Weight Loss', 'Semaglutide', 'Recovery', 'Anti-Aging'].map(tag => (
                                  <button 
                                    key={tag}
                                    onClick={(e) => {
                                      e.preventDefault(); 
                                      setSearchTerm(tag);
                                      const input = document.querySelector('input');
                                      if(input) input.focus();
                                    }}
                                    className="px-3 py-1 bg-white/5 hover:bg-emerald-500/20 hover:text-emerald-400 border border-white/10 rounded-full text-xs font-medium transition-colors text-gray-300"
                                  >
                                    {tag}
                                  </button>
                                ))}
                              </div>
                           </div>
                        )}
                        <div className="bg-white/5 px-6 py-3 text-center sticky bottom-0 backdrop-blur-sm border-t border-white/5">
                          <Link to="/research" className="text-xs font-bold uppercase tracking-widest text-emerald-400 hover:text-white transition-colors">
                            View Full Library
                          </Link>
                        </div>
                      </motion.div>
                  )}
                </AnimatePresence>
          </motion.div>

        </div>
      </section>

      {/* Vendor Spotlight Section */}
      <section className="bg-[#0A0A0A] border-b border-white/10 relative z-20">
         <div className="container mx-auto px-6 py-8">
            <div className="bg-gradient-to-r from-emerald-900/10 to-transparent border border-emerald-500/20 rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden group">
               <div className="absolute inset-0 bg-emerald-500/5 group-hover:bg-emerald-500/10 transition-colors duration-500"></div>
               
               <div className="flex items-center gap-6 relative z-10">
                  <div className="hidden md:flex flex-col items-center justify-center w-16 h-16 bg-black border border-emerald-500/30 rounded-full shadow-lg">
                      <span className="text-emerald-500 font-bold text-xs">TOP</span>
                      <span className="text-white font-bold text-xs">RATED</span>
                  </div>
                  <div>
                      <div className="flex items-center gap-3 mb-1">
                          <h3 className="text-2xl font-bold text-white tracking-tight">Embody Peptides</h3>
                          <span className="bg-emerald-500 text-black text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-widest">Verified</span>
                      </div>
                      <div className="flex items-center space-x-1">
                          {[1,2,3,4,5].map(i => <Star key={i} size={16} className="text-emerald-400 fill-emerald-400" />)}
                          <span className="text-gray-400 text-xs ml-2 font-medium">Research Grade • 99.9% Purity</span>
                      </div>
                  </div>
               </div>

               <div className="flex flex-col md:flex-row items-center gap-6 relative z-10">
                  <div className="text-center md:text-right">
                      <p className="text-white font-bold text-lg">Save 20% <span className="font-normal text-gray-400 text-sm">on your first order</span></p>
                      <p className="text-emerald-400 text-xs uppercase tracking-widest font-bold">Use Code: SAVE20</p>
                  </div>
                  <a 
                    href="https://embodypeptides.com" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white text-black px-8 py-3 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-emerald-400 hover:scale-105 transition-all shadow-lg shadow-emerald-900/20"
                  >
                    Get Deal
                  </a>
               </div>
            </div>
         </div>
      </section>

      {/* Scrolling Ticker */}
      <div className="bg-emerald-500 text-black py-3 overflow-hidden whitespace-nowrap border-y border-emerald-600 relative z-20">
        <motion.div 
          animate={{ x: [0, -1000] }}
          transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
          className="flex items-center space-x-12 text-sm font-bold uppercase tracking-widest"
        >
          {Array(10).fill("Latest Research: BPC-157 Clinical Trials • TB-500 Mechanisms • GHK-Cu Skin Regeneration •").map((text, i) => (
            <span key={i}>{text}</span>
          ))}
        </motion.div>
      </div>

      {/* Mission Section */}
      <section className="py-32 bg-white text-black relative z-10">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <div className="md:w-1/2">
               <motion.div 
                 initial={{ opacity: 0, y: 50 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ duration: 0.6 }}
               >
                 <h2 className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-4">The Methodology</h2>
                 <h3 className="text-4xl md:text-6xl font-bold tracking-tight mb-8 leading-tight">
                   INTELLIGENT RECOVERY STARTS HERE.
                 </h3>
                 <p className="text-xl text-gray-600 leading-relaxed mb-8">
                   We strip away the bro-science and marketing fluff to deliver raw, analyzed clinical data on the compounds that are changing the face of modern medicine and performance.
                 </p>
                 <Link to="/research" className="inline-flex items-center text-sm font-bold uppercase tracking-widest hover:text-emerald-600 transition-colors border-b-2 border-black pb-1 hover:border-emerald-600">
                   Our Standards <ChevronRight size={16} />
                 </Link>
               </motion.div>
            </div>
            <div className="md:w-1/2 relative h-[600px] w-full">
               <motion.div style={{ y: y1 }} className="absolute top-0 right-0 w-3/4 h-3/4 bg-gray-200 overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" className="w-full h-full object-cover" alt="Peptide Vials" />
               </motion.div>
               <motion.div style={{ y: y2 }} className="absolute bottom-0 left-0 w-2/3 h-2/3 bg-black overflow-hidden border-4 border-white">
                  <img src="https://images.unsplash.com/photo-1552674605-db6ffd4facb5?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" className="w-full h-full object-cover opacity-80" alt="Athlete Recovery" />
                  <div className="absolute bottom-4 left-4 text-white">
                    <p className="text-xs font-bold uppercase tracking-widest">Fig 1.0</p>
                    <p className="text-xl font-bold">Cellular Repair</p>
                  </div>
               </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-32 bg-dark-bg text-white relative z-10">
        <div className="container mx-auto px-6">
          <div className="flex justify-between items-end mb-16">
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter">LATEST<br />FINDINGS</h2>
            <Link to="/research" className="hidden md:flex items-center text-sm font-bold uppercase tracking-widest hover:text-emerald-400 transition-colors">
              View All <ArrowRight size={16} className="ml-2" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {loading ? (
              [1, 2, 3].map(i => <div key={i} className="h-96 bg-white/5 animate-pulse rounded-sm"></div>)
            ) : (
              posts.slice(0, 9).map((post, i) => (
                <ArticleCard key={post.id} post={post} />
              ))
            )}
          </div>
          
          <div className="mt-16 text-center md:hidden">
            <Link to="/research" className="bg-white/10 text-white px-8 py-4 rounded-full text-xs font-bold uppercase tracking-widest">
              View All Research
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-emerald-500 text-black text-center relative overflow-hidden z-10">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="container mx-auto px-6 relative z-10">
          <h2 className="text-4xl md:text-7xl font-bold tracking-tighter mb-8">
            OPTIMIZE YOUR<br />BIOLOGY
          </h2>
          <p className="text-xl font-medium max-w-2xl mx-auto mb-10 opacity-80">
            Join 15,000+ researchers and biohackers receiving weekly protocols.
          </p>
          <div className="max-w-md mx-auto flex flex-col md:flex-row gap-4">
             <input 
               type="email" 
               placeholder="EMAIL ADDRESS" 
               className="flex-1 bg-black/10 border-b-2 border-black/20 px-4 py-3 placeholder:text-black/50 focus:outline-none focus:border-black transition-colors"
             />
             <button className="bg-black text-white px-8 py-4 font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-colors text-xs">
               Subscribe
             </button>
          </div>
        </div>
      </section>

      <ResearchAssistant contextContent="Welcome to PeptideExperts. We specialize in BPC-157, TB-500, GHK-Cu, Epitalon, and other bioregulators." />
    </div>
  );
};

export default Home;