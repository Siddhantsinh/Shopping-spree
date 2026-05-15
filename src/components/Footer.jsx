import { PenTool } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-transparent text-white pt-20 pb-10 border-t border-glass-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <PenTool className="h-8 w-8 text-scholar-gold" />
              <span className="font-headings font-bold text-2xl tracking-wide">Omni<span className="text-gradient-gold">Market</span></span>
            </div>
            <p className="text-slate-400 font-sans max-w-sm mb-8">
              Premium marketplace showcasing globally award-winning products with zero operational costs. Clothing, Appliances, and Lifestyle gear.
            </p>
            <div className="flex space-x-4">
              <span className="glass-premium px-4 py-2 rounded-lg font-serif font-bold text-sm text-scholar-gold border border-glass-border">ISOT</span>
              <span className="glass-premium px-4 py-2 rounded-lg font-serif font-bold text-sm text-award-red border border-glass-border">RED DOT</span>
              <span className="glass-premium px-4 py-2 rounded-lg font-serif font-bold text-sm text-innovation-teal border border-glass-border">iF DESIGN</span>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold text-lg mb-6">Explore</h4>
            <ul className="space-y-4 text-slate-400">
              <li><a href="/#catalog" className="hover:text-scholar-gold transition-colors">All Awards</a></li>
              <li><a href="/#catalog" className="hover:text-scholar-gold transition-colors">Clothing & Apparel</a></li>
              <li><a href="/#catalog" className="hover:text-scholar-gold transition-colors">Appliances</a></li>
              <li><a href="/#perks" className="hover:text-scholar-gold transition-colors">Member Discounts</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-lg mb-6">Support</h4>
            <ul className="space-y-4 text-slate-400">
              <li><Link to="/policy/shipping" className="hover:text-white transition-colors">Shipping Policy</Link></li>
              <li><Link to="/policy/returns" className="hover:text-white transition-colors">Return Policy</Link></li>
              <li><Link to="/policy/privacy" className="hover:text-white transition-colors">Privacy</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} SHOPPING SPREE. Trusted by 20,000+ members.</p>
          <p>Built with React & Vite.</p>
        </div>
      </div>
    </footer>
  );
}
