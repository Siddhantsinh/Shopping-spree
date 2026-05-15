import { useEffect, useState } from 'react';
import { useAuth } from '../store/useAuth';
import { motion } from 'framer-motion';
import { supabase } from '../lib/supabase.js';
import { Copy, Gift, Link, Loader2, Sparkles, CheckCircle2 } from 'lucide-react';

export default function ReferralDashboard() {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!user) return;
    
    async function loadProfile() {
      try {
        // Query the profile
        let { data, error } = await supabase.from('users').select('*').eq('id', user.id).single();
        
        // If they don't exist in public.users yet, UPSERT them with a fresh referral code
        if (!data) {
          const newCode = Math.random().toString(36).substring(2, 8).toUpperCase();
          const res = await supabase.from('users')
            .insert({ id: user.id, email: user.email, referral_code: newCode })
            .select()
            .single();
            
          if (res.error) throw res.error;
          data = res.data;
        }
        
        setProfile(data);
      } catch (err) {
        console.error('Error loading profile:', err.message);
      } finally {
        setLoading(false);
      }
    }

    loadProfile();
  }, [user]);

  if (!user || loading) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(`${window.location.origin}/?ref=${profile?.referral_code}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Mocking 1 referral for visual demonstration unless they somehow earned credits
  const simulatedCredits = profile?.credits_usd || 10; 
  const referralsCount = Math.floor(simulatedCredits / 10); // Assume 10 credits per referral
  const progressPercent = Math.min((referralsCount / 3) * 100, 100);

  return (
    <motion.section 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8 }}
      className="py-16 bg-white relative border-b border-gray-100"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-oxford-blue text-white rounded-3xl p-10 relative overflow-hidden shadow-2xl shadow-oxford-blue/20">
          
          {/* Ambient Glass Effects */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-scholar-gold/20 rounded-full blur-3xl transform translate-x-1/3 -translate-y-1/3"></div>
          
          <div className="relative z-10 flex flex-col md:flex-row gap-12 items-center">
            
            {/* Left: Tracker */}
            <div className="flex-1 w-full">
              <div className="flex items-center gap-3 mb-4">
                <Sparkles className="w-6 h-6 text-scholar-gold" />
                <h2 className="text-3xl font-headings font-bold">Refer & Earn</h2>
              </div>
              <p className="text-gray-300 font-sans mb-8">
                Invite 3 classmates to Scholar's Arsenal using your unique link and unlock a <strong>Free Premium Pen</strong> of your choice.
              </p>

              {/* Progress Bar */}
              <div className="mb-2 flex justify-between text-sm font-bold">
                <span className="text-scholar-gold">{referralsCount} Referrals</span>
                <span className="text-gray-400">3 Required</span>
              </div>
              <div className="w-full bg-gray-800 rounded-full h-3 mb-8 overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${progressPercent}%` }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  className="bg-scholar-gold h-3 rounded-full"
                ></motion.div>
              </div>

              {/* Link Input */}
              <div className="relative w-full">
                <Link className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input 
                  type="text" 
                  readOnly 
                  value={`${window.location.origin}/?ref=${profile?.referral_code}`}
                  className="w-full pl-12 pr-32 py-4 rounded-xl bg-gray-900/50 border border-gray-700 text-white focus:outline-none font-mono text-sm"
                />
                <button 
                  onClick={handleCopy}
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-scholar-gold hover:bg-yellow-500 text-oxford-blue font-bold px-6 py-2 rounded-lg transition-colors flex items-center"
                >
                  {copied ? <><CheckCircle2 className="w-4 h-4 mr-2" /> Copied</> : <><Copy className="w-4 h-4 mr-2" /> Copy</>}
                </button>
              </div>
            </div>

            {/* Right: Reward UI */}
            <div className="w-full md:w-64 bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-6 border border-gray-700 text-center relative ml-auto">
              <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-scholar-gold p-3 rounded-full shadow-lg">
                <Gift className="w-6 h-6 text-oxford-blue" />
              </div>
              <h3 className="text-xl font-bold font-headings mt-6 mb-2">Free Pen Reward</h3>
              <p className="text-sm text-gray-400 mb-6 line-clamp-3">Hitting tier 3 permanently unlocks a free Pilot Vanishing Point directly to your cart.</p>
              <button 
                disabled={referralsCount < 3}
                className="w-full py-3 rounded-lg font-bold transition-all disabled:opacity-30 disabled:bg-gray-700 bg-scholar-gold text-oxford-blue"
              >
                Claim Reward
              </button>
            </div>
            
          </div>
        </div>
      </div>
    </motion.section>
  );
}
