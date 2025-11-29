import React, { useEffect, useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Search, X, ArrowUpRight, Filter, ChevronDown } from 'lucide-react';
import { getAllPosts } from '../services/wordpressService';
import { Post } from '../types';
import ArticleCard from '../components/ArticleCard';

const CATEGORY_MAP: Record<string, string> = {
  "Metabolic": "Weight Loss & Metabolism",
  "Recovery": "Injury Repair & Recovery",
  "Anti-Aging": "Longevity & Anti-Aging",
  "Hormonal": "Hormonal Optimization",
  "Lifestyle": "Performance & Lifestyle"
};

const Research: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      const data = await getAllPosts();
      setPosts(data);
      setLoading(false);
    };
    loadData();
  }, []);

  // Filter logic for search
  const filteredPosts = useMemo(() => {
    if (!searchTerm) return posts;
    const lower = searchTerm.toLowerCase();
    return posts.filter(p => 
      p.title.toLowerCase().includes(lower) || 
      p.tags.some(t => t.toLowerCase().includes(lower)) ||
      p.category.toLowerCase().includes(lower)
    );
  }, [posts, searchTerm]);

  // Autocomplete Suggestions (top 5 matches)
  const suggestions = useMemo(() => {
    if (!searchTerm || filteredPosts.length === 0) return [];
    return filteredPosts.slice(0, 5);
  }, [filteredPosts, searchTerm]);

  // Group posts by category for default view
  const groupedPosts = useMemo(() => {
    const groups: Record<string, Post[]> = {};
    posts.forEach(post => {
      const displayCat = CATEGORY_MAP[post.category] || post.category;
      if (!groups[displayCat]) groups[displayCat] = [];
      groups[displayCat].push(post);
    });
    return groups;
  }, [posts]);

  // Define section order
  const sectionOrder = [
    "Weight Loss & Metabolism",
    "Injury Repair & Recovery",
    "Longevity & Anti-Aging",
    "Hormonal Optimization",
    "Performance & Lifestyle"
  ];

  return (
    <div className="bg-dark-bg min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-6">
        
        {/* Search Header */}
        <div className="max-w-4xl mx-auto mb-20 text-center relative z-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-white mb-6">
              RESEARCH<br/><span className="text-emerald-500">LIBRARY</span>
            </h1>
            <p className="text-gray-400 mb-10 max-w-xl mx-auto">
              Search our database of clinical protocols, mechanism analysis, and peptide profiles.
            </p>
          </motion.div>

          <div className="relative group">
            <div className="relative flex items-center">
              <Search className="absolute left-6 text-gray-500 group-focus-within:text-emerald-400 transition-colors" size={20} />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search compounds (e.g., 'Semaglutide', 'Repair')..."
                className="w-full bg-[#0A0A0A] border border-white/10 rounded-full py-5 pl-16 pr-6 text-white placeholder:text-gray-600 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/50 transition-all shadow-2xl"
              />
              {searchTerm && (
                <button 
                  onClick={() => setSearchTerm('')}
                  className="absolute right-6 text-gray-500 hover:text-white"
                >
                  <X size={20} />
                </button>
              )}
            </div>

            {/* Autocomplete Dropdown */}
            <AnimatePresence>
              {searchTerm && suggestions.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute top-full left-0 right-0 mt-2 bg-[#0A0A0A] border border-white/10 rounded-2xl overflow-hidden shadow-2xl z-30"
                >
                  <div className="p-2">
                    <div className="px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-gray-500">Suggested Articles</div>
                    {suggestions.map(post => (
                      <Link 
                        key={post.id} 
                        to={`/article/${post.id}`}
                        className="flex items-center justify-between p-4 hover:bg-white/5 rounded-lg transition-colors group/item"
                      >
                        <div className="text-left">
                          <div className="font-bold text-white group-hover/item:text-emerald-400 transition-colors">{post.title}</div>
                          <div className="text-xs text-gray-500">{post.category} • {new Date(post.date).toLocaleDateString()}</div>
                        </div>
                        <ArrowUpRight size={16} className="text-gray-600 group-hover/item:text-emerald-400" />
                      </Link>
                    ))}
                    {filteredPosts.length > 5 && (
                      <div className="px-4 py-3 text-center border-t border-white/10 text-xs text-gray-500">
                        Showing top 5 of {filteredPosts.length} results
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Content Area */}
        {searchTerm ? (
          // Search Results View
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/10">
              <h2 className="text-xl font-bold text-white uppercase tracking-widest">
                Search Results <span className="text-gray-500 ml-2">({filteredPosts.length})</span>
              </h2>
            </div>
            
            {filteredPosts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredPosts.map(post => (
                  <ArticleCard key={post.id} post={post} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <p className="text-gray-500 text-lg">No protocols found matching your criteria.</p>
                <button 
                  onClick={() => setSearchTerm('')} 
                  className="mt-4 text-emerald-400 hover:text-emerald-300 underline underline-offset-4"
                >
                  Clear Search
                </button>
              </div>
            )}
          </motion.div>
        ) : (
          // Categorized View
          <div className="space-y-32">
            {sectionOrder.map((category) => {
              const categoryPosts = groupedPosts[category];
              if (!categoryPosts || categoryPosts.length === 0) return null;

              return (
                <section key={category}>
                  <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 border-b border-white/10 pb-6">
                    <div>
                       <div className="flex items-center space-x-2 text-emerald-500 mb-2">
                         <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                         <span className="text-xs font-bold uppercase tracking-widest">Collection</span>
                       </div>
                       <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight">{category}</h2>
                    </div>
                    <div className="hidden md:block text-gray-500 text-sm font-mono mt-4 md:mt-0">
                      {categoryPosts.length} PROTOCOLS AVAILABLE
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {categoryPosts.map(post => (
                      <ArticleCard key={post.id} post={post} />
                    ))}
                  </div>
                </section>
              );
            })}
            
            {/* Catch-all for uncategorized or other categories */}
            {Object.keys(groupedPosts).filter(cat => !sectionOrder.includes(cat)).map(category => (
               <section key={category}>
                  <div className="flex items-end justify-between mb-12 border-b border-white/10 pb-6">
                    <h2 className="text-3xl font-bold text-white tracking-tight">{category}</h2>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {groupedPosts[category].map(post => (
                      <ArticleCard key={post.id} post={post} />
                    ))}
                  </div>
               </section>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Research;