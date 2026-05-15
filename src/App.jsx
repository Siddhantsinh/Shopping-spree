import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Home from './pages/Home';
import ProductPage from './pages/ProductPage';
import PolicyPage from './pages/PolicyPage';
import ContactPage from './pages/ContactPage';
import Register from './pages/Register';
import Navbar from './components/Navbar';
import CheckoutModal from './components/CheckoutModal';
import AuthModal from './components/AuthModal';
import AdminPanel from './components/AdminPanel';
import CustomCursor from './components/CustomCursor';
import Preloader from './components/Preloader';
import OrderDashboard from './pages/OrderDashboard';
import SignUp from './pages/SignUp';

import { useCart } from './store/useCart';

function PageTransition({ children }) {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

function AppContent() {
  const location = useLocation();
  const isCartOpen = useCart((state) => state.isCartOpen);
  const closeCart = useCart((state) => state.closeCart);

  return (
    <div className="min-h-screen bg-[#05050f] font-sans text-white overflow-hidden" style={{ cursor: 'none' }}>
      <CustomCursor />
      <Navbar />
      <AuthModal />
      <CheckoutModal isOpen={isCartOpen} onClose={closeCart} />
      <PageTransition>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/product/:id" element={<ProductPage />} />
          <Route path="/policy/:id" element={<PolicyPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/register" element={<Register />} />
          <Route path="/signup" element={<SignUp />} />

          <Route path="/orders" element={<OrderDashboard />} />
          <Route path="/admin-vault" element={<AdminPanel />} />
        </Routes>
      </PageTransition>
    </div>
  );
}

function App() {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      <AnimatePresence>
        {!loaded && <Preloader key="preloader" onComplete={() => setLoaded(true)} />}
      </AnimatePresence>
      {loaded && (
        <Router>
          <AppContent />
        </Router>
      )}
    </>
  );
}

export default App;
