import React, { useState, useRef, useEffect } from 'react';
import { generateResearchResponse } from '../services/geminiService';
import { MessageSquare, X, Send, Sparkles, Loader2, Minimize2 } from 'lucide-react';
import { ChatMessage } from '../types';

interface ResearchAssistantProps {
  contextContent: string;
}

const ResearchAssistant: React.FC<ResearchAssistantProps> = ({ contextContent }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: 'Hello. I am the PeptideExperts Research Assistant. You can ask me questions about this article or peptides in general.' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    const response = await generateResearchResponse(userMsg, contextContent);
    
    setMessages(prev => [...prev, { role: 'model', text: response }]);
    setIsLoading(false);
  };

  if (!isOpen) {
    return (
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 bg-slate-900 text-white p-4 rounded-full shadow-2xl hover:bg-slate-800 transition-all hover:scale-105 z-50 flex items-center space-x-2 border border-slate-700"
      >
        <Sparkles size={24} className="text-emerald-400" />
        <span className="font-semibold pr-2">Ask AI Expert</span>
      </button>
    );
  }

  if (isMinimized) {
    return (
      <div className="fixed bottom-6 right-6 w-72 bg-white rounded-lg shadow-2xl z-50 border border-slate-200 overflow-hidden">
        <div 
          className="bg-slate-900 text-white p-4 flex justify-between items-center cursor-pointer"
          onClick={() => setIsMinimized(false)}
        >
          <div className="flex items-center space-x-2">
            <Sparkles size={18} className="text-emerald-400" />
            <span className="font-bold text-sm">Research Assistant</span>
          </div>
          <button onClick={(e) => { e.stopPropagation(); setIsOpen(false); }}>
            <X size={18} />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 w-96 h-[600px] max-h-[80vh] bg-white rounded-xl shadow-2xl z-50 flex flex-col border border-slate-200 overflow-hidden font-sans">
      {/* Header */}
      <div className="bg-slate-900 text-white p-4 flex justify-between items-center shadow-md shrink-0">
        <div className="flex items-center space-x-2">
          <div className="bg-emerald-500/20 p-1.5 rounded-lg">
            <Sparkles size={18} className="text-emerald-400" />
          </div>
          <div>
            <h3 className="font-bold text-sm">Research Assistant</h3>
            <p className="text-[10px] text-slate-400">AI Assistant (local stub)</p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <button 
            onClick={() => setIsMinimized(true)} 
            className="text-slate-400 hover:text-white transition-colors"
          >
            <Minimize2 size={18} />
          </button>
          <button 
            onClick={() => setIsOpen(false)} 
            className="text-slate-400 hover:text-white transition-colors"
          >
            <X size={18} />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-grow overflow-y-auto p-4 space-y-4 bg-slate-50">
        {messages.map((msg, idx) => (
          <div 
            key={idx} 
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div 
              className={`max-w-[85%] rounded-2xl p-3 text-sm leading-relaxed ${
                msg.role === 'user' 
                  ? 'bg-science-600 text-white rounded-br-none' 
                  : 'bg-white text-slate-800 border border-slate-200 rounded-bl-none shadow-sm'
              }`}
            >
              <div dangerouslySetInnerHTML={{ __html: msg.text.replace(/\n/g, '<br/>') }} />
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
             <div className="bg-white text-slate-800 border border-slate-200 rounded-2xl rounded-bl-none shadow-sm p-4 flex items-center space-x-2">
                <Loader2 size={16} className="animate-spin text-emerald-500" />
                <span className="text-xs text-slate-500">Analyzing research data...</span>
             </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 bg-white border-t border-slate-100 shrink-0">
        <div className="relative">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask about dosage, mechanisms..."
            className="w-full pl-4 pr-12 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-science-500 focus:border-transparent text-sm transition-all text-slate-900 placeholder:text-slate-400"
          />
          <button 
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-slate-900 text-white rounded-lg hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Send size={16} />
          </button>
        </div>
        <div className="text-center mt-2">
           <span className="text-[10px] text-slate-400">AI responses may vary. Not medical advice.</span>
        </div>
      </div>
    </div>
  );
};

export default ResearchAssistant;