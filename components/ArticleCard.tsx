import React from 'react';
import { Link } from 'react-router-dom';
import { Post } from '../types';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface ArticleCardProps {
  post: Post;
}

const ArticleCard: React.FC<ArticleCardProps> = ({ post }) => {
  // Strip HTML
  const stripHtml = (html: string) => {
    const tmp = document.createElement("DIV");
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || "";
  };

  const cleanTitle = stripHtml(post.title);
  const cleanExcerpt = stripHtml(post.excerpt).substring(0, 100) + "...";

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      whileHover={{ y: -10 }}
      transition={{ duration: 0.4 }}
    >
      <Link to={`/article/${post.id}`} className="group block h-full">
        <div className="relative aspect-[4/3] overflow-hidden bg-gray-800 mb-6">
          {post.imageUrl ? (
            <img 
              src={post.imageUrl} 
              alt={cleanTitle} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
            />
          ) : (
             <div className="w-full h-full bg-gray-900 flex items-center justify-center">
               <span className="text-gray-700 font-bold uppercase tracking-widest">No Image</span>
             </div>
          )}
          <div className="absolute top-4 right-4 bg-emerald-500 text-black text-[10px] font-bold uppercase px-3 py-1 tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
            Read Now
          </div>
        </div>
        
        <div className="flex flex-col">
          <div className="flex items-center justify-between mb-3 border-b border-white/10 pb-3">
             <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-400">
               {post.category || 'Research'}
             </span>
             <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500">
               {new Date(post.date).toLocaleDateString()}
             </span>
          </div>
          
          <h3 className="text-2xl font-bold text-white mb-3 leading-tight group-hover:text-emerald-400 transition-colors">
            {cleanTitle}
          </h3>
          
          <p className="text-gray-400 text-sm leading-relaxed mb-4 line-clamp-3">
            {cleanExcerpt}
          </p>

          <div className="mt-auto flex items-center text-xs font-bold uppercase tracking-widest text-white group-hover:text-emerald-400 transition-colors">
            Full Analysis <ArrowUpRight size={14} className="ml-1" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default ArticleCard;