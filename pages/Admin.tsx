import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { getAllPosts, savePost, deletePost } from '../services/wordpressService';
import { generateArticle, setGeminiApiKey, getGeminiApiKey } from '../services/geminiService';
import { Post } from '../types';
import { Plus, Trash2, Edit, Save, Sparkles, LayoutDashboard, Key, BarChart3, Loader2, ArrowLeft, Check } from 'lucide-react';
import { Link } from 'react-router-dom';

const Admin: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [activeTab, setActiveTab] = useState<'list' | 'editor' | 'settings'>('list');
  const [apiKey, setApiKeyInput] = useState(getGeminiApiKey());
  
  // Editor State
  const [currentPost, setCurrentPost] = useState<Partial<Post>>({});
  const [topic, setTopic] = useState('');
  const [keyword, setKeyword] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationStep, setGenerationStep] = useState('');

  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = async () => {
    const data = await getAllPosts();
    setPosts(data);
  };

  const handleSaveSettings = () => {
    setGeminiApiKey(apiKey);
    alert('System Configured.');
  };

  const handleCreateNew = () => {
    setCurrentPost({
      id: Date.now().toString(),
      status: 'draft',
      content: '',
      title: '',
      seoScore: 0
    });
    setTopic('');
    setKeyword('');
    setActiveTab('editor');
  };

  const handleEdit = (post: Post) => {
    setCurrentPost(post);
    setTopic(''); 
    setActiveTab('editor');
  };

  const handleDelete = async (id: string) => {
    if (confirm('Confirm protocol deletion?')) {
      await deletePost(id);
      loadPosts();
    }
  };

  const handleGenerate = async () => {
    if (!topic || !keyword) {
      alert("Input parameters required.");
      return;
    }
    
    setIsGenerating(true);
    setGenerationStep('Initializing AI Core...');
    
    try {
      setGenerationStep('Scanning Research Index...');
      await new Promise(r => setTimeout(r, 800)); 
      
      setGenerationStep('Synthesizing Protocol...');
      const result = await generateArticle(topic, keyword);
      
      setGenerationStep('Optimizing Vectors...');
      await new Promise(r => setTimeout(r, 500));

      setCurrentPost(prev => ({
        ...prev,
        title: result.title,
        content: result.content,
        excerpt: result.excerpt,
        seoScore: result.seoScore,
        tags: result.tags,
        targetKeyword: keyword,
        date: new Date().toISOString(),
        author: 'AI Expert',
        category: 'Research',
        imageUrl: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=800&q=80' 
      }));
    } catch (error) {
      alert("Generation Failure. Verify API Link.");
    } finally {
      setIsGenerating(false);
      setGenerationStep('');
    }
  };

  const handleSavePost = async () => {
    if (currentPost.title && currentPost.id) {
      await savePost(currentPost as Post);
      await loadPosts();
      setActiveTab('list');
    }
  };

  return (
    <div className="min-h-screen bg-dark-bg text-white pt-24 pb-12">
      <div className="container mx-auto px-6 max-w-7xl">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 border-b border-white/10 pb-8">
          <div>
             <h1 className="text-4xl font-bold tracking-tighter uppercase mb-2">Command Center</h1>
             <p className="text-gray-500 text-sm font-mono">SYSTEM_STATUS: ONLINE</p>
          </div>
          
          <div className="flex space-x-4 mt-6 md:mt-0">
            {[
              { id: 'list', icon: LayoutDashboard, label: 'Protocols' },
              { id: 'settings', icon: Key, label: 'Configuration' }
            ].map(tab => (
              <button 
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-6 py-3 text-xs font-bold uppercase tracking-widest border transition-all ${
                  activeTab === tab.id 
                    ? 'bg-emerald-500 border-emerald-500 text-black' 
                    : 'bg-transparent border-white/20 text-white hover:border-white'
                }`}
              >
                <tab.icon size={14} className="inline mr-2 -mt-1" /> {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content Area */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[#0A0A0A] border border-white/10 min-h-[600px] relative"
        >
          {/* Decorative Corner */}
          <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-emerald-500"></div>

          {/* LIST VIEW */}
          {activeTab === 'list' && (
            <div className="p-8">
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-xl font-bold uppercase tracking-widest">Active Datasets</h2>
                <button 
                  onClick={handleCreateNew}
                  className="bg-white text-black px-6 py-3 text-xs font-bold uppercase tracking-widest hover:bg-emerald-400 transition-colors flex items-center"
                >
                  <Plus size={16} className="mr-2" /> Initialize New
                </button>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead className="text-xs text-gray-500 uppercase font-bold tracking-widest border-b border-white/10">
                    <tr>
                      <th className="p-4">Protocol Name</th>
                      <th className="p-4">Optimization</th>
                      <th className="p-4">Status</th>
                      <th className="p-4">Date Logged</th>
                      <th className="p-4 text-right">Controls</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 text-sm font-mono">
                    {posts.map(post => (
                      <tr key={post.id} className="hover:bg-white/5 transition-colors group">
                        <td className="p-4 font-bold text-white group-hover:text-emerald-400 transition-colors">{post.title}</td>
                        <td className="p-4">
                          <div className="flex items-center space-x-3">
                            <span className={`text-xs font-bold ${post.seoScore > 80 ? 'text-emerald-500' : 'text-yellow-500'}`}>{post.seoScore}%</span>
                            <div className="w-24 h-1 bg-white/10 rounded-full overflow-hidden">
                              <div 
                                className={`h-full ${post.seoScore > 80 ? 'bg-emerald-500' : 'bg-yellow-500'}`} 
                                style={{ width: `${post.seoScore}%` }}
                              ></div>
                            </div>
                          </div>
                        </td>
                        <td className="p-4">
                          <span className={`px-2 py-1 text-[10px] uppercase font-bold border ${post.status === 'published' ? 'border-emerald-500/50 text-emerald-500' : 'border-gray-700 text-gray-500'}`}>
                            {post.status}
                          </span>
                        </td>
                        <td className="p-4 text-gray-500">{new Date(post.date).toLocaleDateString()}</td>
                        <td className="p-4 text-right">
                          <button onClick={() => handleEdit(post)} className="p-2 text-white hover:text-emerald-400 transition-colors"><Edit size={16} /></button>
                          <button onClick={() => handleDelete(post.id)} className="p-2 text-white hover:text-red-500 transition-colors"><Trash2 size={16} /></button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* SETTINGS VIEW */}
          {activeTab === 'settings' && (
            <div className="p-12 max-w-2xl mx-auto">
              <h2 className="text-xl font-bold uppercase tracking-widest mb-8 border-b border-white/10 pb-4">System Configuration</h2>
              <div className="space-y-6">
                <div>
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-widest block mb-3">AI Interface Key (Gemini disabled - local stub)</label>
                  <input 
                    type="password" 
                    value={apiKey}
                    onChange={(e) => setApiKeyInput(e.target.value)}
                    className="w-full bg-black border border-white/20 p-4 text-white focus:border-emerald-500 focus:outline-none transition-colors font-mono"
                    placeholder="ENTER_API_KEY_SEQUENCE"
                  />
                </div>
                <button 
                  onClick={handleSaveSettings}
                  className="bg-emerald-500 text-black px-8 py-4 text-xs font-bold uppercase tracking-widest hover:bg-emerald-400 w-full"
                >
                  Save Configuration
                </button>
              </div>
            </div>
          )}

          {/* EDITOR VIEW */}
          {activeTab === 'editor' && (
            <div className="flex h-[800px]">
              {/* Left Panel: Inputs */}
              <div className="w-1/3 border-r border-white/10 bg-black/50 p-8 overflow-y-auto">
                <button onClick={() => setActiveTab('list')} className="text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-white mb-8 flex items-center">
                  <ArrowLeft size={12} className="mr-2" /> Back to Dashboard
                </button>

                <div className="mb-12">
                  <h3 className="text-sm font-bold text-emerald-400 uppercase tracking-widest mb-6 flex items-center">
                    <Sparkles size={14} className="mr-2" /> Generator Core
                  </h3>
                  <div className="space-y-6">
                    <div>
                      <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Target Subject</label>
                      <input 
                        className="w-full bg-transparent border-b border-white/20 py-2 text-sm text-white focus:border-emerald-500 outline-none transition-colors mt-1 font-mono" 
                        placeholder="e.g. BPC-157 Mechanisms"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Keyword Vector</label>
                      <input 
                        className="w-full bg-transparent border-b border-white/20 py-2 text-sm text-white focus:border-emerald-500 outline-none transition-colors mt-1 font-mono" 
                        placeholder="e.g. peptide recovery"
                        value={keyword}
                        onChange={(e) => setKeyword(e.target.value)}
                      />
                    </div>
                    <button 
                      onClick={handleGenerate}
                      disabled={isGenerating}
                      className="w-full bg-white text-black py-4 text-xs font-bold uppercase tracking-widest hover:bg-emerald-400 transition-all disabled:opacity-50 disabled:cursor-not-allowed mt-4 relative overflow-hidden group"
                    >
                      {isGenerating ? (
                        <span className="flex items-center justify-center">
                          <Loader2 size={14} className="animate-spin mr-2" /> {generationStep}
                        </span>
                      ) : (
                        "Execute Generation"
                      )}
                      <div className="absolute bottom-0 left-0 h-1 bg-emerald-500 w-0 group-hover:w-full transition-all duration-300"></div>
                    </button>
                  </div>
                </div>

                <div className="border-t border-white/10 pt-8">
                  <h3 className="text-sm font-bold text-blue-400 uppercase tracking-widest mb-6 flex items-center">
                    <BarChart3 size={14} className="mr-2" /> Optimization Metrics
                  </h3>
                  <div className="bg-white/5 p-6 border border-white/10">
                    <div className="flex justify-between items-end mb-4">
                       <span className="text-xs text-gray-400 uppercase tracking-widest">Score</span>
                       <span className="font-bold text-3xl text-white">{currentPost.seoScore || 0}</span>
                    </div>
                    <div className="w-full bg-white/10 h-1 mb-6">
                       <div className="bg-emerald-500 h-1 transition-all duration-1000" style={{ width: `${currentPost.seoScore || 0}%` }}></div>
                    </div>
                    <div className="space-y-3 font-mono text-xs">
                      <div className="flex items-center text-gray-400">
                        <Check size={10} className={`mr-2 ${currentPost.title ? 'text-emerald-500' : 'text-gray-700'}`} />
                        H1 Title Tag
                      </div>
                      <div className="flex items-center text-gray-400">
                         <Check size={10} className={`mr-2 ${currentPost.content && currentPost.content.length > 500 ? 'text-emerald-500' : 'text-gray-700'}`} />
                         Content Volume ({currentPost.content?.length || 0})
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Panel: Preview/Edit */}
              <div className="w-2/3 p-12 overflow-y-auto bg-[#0F0F0F] relative">
                 <div className="flex justify-between items-center mb-8 sticky top-0 bg-[#0F0F0F]/90 backdrop-blur-md pb-4 z-10 border-b border-white/5">
                   <h2 className="text-xs font-bold text-gray-500 uppercase tracking-widest">Visual Preview</h2>
                   <button 
                     onClick={handleSavePost}
                     className="bg-emerald-500 text-black px-6 py-2 text-xs font-bold uppercase tracking-widest hover:bg-emerald-400 flex items-center"
                   >
                     <Save size={14} className="mr-2" /> Publish
                   </button>
                 </div>

                 {currentPost.title ? (
                   <div className="max-w-2xl mx-auto">
                     <h1 className="text-4xl font-bold text-white mb-8 tracking-tighter">{currentPost.title}</h1>
                     <div 
                       className="prose prose-invert prose-lg max-w-none 
                         prose-headings:font-bold prose-headings:tracking-tight 
                         prose-p:text-gray-300 prose-p:leading-loose
                         prose-a:text-emerald-400 prose-blockquote:border-l-2 prose-blockquote:border-emerald-500 prose-blockquote:pl-6 prose-blockquote:italic"
                       contentEditable
                       suppressContentEditableWarning
                       onBlur={(e) => setCurrentPost({...currentPost, content: e.currentTarget.innerHTML})}
                       dangerouslySetInnerHTML={{ __html: currentPost.content || '' }} 
                     />
                   </div>
                 ) : (
                   <div className="h-full flex flex-col items-center justify-center text-gray-700">
                     <div className="w-16 h-16 border border-gray-700 rounded-full flex items-center justify-center mb-4">
                        <Sparkles size={24} />
                     </div>
                     <p className="font-mono text-xs uppercase tracking-widest">Awaiting Generator Input</p>
                   </div>
                 )}
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Admin;