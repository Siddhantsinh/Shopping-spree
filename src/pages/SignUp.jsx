import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase } from '../lib/supabase.js';
import { Mail, Lock, Loader2, ArrowRight, ShieldCheck, GraduationCap, Sparkles, CheckCircle2 } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';

export default function SignUp() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleSignUp = async (e) => {
    e.preventDefault();
    if (!email || !password) return;
    setIsProcessing(true);
    setError(null);

    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: window.location.origin + '/',
        }
      });

      if (error) throw error;
      
      // Supabase sends a verification email automatically if enabled
      setIsSent(true);
    } catch (error) {
      console.error('Sign up error:', error);
      setError(error.message);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2 pt-20 bg-obsidian-dark overflow-hidden">
      {/* Left Column: Immersive Visuals */}
      <div className="hidden lg:flex relative flex-col justify-center px-12 xl:px-24 overflow-hidden border-r border-white/5">
        <div className="absolute inset-0 z-0">
           <img 
            src="/assets/images/signup-bg.png" 
            alt="Sign Up Background" 
            className="w-full h-full object-cover grayscale opacity-30 mix-blend-luminosity scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-obsidian-dark via-obsidian-dark/80 to-transparent" />
          <div className="absolute inset-0 bg-gold-glow opacity-50" />
        </div>
        
        <div className="relative z-10 space-y-12">
          <motion.div 
            initial={{ opacity: 0, x: -50 }} 
            animate={{ opacity: 1, x: 0 }} 
            transition={{ duration: 1, ease: "circOut" }}
          >
            <div className="inline-block px-4 py-1 rounded-full border border-scholar-gold/30 bg-scholar-gold/10 text-scholar-gold text-xs font-black uppercase tracking-[0.3em] mb-6">
              Establish Presence
            </div>
            <h1 className="text-7xl xl:text-8xl font-black tracking-tighter leading-[0.85] mb-8">
              JOIN THE<br/>
              <span className="text-gradient-gold">ELITE</span>
            </h1>
            <p className="text-xl text-white/40 max-w-md font-sans leading-relaxed">
              Create your account to unlock the full potential of Scholar's Arsenal. Premium gear, student verified pricing, and exclusive drops await.
            </p>
          </motion.div>

          <div className="space-y-6">
            {[
              { icon: GraduationCap, title: "Academic Advantage", desc: "Permanent 20% discount for verified students." },
              { icon: ShieldCheck, title: "Secure Protocol", desc: "Bank-grade encryption for all your transactions." },
              { icon: Sparkles, title: "Limited Drops", desc: "First access to ISOT and Good Design award winners." }
            ].map((perk, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.6 + i * 0.1 }}
                className="flex gap-6 group"
              >
                <div className="flex-shrink-0 w-14 h-14 glassmorphism flex items-center justify-center rounded-2xl group-hover:border-scholar-gold/50 transition-colors">
                  <perk.icon className="w-6 h-6 text-scholar-gold group-hover:scale-110 transition-transform" />
                </div>
                <div className="flex flex-col justify-center">
                  <h4 className="font-bold text-white text-lg">{perk.title}</h4>
                  <p className="text-sm text-white/30 font-sans leading-relaxed">{perk.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute bottom-10 left-12 xl:left-24 z-10 flex items-center gap-4">
            <div className="w-12 h-[1px] bg-white/20" />
            <span className="text-[10px] uppercase tracking-[0.5em] text-white/20 font-black">Shopping Spree Protocol v2.4</span>
        </div>
      </div>

      {/* Right Column: Sign Up Form */}
      <div className="flex flex-col justify-center items-center px-6 py-12 bg-white relative">
        <div className="absolute top-8 right-8">
            <Link to="/" className="text-black/40 hover:text-black font-black text-xs uppercase tracking-widest transition-colors flex items-center gap-2">
                Close <ArrowRight className="w-4 h-4" />
            </Link>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          <div className="mb-12 text-center lg:text-left">
            <h2 className="text-5xl font-black tracking-tighter mb-4 uppercase leading-none">Create<br/>Account</h2>
            <p className="text-gray-500 font-sans text-lg">Already a member? <button onClick={() => window.dispatchEvent(new CustomEvent('openAuthModal'))} className="text-black font-black border-b-2 border-black">Sign In</button></p>
          </div>

          <AnimatePresence mode="wait">
            {isSent ? (
               <motion.div 
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="text-center py-8 glassmorphism border-none bg-success/5 rounded-3xl"
               >
                <div className="w-28 h-28 bg-black text-white rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-2xl rotate-3">
                  <Mail className="w-12 h-12" />
                </div>
                <h3 className="text-4xl font-black mb-4 tracking-tighter uppercase">Check Your Inbox</h3>
                <p className="text-gray-600 mb-10 max-w-xs mx-auto font-sans text-lg leading-relaxed">
                  We've dispatched a verification link to<br/> <span className="text-black font-black">{email}</span>.
                </p>
                <div className="space-y-4">
                    <button 
                        onClick={() => navigate('/')}
                        className="w-full bg-black text-white font-black py-5 rounded-2xl hover:bg-gray-800 transition-all flex items-center justify-center gap-3 text-lg shadow-xl shadow-black/10"
                    >
                        Return to Arsenal <ArrowRight className="w-6 h-6" />
                    </button>
                    <p className="text-xs text-gray-400 font-sans">Didn't receive the email? Check your spam folder.</p>
                </div>
               </motion.div>
            ) : (
              <motion.form 
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onSubmit={handleSignUp}
                className="space-y-8"
              >
                {error && (
                    <motion.div 
                        initial={{ opacity: 0, height: 0 }} 
                        animate={{ opacity: 1, height: 'auto' }} 
                        className="bg-red-50 text-red-600 p-4 rounded-xl text-sm font-bold flex items-center gap-3 border border-red-100"
                    >
                        <ShieldCheck className="w-5 h-5 flex-shrink-0" />
                        {error}
                    </motion.div>
                )}

                <div className="space-y-6">
                  <div className="relative group">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2 block ml-1">Email Address</label>
                    <div className="relative">
                      <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300 group-focus-within:text-black transition-colors" />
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

                  <div className="relative group">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2 block ml-1">Secure Password</label>
                    <div className="relative">
                      <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300 group-focus-within:text-black transition-colors" />
                      <input 
                        type="password" 
                        required
                        minLength={6}
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full pl-14 pr-6 py-5 rounded-2xl border-2 border-gray-100 focus:border-black focus:ring-0 outline-none transition-all text-black bg-gray-50 font-sans text-lg"
                      />
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 p-6 rounded-3xl border-2 border-dashed border-gray-200 flex gap-5 items-start">
                  <CheckCircle2 className="w-6 h-6 text-scholar-gold flex-shrink-0 mt-1" />
                  <p className="text-sm text-gray-500 font-sans italic leading-relaxed">
                    By registering, you are initializing a <span className="text-black font-bold">Standard Profile</span>. You can upgrade to <span className="text-black font-bold">Scholar Status</span> later by uploading your ID.
                  </p>
                </div>

                <button 
                  type="submit"
                  disabled={isProcessing || !email || !password}
                  className="w-full bg-black hover:bg-gray-900 text-white font-black py-6 rounded-2xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 text-xl uppercase tracking-tighter shadow-2xl shadow-black/20"
                >
                  {isProcessing ? (
                    <><Loader2 className="w-6 h-6 animate-spin"/> Authenticating...</>
                  ) : (
                    <>Establish Identity <ArrowRight className="w-6 h-6" /></>
                  )}
                </button>

                <p className="text-[10px] text-center text-gray-400 uppercase tracking-widest font-black leading-relaxed max-w-xs mx-auto">
                  Access to the Arsenal is governed by the <Link to="/policy/terms" className="text-black underline">Terms of Engagement</Link> and <Link to="/policy/privacy" className="text-black underline">Privacy Protocol</Link>.
                </p>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
