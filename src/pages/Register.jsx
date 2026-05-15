import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase } from '../lib/supabase.js';
import { Mail, Loader2, ArrowRight, ShieldCheck, GraduationCap, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Register() {
  const [email, setEmail] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!email) return;
    setIsProcessing(true);

    try {
      const { error } = await supabase.auth.signInWithOtp({
        email,
        options: { emailRedirectTo: window.location.origin }
      });
      if (error) throw error;
      setIsSent(true);
    } catch (error) {
      console.error(error);
      alert(error.message);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2 pt-20">
      {/* Left Column: Visual & Perks */}
      <div className="hidden lg:flex relative flex-col justify-center px-12 xl:px-24 overflow-hidden bg-[#05050f]">
        <div className="absolute inset-0 z-0 opacity-40">
           <img 
            src="/C:/Users/asust/.gemini/antigravity/brain/7a1a2a9e-e801-4d55-9b46-8cf1a4ce6777/registration_bg_1776329019531.png" 
            alt="Registration Background" 
            className="w-full h-full object-cover grayscale brightness-50"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#05050f] via-transparent to-transparent" />
        </div>
        
        <div className="relative z-10 space-y-12">
          <motion.div 
            initial={{ opacity: 0, x: -30 }} 
            animate={{ opacity: 1, x: 0 }} 
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-6xl xl:text-7xl font-black tracking-tightest leading-none mb-6">
              JOIN THE <br/>
              <span className="text-gradient-gold">ARSENAL</span>
            </h1>
            <p className="text-lg text-white/50 max-w-md font-sans">
              Enter the world's most exclusive stationery dropshipping platform. Curated for scholars, by scholars.
            </p>
          </motion.div>

          <div className="space-y-8">
            {[
              { icon: GraduationCap, title: "Student Verified Pricing", desc: "Unlock permanent 15-20% discounts on all premium gear." },
              { icon: ShieldCheck, title: "Secure Authentication", desc: "No passwords to remember. Access via secure magic links." },
              { icon: Sparkles, title: "Exclusive Access", desc: "Get priority notifications for limited edition award-winning drops." }
            ].map((perk, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                className="flex gap-5"
              >
                <div className="flex-shrink-0 w-12 h-12 bg-white/5 backdrop-blur-xl border border-white/10 flex items-center justify-center rounded-2xl">
                  <perk.icon className="w-6 h-6 text-scholar-gold" />
                </div>
                <div>
                  <h4 className="font-bold text-white mb-1">{perk.title}</h4>
                  <p className="text-sm text-white/40 font-sans leading-relaxed">{perk.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Column: Form */}
      <div className="flex flex-col justify-center items-center px-6 py-12 lg:bg-white text-black min-h-[calc(100vh-80px)]">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md"
        >
          <div className="mb-10 text-center lg:text-left">
            <h2 className="text-4xl font-black tracking-tighter mb-4 uppercase">Create Account</h2>
            <p className="text-gray-500 font-sans">Already part of the ecosystem? Sign in with the same email.</p>
          </div>

          <AnimatePresence mode="wait">
            {isSent ? (
               <motion.div 
                key="success"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="text-center py-10"
               >
                <div className="w-24 h-24 bg-success/10 text-success rounded-full flex items-center justify-center mx-auto mb-8 ring-8 ring-success/5">
                  <Mail className="w-10 h-10" />
                </div>
                <h3 className="text-3xl font-black mb-4">CHECK INBOX</h3>
                <p className="text-gray-600 mb-8 max-w-sm mx-auto font-sans leading-relaxed">
                  We've dispatched a magic activation link to <strong>{email}</strong>.<br/>Click it to initialize your scholar profile.
                </p>
                <button 
                  onClick={() => navigate('/')}
                  className="w-full bg-black text-white font-bold py-4 rounded-2xl hover:bg-gray-800 transition-all flex items-center justify-center gap-2"
                >
                  Return to Market <ArrowRight className="w-5 h-5" />
                </button>
               </motion.div>
            ) : (
              <motion.form 
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onSubmit={handleRegister}
                className="space-y-8"
              >
                <div className="space-y-4">
                  <div className="relative">
                    <label className="text-xs font-black uppercase tracking-widest text-gray-400 mb-2 block ml-1">Academic Email Address</label>
                    <div className="relative group">
                      <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-black transition-colors" />
                      <input 
                        type="email" 
                        required
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        placeholder="scholar@university.edu"
                        className="w-full pl-14 pr-6 py-5 rounded-2xl border-2 border-gray-100 focus:border-black focus:ring-0 outline-none transition-all text-black bg-gray-50 font-sans text-lg"
                      />
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 flex gap-4">
                  <div className="w-1.5 bg-scholar-gold rounded-full" />
                  <p className="text-sm text-gray-500 font-sans italic leading-relaxed">
                    Note: Using an academic (.edu) email automatically queues your profile for faster verification.
                  </p>
                </div>

                <button 
                  type="submit"
                  disabled={isProcessing || !email}
                  className="w-full bg-black hover:bg-gray-800 text-white font-black py-5 rounded-2xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 text-lg uppercase tracking-wider"
                >
                  {isProcessing ? (
                    <><Loader2 className="w-6 h-6 animate-spin"/> Processing...</>
                  ) : (
                    <>Initialize Profile <ArrowRight className="w-6 h-6" /></>
                  )}
                </button>

                <p className="text-[10px] text-center text-gray-400 uppercase tracking-widest font-black leading-relaxed">
                  By joining, you agree to the SHOPPING SPREE <a href="/policy/terms" className="text-black border-b border-black">Terms of Service</a> and <a href="/policy/privacy" className="text-black border-b border-black">Privacy Protocol</a>.
                </p>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
