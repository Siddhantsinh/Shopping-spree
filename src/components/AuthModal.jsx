import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase } from '../lib/supabase.js';
import { X, Mail, Loader2, ArrowRight } from 'lucide-react';
import { useAuth } from '../store/useAuth';

export default function AuthModal() {
  const { isAuthModalOpen, closeAuthModal } = useAuth();
  const [email, setEmail] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleMagicLink = async (e) => {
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
    <AnimatePresence>
      {isAuthModalOpen && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={closeAuthModal}
            className="absolute inset-0 bg-oxford-blue/90 backdrop-blur-md"
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative bg-paper-white w-full max-w-md rounded-3xl shadow-2xl p-10 overflow-hidden text-center"
          >
            <button onClick={closeAuthModal} className="absolute top-6 right-6 text-gray-400 hover:text-gray-600 transition-colors">
              <X className="w-6 h-6" />
            </button>

            {isSent ? (
              <div className="py-8">
                <Mail className="w-16 h-16 text-scholar-gold mx-auto mb-6" />
                <h2 className="text-3xl font-headings text-oxford-blue font-bold mb-4">Check your inbox!</h2>
                <p className="text-gray-600 font-sans mb-8">
                  We've sent a magic login link to <strong>{email}</strong>. Click it to securely log in without a password.
                </p>
                <button 
                  onClick={closeAuthModal}
                  className="bg-oxford-blue hover:bg-gray-800 text-white w-full py-4 rounded-xl font-bold transition-all"
                >
                  Return to Arsenal
                </button>
              </div>
            ) : (
              <form onSubmit={handleMagicLink}>
                <h2 className="text-3xl font-headings text-oxford-blue font-bold mb-2">Welcome Back</h2>
                <p className="text-gray-500 font-sans mb-8">Enter your email to receive a secure login link. No passwords required.</p>
                
                <div className="relative mb-6 text-left">
                  <label className="block text-sm font-bold text-oxford-blue mb-2 pl-1">Email Address</label>
                  <Mail className="absolute left-4 top-10 text-gray-400 w-5 h-5" />
                  <input 
                    type="email" 
                    required
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="scholar@university.edu"
                    className="w-full pl-12 pr-4 py-4 rounded-xl border border-gray-200 focus:border-scholar-gold focus:ring-2 focus:ring-scholar-gold/50 outline-none transition-all text-oxford-blue bg-gray-50"
                  />
                </div>

                <button 
                  type="submit"
                  disabled={isProcessing || !email}
                  className="w-full bg-scholar-gold hover:bg-yellow-500 text-oxford-blue font-bold py-4 rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center font-sans"
                >
                  {isProcessing ? <><Loader2 className="w-5 h-5 mr-2 animate-spin"/> Sending...</> : <>Send Magic Link <ArrowRight className="w-5 h-5 ml-2" /></>}
                </button>
                
                <div className="mt-8 pt-6 border-t border-gray-100 italic">
                  <p className="text-sm text-gray-500 font-sans">
                    New here? <a href="/signup" onClick={closeAuthModal} className="text-black font-black border-b border-black">Create an Account</a> to access the Scholar's Arsenal.
                  </p>
                </div>
                
                <p className="text-xs text-center text-gray-400 mt-8 uppercase tracking-widest font-black">By signing in, you are accessing the Scholar's Arsenal dropship backend.</p>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
