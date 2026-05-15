import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { fetchProducts } from '../api/products.js';
import { useCart } from '../store/useCart';
import { useFavorites } from '../store/useFavorites';
import { ShoppingBag, Search, Heart } from 'lucide-react';
import clsx from 'clsx';
import { Link } from 'react-router-dom';

// FakeStoreAPI categories: men's clothing, women's clothing, electronics, jewelery
// Mapped → Clothing, Appliances, Accessories (Footwear/Stationery removed — no source data)
const categories = ["All", "Clothing", "Appliances", "Accessories"];

export default function AwardWinnersGrid() {
  const [activeTab, setActiveTab] = useState("All");
  const [search, setSearch] = useState("");
  const addItem = useCart(state => state.addItem);
  const { isFavorite, toggleFavorite } = useFavorites();

  const { data: products = [], isLoading } = useQuery({
    queryKey: ['products'],
    queryFn: fetchProducts,
    staleTime: 5 * 60 * 1000,
  });

  const filtered = products.filter(p => {
    const matchCat = activeTab === "All" || p.category === activeTab;
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.brand.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <section id="catalog" className="py-24 bg-transparent relative flex-1 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-white/10 pb-12">
            <div>
              <h2 className="text-[10vw] md:text-[8vw] font-black leading-[0.8] mb-6 uppercase tracking-tighter">
                OMNI<br/><span className="text-gradient-neon">CATALOG.</span>
              </h2>
              <p className="text-xl text-gray-400 font-sans max-w-xl">Curated, high-fidelity dropship imports.</p>
            </div>
            
            <div className="relative w-full md:w-72">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/50 w-5 h-5 pointer-events-none" />
              <input 
                type="text" 
                placeholder="Search database..." 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-none bg-transparent border-b border-white/20 text-white focus:outline-none focus:border-white transition-all font-sans tracking-wide"
              />
            </div>
          </div>
        </motion.div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-16 max-w-4xl">
          {categories.map(cat => (
            <button 
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={clsx(
                "px-6 py-3 rounded-full text-xs tracking-[0.2em] uppercase font-bold transition-all duration-300 backdrop-blur-sm cursor-hover", 
                activeTab === cat 
                   ? "bg-white text-black drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]" 
                   : "bg-[#101116] text-[#e2e2e2]/60 border border-white/5 hover:bg-white/10 hover:text-white"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry Grid */}
        <div className="masonry-grid">
          <AnimatePresence>
            {filtered.map(product => (
              <motion.div 
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                key={product.id}
                className="relative group inline-block w-full"
              >
                <Link to={`/product/${product.id}`} className="block h-full cursor-hover">
                  <div className="relative bg-[#05050f] border border-white/10 hover:border-white/30 transition-all duration-500 h-full flex flex-col transform-gpu overflow-hidden">
                    
                    <div className="absolute inset-0 bg-[#00C9FF] mix-blend-screen opacity-0 group-hover:opacity-10 pointer-events-none transition-opacity duration-700 z-10"></div>
              
                    <div className="relative aspect-square bg-[#101116] flex items-center justify-center p-8 transition-colors duration-500 overflow-hidden z-0">
                       <img 
                         src={product.image} 
                         alt={product.name} 
                         className="w-full h-full object-contain filter grayscale contrast-[1.2] sepia-[0] opacity-80 mix-blend-screen drop-shadow-2xl transition-all duration-[1s] group-hover:scale-110 group-hover:grayscale-0 group-hover:opacity-100"
                       />
                       {/* Brutalist Brand Tag Overlay */}
                       <div className="absolute top-4 left-4 -rotate-90 origin-top-left translate-y-full text-[#ff0f7b] font-bold text-[10px] tracking-[0.3em] font-mono mix-blend-screen opacity-70">
                         {product.brand}
                       </div>
                    </div>

                    <div className="p-6 border-t border-white/5 bg-[#05050f]/80 backdrop-blur-md relative z-20 transition-colors duration-300">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-xl font-black font-headings text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-[#ff0f7b] group-hover:to-[#f89b29] transition-all line-clamp-1">{product.name}</h3>
                      </div>
                      
                      <p className="text-sm font-sans tracking-tight text-white/50 mb-6 line-clamp-2 h-10">{product.description}</p>
                      
                      <div className="flex items-center justify-between">
                         <div className="flex flex-col">
                           <span className="text-[10px] uppercase text-white/40 tracking-widest">Wholesale</span>
                           <span className="text-2xl font-black font-headings text-white">${product.student_price_usd}</span>
                         </div>
                         <div className="flex items-center gap-2">
                           <button 
                             onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleFavorite(product); }}
                             className={clsx(
                               "w-11 h-11 rounded-full flex items-center justify-center transition-all duration-300 cursor-hover border",
                               isFavorite(product.id)
                                 ? "bg-[#ff0f7b]/10 border-[#ff0f7b]/50 text-[#ff0f7b]"
                                 : "bg-white/5 border-white/10 text-white/40 hover:text-[#ff0f7b] hover:border-[#ff0f7b]/30"
                             )}
                           >
                             <Heart className={clsx("w-4 h-4", isFavorite(product.id) && "fill-current")} />
                           </button>
                           <button 
                             onClick={(e) => { e.preventDefault(); e.stopPropagation(); addItem(product); }}
                             className="bg-white/5 hover:bg-white text-white hover:text-black w-11 h-11 rounded-full flex items-center justify-center transition-all duration-300 cursor-hover border border-white/20"
                           >
                             <ShoppingBag className="w-4 h-4" />
                           </button>
                         </div>
                      </div>
                    </div>

                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        
        {filtered.length === 0 && !isLoading && (
           <div className="text-center py-20 text-gray-500 font-sans tracking-widest uppercase text-xs">
             No products found matching constraint
           </div>
        )}
      </div>
    </section>
  );
}
