import { useState, useEffect } from 'react';
import { ShoppingCart, Search, User, LogOut, Heart, Package, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import clsx from 'clsx';
import { useCart } from '../store/useCart';
import { useAuth } from '../store/useAuth';
import { useFavorites } from '../store/useFavorites';
import SearchDropdown from './SearchDropdown';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [favOpen, setFavOpen] = useState(false);

  const count = useCart(state => state.items.reduce((acc, item) => acc + item.quantity, 0));
  const openCart = useCart(state => state.openCart);
  const { user, openAuthModal, signOut } = useAuth();
  const { favorites } = useFavorites();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close search on Escape
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') setSearchOpen(false); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  return (
    <>
      <AnimatePresence>
        {searchOpen && <SearchDropdown onClose={() => setSearchOpen(false)} />}
      </AnimatePresence>

      <nav className={clsx(
        "fixed w-full z-[9990] transition-all duration-500",
        scrolled
          ? "bg-[#05050f]/80 backdrop-blur-xl border-b border-white/5 py-4"
          : "bg-transparent py-6"
      )}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            
            {/* Logo */}
            <a href="/" className="flex-shrink-0 flex items-center cursor-hover">
              <span className="font-black text-2xl tracking-tighter text-white uppercase">
                SHOPPING <span className="text-gradient-gold">SPREE</span>
              </span>
            </a>

            {/* Center Nav */}
            <div className="hidden md:flex items-center space-x-10">
              {[
                { href: '/#catalog', label: 'Catalog' },
                { href: '/#awards', label: 'Awards' },
                { href: '/#perks', label: 'Perks' },
              ].map(({ href, label }) => (
                <a
                  key={label}
                  href={href}
                  className="text-white/50 text-sm font-bold tracking-wider uppercase hover:text-white transition-colors duration-300 cursor-hover relative group"
                >
                  {label}
                  <span className="absolute -bottom-0.5 left-0 w-0 h-[1px] bg-white group-hover:w-full transition-all duration-500" />
                </a>
              ))}
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-6">
              {/* Search trigger */}
              <button
                onClick={() => setSearchOpen(true)}
                className="text-white/50 hover:text-white transition-colors cursor-hover"
                title="Search (Ctrl+K)"
              >
                <Search className="h-5 w-5" />
              </button>

              {/* Wishlist */}
              <div className="relative">
                <button
                  onClick={() => setFavOpen(!favOpen)}
                  className="text-white/50 hover:text-[#ff0f7b] transition-colors cursor-hover relative"
                >
                  <Heart className={clsx("h-5 w-5 transition-all", favorites.length > 0 && "fill-[#ff0f7b] text-[#ff0f7b]")} />
                  {favorites.length > 0 && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute -top-2 -right-2 bg-[#ff0f7b] text-white text-[10px] font-black w-4 h-4 flex items-center justify-center rounded-full"
                    >
                      {favorites.length}
                    </motion.span>
                  )}
                </button>

                {/* Wishlist popover */}
                <AnimatePresence>
                  {favOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="absolute right-0 top-10 w-72 bg-[#0d0e15] border border-white/10 shadow-2xl z-50 p-4"
                    >
                      <p className="text-[10px] text-white/30 tracking-widest uppercase font-bold mb-3">Wishlist ({favorites.length})</p>
                      {favorites.length === 0 ? (
                        <p className="text-white/30 text-sm text-center py-4">Nothing saved yet</p>
                      ) : (
                        <div className="flex flex-col gap-2 max-h-64 overflow-y-auto">
                          {favorites.map(p => (
                            <div key={p.id} className="flex items-center gap-3 p-2 hover:bg-white/5 transition-colors">
                              <img src={p.image} alt={p.name} className="w-10 h-10 object-contain mix-blend-screen filter grayscale" />
                              <div className="flex-1 min-w-0">
                                <p className="text-white text-xs font-bold truncate">{p.name}</p>
                                <p className="text-[#ff0f7b] text-xs font-black">${p.student_price_usd}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Auth */}
              {user ? (
                <div className="flex items-center gap-4">
                  {(user?.email === 'admin@scholarsarsenal.com' || 
                    user?.email === 'siddhantsinhraj@gmail.com' || 
                    user?.email === 'rajsiddhantsinh2706@gmail.com' ||
                    user?.email === 'salaviyadhruv107@gmail.com' ||
                    user?.email?.toLowerCase().includes('admin')) && (
                    <a href="/admin-vault" className="text-scholar-gold hover:text-yellow-400 transition-colors cursor-hover" title="Admin Vault">
                      <ShieldCheck className="h-5 w-5" />
                    </a>
                  )}
                  <a href="/orders" className="text-white/50 hover:text-white transition-colors cursor-hover" title="My Orders">
                    <Package className="h-5 w-5" />
                  </a>
                  <span className="text-xs font-bold text-white/50 truncate max-w-[100px] hidden md:block">{user.email.split('@')[0]}</span>
                  <button onClick={signOut} className="text-white/50 hover:text-[#ff0f7b] transition-colors cursor-hover" title="Sign Out">
                    <LogOut className="h-5 w-5" />
                  </button>
                </div>
              ) : (
                <button onClick={openAuthModal} className="text-white/50 hover:text-white transition-colors cursor-hover flex items-center gap-1.5">
                  <User className="h-5 w-5" />
                  <span className="text-xs font-bold uppercase tracking-wider hidden md:block">Sign In</span>
                </button>
              )}

              {/* Cart */}
              <button
                className="relative cursor-hover"
                onClick={openCart}
              >
                <ShoppingCart className="h-5 w-5 text-white/50 hover:text-white transition-colors" />
                {count > 0 && (
                  <motion.span
                    key={count}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-2 -right-2 bg-white text-black text-[10px] font-black w-4 h-4 flex items-center justify-center rounded-full"
                  >
                    {count}
                  </motion.span>
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
