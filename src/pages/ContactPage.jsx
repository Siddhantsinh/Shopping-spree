import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Send } from 'lucide-react';
import Footer from '../components/Footer';

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <div className="pt-32 min-h-screen flex flex-col bg-obsidian-dark">
      <div className="max-w-4xl mx-auto px-4 w-full flex-1 mb-20">
        <Link to="/" className="inline-flex items-center text-slate-400 hover:text-scholar-gold transition-colors mb-10 group">
          <ArrowLeft className="w-5 h-5 mr-2 transform group-hover:-translate-x-1 transition-transform" /> Back to Arsenal
        </Link>
        <div className="glass-premium p-10 md:p-16 rounded-[2.5rem] border border-glass-border relative overflow-hidden">
           <div className="absolute bottom-0 right-0 w-96 h-96 bg-teal-glow mix-blend-screen opacity-10 pointer-events-none"></div>
           <h1 className="text-4xl font-headings font-bold text-white mb-4">Contact the <span className="text-gradient-gold">Arsenal</span></h1>
           <p className="text-slate-400 mb-10">Have a question about a specific award-winning product or your student discount? Drop us a securely encrypted message.</p>
           
           {sent ? (
             <div className="bg-innovation-teal/10 border border-innovation-teal/30 p-8 rounded-2xl text-center">
               <p className="text-innovation-teal font-bold text-lg mb-2">Message Successfully Dispatched 🚀</p>
               <p className="text-slate-400">Our support engineers will respond to your institutional email within 24 hours.</p>
             </div>
           ) : (
             <form className="space-y-6 relative z-10" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
               <div>
                  <label className="block text-slate-300 font-bold mb-2 text-sm uppercase tracking-wide">Institutional Email</label>
                  <input type="email" required className="w-full bg-black/40 border border-glass-border rounded-xl px-4 py-3 text-white focus:outline-none focus:border-scholar-gold" placeholder="you@university.edu" />
               </div>
               <div>
                  <label className="block text-slate-300 font-bold mb-2 text-sm uppercase tracking-wide">Message</label>
                  <textarea required rows="5" className="w-full bg-black/40 border border-glass-border rounded-xl px-4 py-3 text-white focus:outline-none focus:border-scholar-gold" placeholder="How can we assist your studies?"></textarea>
               </div>
               <button type="submit" className="bg-gradient-to-r from-scholar-gold to-scholar-gold-bright text-obsidian-dark px-8 py-4 rounded-xl font-bold text-lg hover:scale-105 transition-transform flex items-center gap-2">
                 <Send className="w-5 h-5" /> Request Support
               </button>
             </form>
           )}
        </div>
      </div>
      <Footer />
    </div>
  );
}
