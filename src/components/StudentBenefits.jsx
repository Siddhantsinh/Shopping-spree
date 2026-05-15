import { useState } from 'react';
import { Mail, Gift, Package } from 'lucide-react';
import { motion } from 'framer-motion';
import StudentVerificationModal from './StudentVerificationModal';

export default function StudentBenefits() {
  const [isVerifyOpen, setIsVerifyOpen] = useState(false);

  return (
    <section id="perks" className="py-24 bg-transparent text-white relative overflow-hidden xl:border-y border-glass-border">
      <StudentVerificationModal isOpen={isVerifyOpen} onClose={() => setIsVerifyOpen(false)} />
      
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-scholar-gold/5 rounded-full blur-[120px] mix-blend-screen transform translate-x-1/2 -translate-y-1/2 animate-blob"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-innovation-teal/5 rounded-full blur-[120px] mix-blend-screen transform -translate-x-1/2 translate-y-1/2 animate-blob" style={{ animationDelay: '3s' }}></div>
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16 border-b border-white/10 pb-12"
        >
          <h2 className="text-[10vw] md:text-[8vw] font-black text-white leading-[0.8] mb-4 tracking-tighter uppercase">MEMBER<br/><span className="text-gradient-gold">REWARDS.</span></h2>
          <p className="text-xl text-slate-400 font-sans max-w-2xl">Because premium quality should be accessible to everyone.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="glass-premium p-8 rounded-3xl hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(230,190,101,0.1)] transition-all duration-500 group border border-glass-border"
          >
            <div className="w-16 h-16 bg-scholar-gold/10 text-scholar-gold rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-scholar-gold/20 transition-all">
              <Mail className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold mb-3 text-white">10% Off forever</h3>
            <p className="text-slate-400 mb-6 font-sans leading-relaxed">Verify your .edu email or upload your student ID to unlock permanent discounts across our entire catalog.</p>
            <button 
              onClick={() => setIsVerifyOpen(true)}
              className="text-scholar-gold-bright font-bold hover:text-white transition-colors flex items-center group/btn"
            >
              Verify Now <span className="ml-2 transform group-hover/btn:translate-x-2 transition-transform">→</span>
            </button>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-premium p-8 rounded-3xl hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,229,255,0.1)] transition-all duration-500 group border border-glass-border"
          >
            <div className="w-16 h-16 bg-innovation-teal/10 text-innovation-teal rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-innovation-teal/20 transition-all">
              <Gift className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold mb-3 text-white">Refer & Earn</h3>
            <p className="text-slate-400 mb-6 font-sans leading-relaxed">Give your classmates 5% off their first order. You get $5 in store credit for every successful referral.</p>
            <a href="#referrals" className="text-innovation-teal font-bold hover:text-white transition-colors flex items-center group/btn inline-flex">
              Get Invite Link <span className="ml-2 transform group-hover/btn:translate-x-2 transition-transform">→</span>
            </a>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="glass-premium p-8 rounded-3xl hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(255,59,92,0.1)] transition-all duration-500 group border border-glass-border"
          >
            <div className="w-16 h-16 bg-award-red/10 text-award-red rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-award-red/20 transition-all">
              <Package className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold mb-3 text-white">Lifestyle Bundles</h3>
            <p className="text-slate-400 mb-6 font-sans leading-relaxed">Tech, Fashion, Home. We've curated 15% off wholesale bundles tailor-made for your daily life.</p>
            <a href="#catalog" className="text-award-red font-bold hover:text-white transition-colors flex items-center group/btn inline-flex">
              Build My Kit <span className="ml-2 transform group-hover/btn:translate-x-2 transition-transform">→</span>
            </a>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
