import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { getPostById } from '../services/wordpressService';
import { Post } from '../types';
import ResearchAssistant from '../components/ResearchAssistant';
import { Calendar, User, ArrowLeft, CheckCircle } from 'lucide-react';

const SinglePost: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [post, setPost] = useState<Post | undefined>(undefined);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPost = async () => {
      if (!id) return;
      setLoading(true);
      const data = await getPostById(id);
      setPost(data);
      setLoading(false);
    };
    loadPost();
    window.scrollTo(0, 0);
  }, [id]);

  if (loading) {
    return (
      <div className="container mx-auto px-6 py-32 flex flex-col items-center justify-center min-h-screen bg-dark-bg">
        <div className="w-16 h-16 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin mb-4"></div>
        <div className="text-white font-mono text-xs uppercase tracking-widest">Loading Protocol...</div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="container mx-auto px-4 py-40 text-center bg-dark-bg min-h-screen text-white">
        <h2 className="text-3xl font-bold mb-4">Data Not Found</h2>
        <Link to="/" className="text-emerald-400 uppercase tracking-widest text-xs font-bold border-b border-emerald-400 pb-1">Return to Base</Link>
      </div>
    );
  }

  const plainTextContent = post.content.replace(/<[^>]+>/g, '');

  return (
    <div className="bg-dark-bg min-h-screen text-white pt-24">
      <div className="container mx-auto px-6 lg:px-8 py-12">
        <Link to="/" className="inline-flex items-center text-gray-500 hover:text-emerald-400 text-xs font-bold uppercase tracking-widest mb-12 transition-colors">
          <ArrowLeft size={14} className="mr-2" /> Back to Research
        </Link>
        
        <article className="max-w-5xl mx-auto">
          <header className="mb-16">
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="flex items-center space-x-4 text-xs font-bold uppercase tracking-widest text-emerald-400 mb-6"
            >
              <span>{post.category}</span>
              <span className="w-1 h-1 bg-gray-600 rounded-full"></span>
              <span className="text-gray-500">{new Date(post.date).toLocaleDateString()}</span>
            </motion.div>

            <motion.h1 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-7xl font-bold tracking-tighter text-white leading-[0.95] mb-12"
            >
              {post.title}
            </motion.h1>

            {post.imageUrl && (
              <motion.div 
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="relative aspect-video w-full overflow-hidden mb-16"
              >
                <img 
                  src={post.imageUrl} 
                  alt={post.title} 
                  className="w-full h-full object-cover"
                />
              </motion.div>
            )}
          </header>

          <div className="flex flex-col lg:flex-row gap-16">
             {/* Sticky Sidebar */}
             <div className="lg:w-64 hidden lg:block flex-shrink-0">
               <div className="sticky top-32 space-y-8">
                 <div className="border-t border-white/10 pt-4">
                    <h3 className="font-bold text-gray-500 mb-4 text-[10px] uppercase tracking-widest">Author</h3>
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center">
                        <User size={14} className="text-white" />
                      </div>
                      <div>
                        <p className="font-bold text-sm text-white">{post.author}</p>
                      </div>
                    </div>
                 </div>
                 
                 {post.seoScore > 0 && (
                   <div className="border-t border-white/10 pt-4">
                     <div className="flex items-center justify-between mb-2">
                       <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Confidence Score</span>
                       <span className="text-emerald-400 font-bold font-mono text-sm">{post.seoScore}%</span>
                     </div>
                     <div className="w-full bg-gray-800 h-1">
                       <div className="bg-emerald-500 h-1" style={{ width: `${post.seoScore}%` }}></div>
                     </div>
                     <div className="mt-2 flex items-center text-[10px] uppercase font-bold tracking-widest text-emerald-500">
                       <CheckCircle size={12} className="mr-1" /> AI Verified
                     </div>
                   </div>
                 )}
               </div>
             </div>

             {/* Content */}
             <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               transition={{ delay: 0.3 }}
               className="lg:flex-1"
             >
               <div 
                  className="prose prose-invert prose-lg max-w-none 
                    prose-headings:font-bold prose-headings:tracking-tight prose-headings:text-white 
                    prose-p:text-gray-300 prose-p:leading-loose
                    prose-strong:text-white prose-strong:font-bold
                    prose-a:text-emerald-400 prose-a:no-underline hover:prose-a:text-emerald-300 hover:prose-a:underline
                    prose-img:rounded-none prose-img:border prose-img:border-white/10
                    prose-blockquote:border-l-2 prose-blockquote:border-emerald-500 prose-blockquote:bg-white/5 prose-blockquote:py-6 prose-blockquote:px-8 prose-blockquote:not-italic prose-blockquote:text-xl prose-blockquote:font-serif prose-blockquote:text-white"
                  dangerouslySetInnerHTML={{ __html: post.content }} 
               />
               
               {/* Tags */}
               <div className="mt-16 flex flex-wrap gap-3 border-t border-white/10 pt-8">
                 {post.tags.map((tag, i) => (
                   <span key={i} className="border border-white/20 text-gray-400 px-4 py-2 text-xs font-bold uppercase tracking-widest hover:border-emerald-500 hover:text-emerald-500 transition-colors cursor-pointer">#{tag}</span>
                 ))}
               </div>
             </motion.div>
          </div>
        </article>
      </div>

      <ResearchAssistant contextContent={plainTextContent} />
    </div>
  );
};

export default SinglePost;