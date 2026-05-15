import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase } from '../lib/supabase.js';
import { X, UploadCloud, CheckCircle2, Loader2, Mail } from 'lucide-react';
import { useAuth } from '../store/useAuth';

export default function StudentVerificationModal({ isOpen, onClose }) {
  const { user, openAuthModal } = useAuth();
  const [email, setEmail] = useState('');
  const [file, setFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleUpload = async (e) => {
    e.preventDefault();
    
    if (!user) {
      alert("You must be signed in to upload an ID! Please sign in first.");
      onClose();
      openAuthModal();
      return;
    }

    if (!file) return;
    setIsUploading(true);

    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${user.email.replace('@', '_')}_${Date.now()}.${fileExt}`;
      
      const { error: uploadError } = await supabase.storage
        .from('student_ids')
        .upload(fileName, file);

      if (uploadError) throw uploadError;

      // Check if user exists in public.users, if not create them, if so update them
      const { data: existing } = await supabase.from('users').select('*').eq('id', user.id).single();
      
      if (existing) {
        await supabase.from('users').update({ student_id_url: fileName, is_student_verified: false }).eq('id', user.id);
      } else {
        const code = Math.random().toString(36).substring(2,8).toUpperCase();
        await supabase.from('users').insert({ id: user.id, email: user.email, referral_code: code, student_id_url: fileName });
      }
      
      setIsSuccess(true);
    } catch (error) {
      console.error('Upload error:', error.message);
      alert(`Upload failed: ${error.message}`);
    } finally {
      setIsUploading(false);
    }
  };

  const handleClose = () => {
    setIsSuccess(false);
    setFile(null);
    setEmail('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-oxford-blue/80 backdrop-blur-sm"
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative bg-paper-white w-full max-w-lg rounded-3xl shadow-2xl p-8 overflow-hidden"
          >
            <button onClick={handleClose} className="absolute top-6 right-6 text-gray-400 hover:text-gray-600 transition-colors">
              <X className="w-6 h-6" />
            </button>

            {isSuccess ? (
              <div className="text-center py-8">
                <div className="w-20 h-20 bg-success/20 text-success rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h2 className="text-3xl font-headings text-oxford-blue font-bold mb-4">ID Under Review!</h2>
                <p className="text-gray-600 font-sans mb-8">
                  We'll email you at {email} within 24 hours once your student status is verified. Your 10% discount will be active permanently!
                </p>
                <button 
                  onClick={handleClose}
                  className="bg-oxford-blue text-white px-8 py-3 rounded-full font-bold transition-transform hover:scale-105"
                >
                  Awesome, thanks!
                </button>
              </div>
            ) : (
              <>
                <h2 className="text-2xl font-headings text-oxford-blue font-bold mb-2">Student Verification</h2>
                <p className="text-gray-600 font-sans mb-8">Upload your university ID card to unlock a permanent 10% discount across the arsenal.</p>
                
                <form onSubmit={handleUpload} className="space-y-6">
                  <div>
                    <label className="block text-sm font-bold text-oxford-blue mb-2">Authenticated User</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <input 
                        type="email" 
                        readOnly
                        value={user?.email || "Sign in securely first to verify!"}
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 bg-gray-100 text-gray-500 font-bold outline-none cursor-not-allowed"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-oxford-blue mb-2">Upload ID Photo</label>
                    <div className="border-2 border-dashed border-gray-300 rounded-2xl p-8 text-center hover:bg-gray-50 transition-colors cursor-pointer relative">
                      <input 
                        type="file" 
                        required
                        accept="image/*"
                        onChange={e => setFile(e.target.files[0])}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      />
                      <UploadCloud className="w-10 h-10 text-scholar-gold mx-auto mb-4" />
                      {file ? (
                        <p className="font-bold text-oxford-blue">{file.name}</p>
                      ) : (
                        <p className="text-gray-500 font-sans text-sm">Drag and drop or click to upload<br/>(JPEG, PNG up to 5MB)</p>
                      )}
                    </div>
                  </div>

                  <button 
                    type="submit"
                    disabled={isUploading || !file}
                    className="w-full bg-scholar-gold hover:bg-yellow-500 text-oxford-blue font-bold py-4 rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                  >
                    {isUploading ? <><Loader2 className="w-5 h-5 mr-2 animate-spin"/> Uploading encrypted ID...</> : "Submit for Verification"}
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
