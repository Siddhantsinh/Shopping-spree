import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Footer from '../components/Footer';

const policies = {
  shipping: {
    title: "Shipping Policy",
    content: "All our award-winning stationery is dropshipped directly from our verified global suppliers. Standard shipping takes 7-14 business days globally. Students with active verifications receive priority expedited shipping queueing."
  },
  returns: {
    title: "Return Policy",
    content: "We accept returns within 30 days of delivery. Items must be in their original, unused condition along with their award authenticity seals. Please note that custom-engraved pens are non-refundable."
  },
  privacy: {
    title: "Privacy Policy",
    content: "Scholar's Arsenal respects your privacy. We only collect essential order information and encrypted student verification data. We never sell your personal information or institutional details to third parties."
  }
};

export default function PolicyPage() {
  const { id } = useParams();
  const policy = policies[id] || { title: "Policy Not Found", content: "The requested legal document could not be located." };

  return (
    <div className="pt-32 min-h-screen flex flex-col bg-obsidian-dark">
      <div className="max-w-4xl mx-auto px-4 w-full flex-1 mb-20">
        <Link to="/" className="inline-flex items-center text-slate-400 hover:text-scholar-gold transition-colors mb-10 group">
          <ArrowLeft className="w-5 h-5 mr-2 transform group-hover:-translate-x-1 transition-transform" /> Back to Arsenal
        </Link>
        <div className="glass-premium p-10 md:p-16 rounded-[2.5rem] border border-glass-border relative overflow-hidden">
           <div className="absolute top-0 right-0 w-64 h-64 bg-gold-glow mix-blend-screen opacity-20 pointer-events-none"></div>
           <h1 className="text-4xl font-headings font-bold text-white mb-8">{policy.title}</h1>
           <div className="prose prose-invert prose-p:text-slate-400 prose-p:leading-relaxed max-w-none">
             <p>{policy.content}</p>
             <p className="mt-8 text-sm text-slate-500">Last updated: {new Date().toLocaleDateString()}</p>
           </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
