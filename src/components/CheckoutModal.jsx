import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../store/useCart';
import { useAuth } from '../store/useAuth';
import { X, Trash2, ShoppingBag, Loader2 } from 'lucide-react';

export default function CheckoutModal({ isOpen, onClose }) {
  const { items, removeItem, total } = useCart();
  const { user } = useAuth();
  const totalPrice = total();
  const [isProcessing, setIsProcessing] = useState(false);

  const handleCheckout = async () => {
    setIsProcessing(true);
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          items, 
          userId: user?.id, 
          customerEmail: user?.email 
        })
      });
      
      const data = await res.json();
      
      if (data.url) {
        window.location.href = data.url;
      } else {
        throw new Error('API available but failed to return URL');
      }
    } catch (error) {
      console.warn("Serverless API unavailable, entering Demo Mode:", error);
      // Fallback for local development without Vercel Dev
      const confirmDemo = confirm('Local API is not running. Would you like to simulate a successful checkout for testing?');
      if (confirmDemo) {
        window.location.href = '/?success=true&demo=true';
      }
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex justify-end">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-oxford-blue/60 backdrop-blur-sm"
          />
          
          <motion.div 
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", bounce: 0, duration: 0.4 }}
            className="relative w-full max-w-md bg-paper-white h-full shadow-2xl flex flex-col pt-6 pb-6 px-4 sm:px-6"
          >
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-200">
              <h2 className="text-2xl font-headings text-oxford-blue font-bold flex items-center">
                <ShoppingBag className="w-6 h-6 mr-3 text-scholar-gold"/>
                Your Arsenal
              </h2>
              <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                <X className="w-6 h-6 text-gray-500" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto hide-scrollbar space-y-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-gray-400 space-y-4">
                  <ShoppingBag className="w-16 h-16 opacity-20" />
                  <p className="font-sans">Your cart is currently empty.</p>
                </div>
              ) : (
                items.map(item => (
                  <div key={item.id} className="flex space-x-4 bg-white p-4 rounded-2xl shadow-sm border border-gray-50">
                    <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-xl bg-gray-100" />
                    <div className="flex-1">
                      <div className="flex justify-between items-start">
                        <h4 className="font-bold text-oxford-blue">{item.name}</h4>
                        <button onClick={() => removeItem(item.id)} className="text-gray-400 hover:text-award-red transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-sm text-gray-500 font-medium mb-2">{item.brand}</p>
                      <div className="flex justify-between items-center text-sm">
                        <span className="font-sans">Qty: {item.quantity}</span>
                        <span className="font-bold text-oxford-blue">${(item.student_price_usd * item.quantity).toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="mt-6 pt-6 border-t border-gray-200 space-y-4">
                <div className="flex justify-between text-gray-600 font-sans">
                  <span>Subtotal</span>
                  <span>${totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-success font-sans font-medium">
                  <span>Student Discount Applied</span>
                  <span>Yes</span>
                </div>
                <div className="flex justify-between text-2xl font-bold font-headings text-oxford-blue border-t border-gray-100 pt-4">
                  <span>Total</span>
                  <span>${totalPrice.toFixed(2)}</span>
                </div>
                
                <button 
                  onClick={handleCheckout}
                  disabled={isProcessing}
                  className="w-full bg-scholar-gold hover:bg-yellow-500 text-oxford-blue font-bold py-4 rounded-xl transition-transform active:scale-[0.98] mt-4 flex justify-center items-center font-sans tracking-wide disabled:opacity-75 disabled:cursor-wait"
                >
                   {isProcessing ? <><Loader2 className="w-5 h-5 mr-2 animate-spin"/> Processing...</> : "Secure Checkout via Stripe"}
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
