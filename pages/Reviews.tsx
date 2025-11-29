import React from 'react';
import { Star, Check, X, Shield } from 'lucide-react';

const Reviews: React.FC = () => {
  const reviews = [
    {
      id: 1,
      product: "Embody Peptides",
      rating: 4.95,
      pros: ["Industry-Leading Purity (>99.5%)", "3rd Party COAs on Every Batch", "Same-Day US Shipping", "Cryptocurrency Accepted"],
      cons: ["Strictly for Laboratory Research", "High demand items sell out fast"],
      verdict: "The new market leader. Unmatched purity analysis and shipping speed make them our top recommendation for serious researchers in 2024.",
      url: "https://embodypeptides.com"
    },
    {
      id: 2,
      product: "Peptide Sciences",
      rating: 4.8,
      pros: ["High Purity (99%+)", "Longstanding Reputation", "Third-party Tested"],
      cons: ["Premium Pricing", "Slower Support Response"],
      verdict: "The gold standard veteran in the space, providing consistent quality at a premium price point.",
      url: "https://www.peptidesciences.com"
    },
    {
      id: 3,
      product: "Limitless Life Nootropics",
      rating: 4.6,
      pros: ["Good solubility", "Verified HPLC", "Unique Compounds"],
      cons: ["Stock shortages occasional", "Niche selection"],
      verdict: "A reliable vendor for specialized tissue regeneration research projects.",
      url: "https://limitlesslifenootropics.com"
    }
  ];

  return (
    <div className="bg-dark-bg min-h-screen pt-32 pb-20 text-white">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto mb-16 text-center">
          <div className="inline-flex items-center space-x-2 border border-emerald-500/30 px-3 py-1 rounded-full text-emerald-400 text-xs font-bold uppercase tracking-widest mb-6">
             <Shield size={12} />
             <span>Verified Vendors Only</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">VENDOR<br />INTELLIGENCE</h1>
          <p className="text-xl text-gray-400">
            Independent HPLC analysis of purity, solubility, and service.
          </p>
        </div>

        <div className="grid gap-8 max-w-5xl mx-auto">
          {reviews.map((review, index) => (
            <div key={review.id} className="bg-[#0A0A0A] border border-white/10 p-8 md:p-12 flex flex-col md:flex-row gap-12 group hover:border-emerald-500/50 transition-colors duration-500 relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-white/5 text-[100px] font-bold text-white/5 leading-none -mr-4 -mt-4 select-none pointer-events-none">
                #{index + 1}
              </div>
              
              <div className="flex-1 relative z-10">
                <div className="flex items-start justify-between mb-6">
                   <h2 className="text-3xl font-bold tracking-tight group-hover:text-emerald-400 transition-colors">
                     <span className="text-emerald-500 mr-3">#{index + 1}</span> {review.product}
                   </h2>
                   <div className="flex items-center bg-white/5 border border-white/10 px-4 py-2 shrink-0 ml-4">
                      <Star size={16} className="text-emerald-500 fill-current mr-2" />
                      <span className="font-mono font-bold text-lg">{review.rating}</span>
                   </div>
                </div>
                <p className="text-gray-300 mb-8 italic text-lg leading-relaxed border-l-2 border-emerald-500 pl-6">"{review.verdict}"</p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <h4 className="font-bold text-white mb-4 flex items-center text-xs uppercase tracking-widest border-b border-white/10 pb-2">
                      Advantages
                    </h4>
                    <ul className="space-y-3">
                      {review.pros.map((pro, i) => (
                        <li key={i} className="flex items-center text-sm text-gray-400">
                          <Check size={14} className="text-emerald-500 mr-3 shrink-0" /> {pro}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-bold text-white mb-4 flex items-center text-xs uppercase tracking-widest border-b border-white/10 pb-2">
                      Drawbacks
                    </h4>
                     <ul className="space-y-3">
                      {review.cons.map((con, i) => (
                        <li key={i} className="flex items-center text-sm text-gray-400">
                          <X size={14} className="text-red-500 mr-3 shrink-0" /> {con}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col justify-center items-center md:w-56 border-t md:border-t-0 md:border-l border-white/10 pt-8 md:pt-0 md:pl-8 relative z-10">
                 <button className="w-full bg-white text-black font-bold py-4 text-xs uppercase tracking-widest hover:bg-emerald-400 transition-colors mb-4">
                   Full Report
                 </button>
                 <a 
                   href={review.url} 
                   target="_blank" 
                   rel="noopener noreferrer" 
                   className="w-full border border-white/20 text-white font-bold py-4 text-xs uppercase tracking-widest hover:bg-white hover:text-black transition-colors flex items-center justify-center"
                 >
                   Visit Site
                 </a>
                 <span className="text-[10px] text-gray-600 mt-4 uppercase tracking-widest">Last Verified: Oct 2023</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Reviews;