import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Preloader({ onComplete }) {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let start = 0;
    const duration = 2200;
    const stepTime = duration / 100;

    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start >= 100) {
        clearInterval(timer);
        setTimeout(() => {
          setDone(true);
          setTimeout(onComplete, 900);
        }, 200);
      }
    }, stepTime);
    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[99999] bg-[#05050f] flex flex-col items-center justify-center"
        >
          {/* Animated gradient blobs */}
          <motion.div
            className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-[#ff0f7b] rounded-full mix-blend-screen filter blur-[200px] opacity-30"
            animate={{ scale: [1, 1.2, 1], rotate: [0, 180, 360] }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          />
          <motion.div
            className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-[#00C9FF] rounded-full mix-blend-screen filter blur-[200px] opacity-20"
            animate={{ scale: [1.2, 1, 1.2], rotate: [360, 180, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
          />

          {/* Brand name */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative z-10 text-center"
          >
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter uppercase text-white mb-4">
              Shopping <span className="text-gradient-gold">Spree</span>
            </h1>
            <p className="text-white/30 text-xs tracking-[0.5em] uppercase font-mono">Premium Global Catalog</p>
          </motion.div>

          {/* Counter */}
          <div className="absolute bottom-16 left-0 right-0 flex flex-col items-center gap-4 px-12 z-10">
            <div className="w-full max-w-md bg-white/5 h-[1px] relative overflow-hidden">
              <motion.div
                className="absolute left-0 top-0 h-full bg-gradient-to-r from-[#ff0f7b] to-[#00C9FF]"
                style={{ width: `${count}%` }}
                transition={{ ease: "linear" }}
              />
            </div>
            <div className="flex w-full max-w-md justify-between items-center">
              <span className="text-white/30 text-[10px] tracking-[0.3em] uppercase font-mono">Loading</span>
              <span className="text-white font-black font-mono text-2xl tabular-nums">{String(count).padStart(3, '0')}</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
