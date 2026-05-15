import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase.js';
import { useAuth } from '../store/useAuth';
import { ShoppingBag, Package, Truck, CheckCircle, Clock, ChevronRight, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function OrderDashboard() {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    async function fetchMyOrders() {
      const { data, error } = await supabase
        .from('orders')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (!error) {
        setOrders(data || []);
      }
      setLoading(false);
    }

    fetchMyOrders();
  }, [user]);

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#05050f] text-white p-4">
        <div className="text-center">
          <h2 className="text-2xl font-black uppercase tracking-widest mb-4">Access Denied</h2>
          <p className="text-white/50 mb-8">Please sign in to view your orders.</p>
          <Link to="/" className="bg-white text-black px-8 py-3 rounded-full font-bold uppercase text-xs tracking-widest">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#05050f] pt-32 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-12">
          <div>
            <Link to="/" className="flex items-center gap-2 text-white/30 hover:text-white transition-colors text-xs font-black uppercase tracking-widest mb-4">
              <ArrowLeft size={14} /> Back to Arsenal
            </Link>
            <h1 className="text-5xl font-black text-white uppercase tracking-tighter">
              Order <span className="text-gradient-gold">Control</span>
            </h1>
          </div>
          <div className="hidden md:block">
            <div className="p-4 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-xl">
              <p className="text-[10px] text-white/30 font-black uppercase tracking-widest mb-1">Active Orders</p>
              <p className="text-2xl font-black text-white">{orders.filter(o => o.status !== 'delivered' && o.status !== 'cancelled').length}</p>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-24">
            <div className="w-12 h-12 border-2 border-white/10 border-t-white rounded-full animate-spin mb-4" />
            <p className="text-white/30 font-black uppercase text-[10px] tracking-widest">Acquiring Order Stream...</p>
          </div>
        ) : orders.length === 0 ? (
          <div className="bg-white/5 border border-white/10 rounded-[2.5rem] p-20 text-center">
            <ShoppingBag className="w-16 h-16 text-white/10 mx-auto mb-6" />
            <h3 className="text-xl font-bold text-white mb-2">No Deployments Found</h3>
            <p className="text-white/40 mb-8">You haven't ordered any gear from the arsenal yet.</p>
            <Link to="/#catalog" className="bg-white text-black px-10 py-4 rounded-full font-black uppercase text-xs tracking-widest hover:scale-105 transition-transform inline-block">
              Browse Catalog
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                key={order.id}
                className="bg-white/5 border border-white/10 rounded-[2rem] overflow-hidden hover:border-white/20 transition-colors group"
              >
                <div className="p-8">
                  <div className="flex flex-col md:flex-row justify-between gap-6 mb-8">
                    <div className="flex items-center gap-6">
                      <div className={`p-4 rounded-2xl ${
                        order.status === 'delivered' ? 'bg-green-500/20 text-green-500' :
                        order.status === 'cancelled' ? 'bg-red-500/20 text-red-500' :
                        'bg-scholar-gold/20 text-scholar-gold'
                      }`}>
                        {order.status === 'delivered' ? <CheckCircle size={24} /> : 
                         order.status === 'pending' ? <Clock size={24} /> :
                         order.status === 'shipped' ? <Truck size={24} /> :
                         <Package size={24} />}
                      </div>
                      <div>
                        <p className="text-[10px] text-white/30 font-black uppercase tracking-widest mb-1">Order ID: {order.id.slice(0, 12).toUpperCase()}</p>
                        <h3 className="text-xl font-black text-white uppercase">{order.status}</h3>
                      </div>
                    </div>
                    <div className="text-left md:text-right">
                      <p className="text-[10px] text-white/30 font-black uppercase tracking-widest mb-1">Total Amount</p>
                      <p className="text-2xl font-black text-white">${order.total_usd}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-end">
                    <div className="flex flex-wrap gap-4">
                      {order.items?.map((item, idx) => (
                        <div key={idx} className="flex items-center gap-3 bg-white/5 p-2 pr-4 rounded-xl border border-white/5">
                          <img src={item.image} alt={item.name} className="w-10 h-10 object-cover rounded-lg border border-white/10" />
                          <div>
                            <p className="text-xs font-bold text-white truncate max-w-[120px]">{item.name}</p>
                            <p className="text-[10px] text-white/40">QTY: {item.quantity}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="flex justify-start md:justify-end gap-4">
                       <div className="text-left md:text-right">
                          <p className="text-[10px] text-white/30 font-black uppercase tracking-widest mb-1">Date Logged</p>
                          <p className="text-sm font-bold text-white/80">{new Date(order.created_at).toLocaleDateString()}</p>
                       </div>
                    </div>
                  </div>
                </div>
                
                {/* Progress Bar for Delivery Status */}
                <div className="h-1 bg-white/5 relative">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ 
                      width: order.status === 'pending' ? '25%' : 
                             order.status === 'processing' ? '50%' :
                             order.status === 'shipped' ? '75%' :
                             order.status === 'delivered' ? '100%' : '0%'
                    }}
                    className={`h-full absolute top-0 left-0 ${
                      order.status === 'cancelled' ? 'bg-red-500' : 'bg-scholar-gold'
                    }`}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
