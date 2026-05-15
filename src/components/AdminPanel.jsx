import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase.js';
import { useAuth } from '../store/useAuth';
import { 
  CheckCircle, XCircle, ShieldCheck, Mail, Loader2, Link as LinkIcon, 
  Package, ShoppingCart, Plus, Trash2, Edit, Save, X, Eye 
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function AdminPanel() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('verifications');
  const [loading, setLoading] = useState(false);
  
  // Data States
  const [pendingStudents, setPendingStudents] = useState([]);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  
  // Form States
  const [showProductForm, setShowProductForm] = useState(false);
  const [newProduct, setNewProduct] = useState({
    name: '', brand: '', price_usd: 0, student_price_usd: 0, 
    category: 'Stationery', image: '', description: '', 
    best_for: '', stock_status: 'In Stock'
  });

  // Robust isAdmin check
  const isAdmin = !!(user?.email && (
    user.email === 'admin@scholarsarsenal.com' || 
    user.email === 'siddhantsinhraj@gmail.com' || 
    user.email === 'rajsiddhantsinh2706@gmail.com' ||
    user.email === 'salaviyadhruv107@gmail.com' ||
    user.email.toLowerCase().includes('admin')
  ));

  useEffect(() => {
    if (isAdmin) {
      fetchAllData();
    }
  }, [isAdmin]);

  async function fetchAllData() {
    setLoading(true);
    try {
      await Promise.all([
        fetchPending(),
        fetchProducts(),
        fetchOrders()
      ]).catch(err => console.error("Parallel fetch error:", err));
    } catch (err) {
      console.error('Admin sync error:', err);
    } finally {
      setLoading(false);
    }
  }

  async function fetchPending() {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .not('student_id_url', 'is', null)
      .eq('is_student_verified', false);
    if (!error) setPendingStudents(data || []);
  }

  async function fetchProducts() {
    const { data, error } = await supabase.from('products').select('*').order('created_at', { ascending: false });
    if (!error) setProducts(data || []);
  }

  async function fetchOrders() {
    const { data, error } = await supabase
      .from('orders')
      .select('*, users(email)')
      .order('created_at', { ascending: false });
    if (!error) setOrders(data || []);
  }

  async function updateOrderStatus(orderId, newStatus) {
    const { error } = await supabase
      .from('orders')
      .update({ status: newStatus })
      .eq('id', orderId);
    
    if (!error) {
      setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
    } else {
      alert('Failed to update status: ' + error.message);
    }
  }

  // Action Handlers
  async function handleApprove(userId) {
    if (!userId) return;
    const { error } = await supabase.from('users').update({ is_student_verified: true, discount_percent: 10 }).eq('id', userId);
    if (!error) {
      setPendingStudents(prev => prev.filter(s => s.id !== userId));
      alert('Approved!');
    }
  }

  async function handleAddProduct(e) {
    e.preventDefault();
    try {
      const formattedProduct = {
        ...newProduct,
        best_for: (newProduct.best_for || '').split(',').map(s => s.trim()).filter(Boolean),
        awards: []
      };
      
      const { data, error } = await supabase.from('products').insert([formattedProduct]).select();
      if (!error && data?.[0]) {
        setProducts([data[0], ...products]);
        setShowProductForm(false);
        setNewProduct({ name: '', brand: '', price_usd: 0, student_price_usd: 0, category: 'Stationery', image: '', description: '', best_for: '', stock_status: 'In Stock' });
        alert('Product Added!');
      } else {
        alert(error?.message || 'Failed to add product');
      }
    } catch (err) {
      alert('Error formatting product tags');
    }
  }

  async function handleDeleteProduct(id) {
    if (!id || !confirm('Permanently remove this item?')) return;
    const { error } = await supabase.from('products').delete().eq('id', id);
    if (!error) setProducts(prev => prev.filter(p => p.id !== id));
  }

  if (!isAdmin) return null;

  return (
    <section id="admin-vault" className="py-24 bg-[#f8f9fc] border-y border-gray-200 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-award-red rounded-2xl shadow-lg shadow-award-red/20">
              <ShieldCheck className="w-8 h-8 text-white" />
            </div>
            <div>
              <h2 className="text-3xl font-headings text-oxford-blue font-black tracking-tight uppercase">Admin Vault</h2>
              <div className="flex gap-4">
                <p className="text-gray-500 font-sans text-xs tracking-widest uppercase">Ecosystem Management</p>
                <div className="flex gap-1.5 items-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
                  <p className="text-[10px] font-black text-oxford-blue uppercase">Sales: ${orders.reduce((acc, o) => acc + Number(o.total_usd || 0), 0).toFixed(2)}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex bg-white p-1.5 rounded-2xl shadow-sm border border-gray-100 overflow-x-auto">
            {[
              { id: 'verifications', label: 'Verify', icon: Mail, count: pendingStudents.length },
              { id: 'products', label: 'Gear', icon: Package, count: products.length },
              { id: 'orders', label: 'Income', icon: ShoppingCart, count: orders.length }
            ].map(tab => {
              const IconComp = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold text-xs whitespace-nowrap transition-all ${
                    activeTab === tab.id 
                      ? 'bg-oxford-blue text-white shadow-md' 
                      : 'text-gray-400 hover:text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <IconComp className="w-4 h-4" />
                  {tab.label}
                  {tab.count > 0 && (
                    <span className={`ml-1 px-1.5 py-0.5 rounded-md text-[10px] ${
                      activeTab === tab.id ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-500'
                    }`}>
                      {tab.count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Content Render */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-32 space-y-4">
            <Loader2 className="w-12 h-12 text-scholar-gold animate-spin" />
            <p className="text-gray-400 font-black uppercase text-xs tracking-widest">Accessing Arsenal Datastream...</p>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            {/* 1. Verifications */}
            {activeTab === 'verifications' && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {pendingStudents.length === 0 ? (
                  <div className="col-span-full py-20 bg-white rounded-[2.5rem] border-2 border-dashed border-gray-100 text-center">
                    <CheckCircle className="w-12 h-12 text-gray-100 mx-auto mb-4" />
                    <p className="text-gray-400 font-bold">Queue Empty</p>
                  </div>
                ) : (
                  pendingStudents.map(student => (
                    <VerificationCard key={student.id} student={student} onApprove={handleApprove} />
                  ))
                )}
              </div>
            )}

            {/* 2. Products */}
            {activeTab === 'products' && (
              <div className="space-y-8">
                <div className="flex justify-between items-center">
                  <h3 className="text-2xl font-black text-oxford-blue">Catalog Inventory</h3>
                  <button 
                    onClick={() => setShowProductForm(true)}
                    className="bg-scholar-gold hover:bg-yellow-500 text-oxford-blue font-bold px-6 py-3 rounded-xl shadow-lg transition-all flex items-center gap-2"
                  >
                    <Plus className="w-5 h-5" /> Deploy Item
                  </button>
                </div>

                <div className="bg-white rounded-[2rem] shadow-sm border border-gray-100 overflow-x-auto">
                  <table className="w-full text-left">
                    <thead className="bg-gray-50 border-b border-gray-100">
                      <tr>
                        <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">The Gear</th>
                        <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Rate</th>
                        <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Cluster</th>
                        <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest text-right">Operations</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {products.map(product => (
                        <tr key={product.id} className="hover:bg-gray-50/50 transition-colors">
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-4">
                              <img src={product.image || ''} className="w-12 h-12 object-cover rounded-xl bg-gray-100" alt="" />
                              <div>
                                <p className="font-bold text-oxford-blue">{product.name}</p>
                                <p className="text-[10px] text-gray-500 uppercase tracking-wider">{product.brand}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <p className="font-bold text-oxford-blue">${product.student_price_usd}</p>
                            <p className="text-[10px] text-gray-400 line-through">${product.price_usd}</p>
                          </td>
                          <td className="px-6 py-4">
                            <span className="px-3 py-1 bg-gray-100 text-gray-500 rounded-lg text-[9px] font-black uppercase tracking-tighter">
                              {product.category}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-right">
                             <div className="flex justify-end gap-2">
                               <button className="p-2 text-gray-400 hover:text-oxford-blue hover:bg-white rounded-lg transition-all"><Edit size={16} /></button>
                               <button onClick={() => handleDeleteProduct(product.id)} className="p-2 text-gray-400 hover:text-award-red hover:bg-white rounded-lg transition-all"><Trash2 size={16} /></button>
                             </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* 3. Orders */}
            {activeTab === 'orders' && (
              <div className="space-y-8">
                <h3 className="text-2xl font-black text-oxford-blue">Merchant Flow</h3>
                <div className="grid grid-cols-1 gap-4">
                  {orders.length === 0 ? (
                    <div className="py-20 bg-white rounded-[2rem] border border-gray-100 text-center text-gray-400 font-bold">No transactions logged</div>
                  ) : (
                    orders.map(order => (
                      <div key={order.id} className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm flex flex-col md:flex-row justify-between gap-6 hover:shadow-md transition-shadow">
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-4">
                            <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">ID: {order.id.slice(0,8)}</span>
                            <div className="flex gap-2">
                              {['pending', 'processing', 'shipped', 'delivered', 'cancelled'].map((status) => (
                                <button
                                  key={status}
                                  onClick={() => updateOrderStatus(order.id, status)}
                                  className={`px-2 py-1 rounded-lg text-[8px] font-black uppercase transition-all ${
                                    order.status === status
                                      ? status === 'pending' ? 'bg-amber-100 text-amber-600' :
                                        status === 'processing' ? 'bg-blue-100 text-blue-600' :
                                        status === 'shipped' ? 'bg-purple-100 text-purple-600' :
                                        status === 'delivered' ? 'bg-green-100 text-green-600' :
                                        'bg-red-100 text-red-600'
                                      : 'bg-gray-50 text-gray-400 hover:bg-gray-100'
                                  }`}
                                >
                                  {status}
                                </button>
                              ))}
                            </div>
                          </div>
                          <h4 className="text-lg font-bold text-oxford-blue mb-1">{order.users?.email || 'Scholar'}</h4>
                          <p className="text-xs text-gray-400 mb-6">{new Date(order.created_at).toLocaleString()}</p>
                          
                          <div className="flex flex-wrap gap-2">
                            {order.items?.map((item, i) => (
                              <div key={i} className="flex items-center gap-2 bg-gray-50 p-1.5 pr-3 rounded-lg border border-gray-100">
                                <img src={item.image || ''} className="w-6 h-6 object-cover rounded" alt="" />
                                <span className="text-[10px] font-bold text-gray-600">{item.name} x{item.quantity}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                        <div className="md:border-l border-gray-100 md:pl-8 flex flex-col justify-center items-end">
                          <p className="text-[10px] font-black text-gray-400 uppercase mb-1">Incoming</p>
                          <p className="text-3xl font-black text-oxford-blue tracking-tighter">${order.total_usd}</p>
                          <a 
                            href={`https://dashboard.stripe.com/payments/${order.stripe_session_id}`} 
                            target="_blank" 
                            rel="noreferrer"
                            className="mt-4 text-scholar-gold-bright bg-oxford-blue px-4 py-2 rounded-lg font-bold text-[10px] uppercase flex items-center gap-2 hover:bg-gray-800 transition-colors"
                          >
                            Stripe <LinkIcon size={12} />
                          </a>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </motion.div>
        )}
      </div>

      {/* Product Form Modal */}
      <AnimatePresence>
        {showProductForm && (
          <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setShowProductForm(false)}
              className="absolute inset-0 bg-oxford-blue/80 backdrop-blur-xl"
            />
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }}
              className="relative bg-white w-full max-w-xl rounded-[2.5rem] shadow-2xl p-10 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-xl font-black text-oxford-blue uppercase tracking-tight">New Catalog Entry</h3>
                <button onClick={() => setShowProductForm(false)} className="p-2 hover:bg-gray-100 rounded-full"><X /></button>
              </div>

              <form onSubmit={handleAddProduct} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2">
                     <label className="block text-[10px] font-black text-gray-400 uppercase mb-2">Item Name</label>
                     <input required value={newProduct.name} onChange={e => setNewProduct({...newProduct, name: e.target.value})} className="w-full p-4 bg-gray-50 rounded-xl border border-gray-200 outline-none focus:border-scholar-gold transition-colors" />
                  </div>
                  <div>
                     <label className="block text-[10px] font-black text-gray-400 uppercase mb-2">Brand</label>
                     <input required value={newProduct.brand} onChange={e => setNewProduct({...newProduct, brand: e.target.value})} className="w-full p-4 bg-gray-50 rounded-xl border border-gray-200" />
                  </div>
                  <div>
                     <label className="block text-[10px] font-black text-gray-400 uppercase mb-2">Cluster</label>
                     <select value={newProduct.category} onChange={e => setNewProduct({...newProduct, category: e.target.value})} className="w-full p-4 bg-gray-50 rounded-xl border border-gray-200">
                       <option>Stationery</option><option>Electronics</option><option>Clothing</option><option>Accessories</option>
                     </select>
                  </div>
                  <div>
                     <label className="block text-[10px] font-black text-gray-400 uppercase mb-2">MSRP ($)</label>
                     <input type="number" required value={newProduct.price_usd} onChange={e => setNewProduct({...newProduct, price_usd: Number(e.target.value)})} className="w-full p-4 bg-gray-50 rounded-xl border border-gray-200" />
                  </div>
                  <div>
                     <label className="block text-[10px] font-black text-gray-400 uppercase mb-2">Scholar Rate ($)</label>
                     <input type="number" required value={newProduct.student_price_usd} onChange={e => setNewProduct({...newProduct, student_price_usd: Number(e.target.value)})} className="w-full p-4 bg-gray-50 rounded-xl border border-gray-200" />
                  </div>
                </div>
                <div>
                   <label className="block text-[10px] font-black text-gray-400 uppercase mb-2">Image Stream URL</label>
                   <input required value={newProduct.image} onChange={e => setNewProduct({...newProduct, image: e.target.value})} className="w-full p-4 bg-gray-50 rounded-xl border border-gray-200" />
                </div>
                <button type="submit" className="w-full bg-oxford-blue text-white font-black py-5 rounded-2xl shadow-xl hover:bg-gray-800 transition-all uppercase tracking-widest text-xs">
                  <Save className="w-4 h-4 inline mr-2" /> Sync to Arsenal
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}

function VerificationCard({ student, onApprove }) {
  const { data: publicUrlData } = supabase.storage.from('student_ids').getPublicUrl(student.student_id_url || '');
  
  return (
    <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 overflow-hidden flex flex-col group hover:shadow-2xl transition-all duration-700 h-full">
      <div className="h-64 bg-gray-100 relative overflow-hidden">
        <img src={publicUrlData?.publicUrl || ''} alt="ID" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
        <div className="absolute inset-0 bg-gradient-to-t from-oxford-blue/80 to-transparent flex items-end p-8">
           <a href={publicUrlData?.publicUrl} target="_blank" rel="noreferrer" className="bg-white/20 backdrop-blur-xl text-white px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-white/40 transition-colors flex items-center gap-2">
             <Eye size={12} /> Inspect
           </a>
        </div>
      </div>
      <div className="p-8 flex-1 flex flex-col">
        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Verification Needed</p>
        <h4 className="text-xl font-bold text-oxford-blue mb-8 break-all">{student.email}</h4>
        
        <div className="flex gap-3 mt-auto">
          <button onClick={() => onApprove(student.id)} className="flex-1 bg-scholar-gold text-oxford-blue py-4 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-scholar-gold/20 hover:scale-[1.02] active:scale-95 transition-all">
            <CheckCircle className="w-4 h-4 inline mr-2" /> Approve
          </button>
          <button className="p-4 bg-gray-50 text-gray-300 hover:text-award-red rounded-2xl transition-all">
            <Trash2 size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}

