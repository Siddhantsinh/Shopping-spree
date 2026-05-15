import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { fetchProducts } from '../api/products';
import { useCart } from '../store/useCart';
import { ArrowLeft, ShoppingBag, Award, ShieldCheck, Zap } from 'lucide-react';
import Footer from '../components/Footer';
import Tilt from 'react-parallax-tilt';

export default function ProductPage() {
  const { id } = useParams();
  const addItem = useCart(state => state.addItem);

  const { data: products = [], isLoading } = useQuery({
    queryKey: ['products'],
    queryFn: fetchProducts,
    staleTime: 5 * 60 * 1000,
  });

  const product = products.find(p => p.id === id);

  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center text-scholar-gold">Loading arsenal...</div>;
  }

  if (!product) {
    return <div className="min-h-screen flex items-center justify-center text-white">Product not found.</div>;
  }

  return (
    <div className="pt-24 min-h-screen flex flex-col bg-obsidian-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-1 w-full">
        <Link to="/" className="inline-flex items-center text-slate-400 hover:text-scholar-gold transition-colors mb-12 group">
          <ArrowLeft className="w-5 h-5 mr-2 transform group-hover:-translate-x-1 transition-transform" /> Back to Catalog
        </Link>

        <div className="flex flex-col lg:flex-row gap-16 items-center">
          {/* Product Image - Uniform 3D View */}
          <div className="w-full lg:w-1/2">
             <Tilt tiltMaxAngleX={5} tiltMaxAngleY={5} scale={1.02} transitionSpeed={2500} className="w-full relative glassmorphism rounded-[3rem] overflow-hidden shadow-2xl border border-glass-border">
                <div className="absolute inset-0 bg-gold-glow mix-blend-screen opacity-20 pointer-events-none"></div>
                {/* STRICT BLACK BACKGROUND for mix-blend-screen magic to erase white backgrounds from scraped photos */}
                <div className="relative aspect-square bg-black flex items-center justify-center p-12">
                   <img 
                     src={product.image} 
                     alt={product.name} 
                     className="w-full h-full object-contain filter grayscale contrast-125 sepia-[.1] hue-rotate-[10deg] opacity-90 mix-blend-screen drop-shadow-2xl transition-transform duration-1000 hover:scale-105"
                   />
                </div>
             </Tilt>
          </div>

          {/* Product Details */}
          <div className="w-full lg:w-1/2 space-y-8">
            <div>
              <p className="text-scholar-gold tracking-[0.2em] uppercase text-sm font-bold mb-3">{product.brand}</p>
              <h1 className="text-5xl font-headings font-bold text-white leading-tight mb-4">{product.name}</h1>
              <p className="text-slate-400 text-lg leading-relaxed">{product.description}</p>
            </div>

            <div className="p-6 glassmorphism border border-glass-border rounded-2xl flex items-center justify-between">
               <div>
                 <p className="text-slate-500 line-through text-lg">MSRP ${product.price_usd}</p>
                 <p className="text-4xl font-bold text-scholar-gold-bright">${product.student_price_usd}</p>
                 <p className="text-sm text-innovation-teal mt-1 flex items-center gap-1"><Zap className="w-4 h-4"/> Certified Wholesale Pricing</p>
               </div>
               <button 
                 onClick={() => addItem(product)}
                 className="bg-gradient-to-r from-scholar-gold to-scholar-gold-bright text-obsidian-dark px-8 py-4 rounded-xl font-bold text-lg hover:scale-105 transition-transform shadow-[0_0_30px_rgba(230,190,101,0.3)] flex items-center gap-2"
               >
                 <ShoppingBag className="w-6 h-6" /> Add to Vault
               </button>
            </div>

            <div className="grid grid-cols-2 gap-4">
               {product.awards?.map((award, i) => (
                 <div key={i} className="glass-premium p-4 rounded-xl border border-glass-border flex items-start gap-3">
                    <Award className="w-6 h-6 text-award-red" />
                    <div>
                      <h4 className="text-white font-bold">{award.name}</h4>
                      <p className="text-slate-400 text-sm">Winner {award.year}</p>
                    </div>
                 </div>
               ))}
               <div className="glass-premium p-4 rounded-xl border border-glass-border flex items-start gap-3">
                  <ShieldCheck className="w-6 h-6 text-innovation-teal" />
                  <div>
                    <h4 className="text-white font-bold">Verified Origin</h4>
                    <p className="text-slate-400 text-sm">Directly sourced dropship limit</p>
                  </div>
               </div>
            </div>

            <div className="border-t border-glass-border pt-8">
              <h4 className="text-white font-bold mb-4">Mastery Profile</h4>
              <div className="flex flex-wrap gap-2">
                 {product.best_for?.map((trait, i) => (
                   <span key={i} className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-slate-300 text-sm">
                     {trait}
                   </span>
                 ))}
                 <span className="px-4 py-2 bg-obsidian-light border border-scholar-gold/30 text-scholar-gold rounded-full text-sm font-bold">
                   {product.stock_status}
                 </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
