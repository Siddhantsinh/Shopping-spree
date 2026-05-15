import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

const FACES = [
  {
    label: "Men's Streetwear",   price: "$45",  bg: "from-[#ff0f7b] to-[#ff6b9d]",   emoji: "👕",
    transform: "rotateY(0deg)   translateZ(140px)",
  },
  {
    label: "Women's Fashion",    price: "$38",  bg: "from-[#f89b29] to-[#fbc56a]",   emoji: "👗",
    transform: "rotateY(90deg)  translateZ(140px)",
  },
  {
    label: "Electronics",        price: "$89",  bg: "from-[#00C9FF] to-[#6affdb]",   emoji: "💻",
    transform: "rotateY(180deg) translateZ(140px)",
  },
  {
    label: "Fine Jewellery",     price: "$695", bg: "from-[#ffd700] to-[#fff08a]",   emoji: "💍",
    transform: "rotateY(270deg) translateZ(140px)",
  },
  {
    label: "Sport Accessories",  price: "$27",  bg: "from-[#92FE9D] to-[#9effcf]",   emoji: "🏋️",
    transform: "rotateX(90deg)  translateZ(140px)",
  },
  {
    label: "Casual Outfits",     price: "$52",  bg: "from-[#c084fc] to-[#e4b0ff]",   emoji: "🧥",
    transform: "rotateX(-90deg) translateZ(140px)",
  },
];

export default function HeroWithPenShowcase() {
  const containerRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  // Spring-smooth scroll value
  const smoothScroll = useSpring(scrollYProgress, { stiffness: 60, damping: 20 });

  // Update active product label
  useEffect(() => {
    return scrollYProgress.on('change', v => {
      setActiveIdx(Math.min(Math.floor(v * 4), 3));
    });
  }, [scrollYProgress]);

  // Transform scroll → cube rotation
  const rotateY = useTransform(smoothScroll, [0, 1], [0, 720]);
  const rotateX = useTransform(smoothScroll, [0, 1], [0, 180]);
  const heroScale = useTransform(smoothScroll, [0, 0.8], [1, 0.85]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0]);

  const activeColor = FACES[Math.min(activeIdx, FACES.length - 1)];

  return (
    <motion.section
      ref={containerRef}
      className="relative bg-[#05050f]"
      style={{ height: '220vh' }}
    >
      <motion.div
        className="sticky top-0 h-screen overflow-hidden flex items-center justify-center"
        style={{ opacity: heroOpacity }}
      >
        {/* Ambient gradient blobs */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            className="absolute top-1/4 left-1/4 w-[700px] h-[700px] rounded-full mix-blend-screen filter blur-[200px] opacity-25"
            style={{ background: '#ff0f7b' }}
            animate={{ scale: [1, 1.3, 1], rotate: [0, 180, 360] }}
            transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
          />
          <motion.div
            className="absolute bottom-1/4 right-1/4 w-[700px] h-[700px] rounded-full mix-blend-screen filter blur-[200px] opacity-20"
            style={{ background: '#00C9FF' }}
            animate={{ scale: [1.3, 1, 1.3], rotate: [360, 180, 0] }}
            transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
          />
        </div>

        {/* Giant background text */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
          <h1
            className="font-black uppercase leading-none tracking-tighter text-white"
            style={{
              fontSize: 'clamp(120px, 22vw, 320px)',
              mixBlendMode: 'overlay',
              opacity: 0.5,
            }}
          >
            SHOP
          </h1>
        </div>

        {/* ─── CSS 3D CUBE ─────────────────────────────────────── */}
        <motion.div
          className="relative z-20 flex items-center justify-center"
          style={{ scale: heroScale }}
        >
          <motion.div
            style={{
              width: 280,
              height: 280,
              transformStyle: 'preserve-3d',
              perspective: 1000,
              rotateY,
              rotateX,
            }}
          >
            {FACES.map((face, i) => (
              <div
                key={i}
                className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${face.bg} flex flex-col items-center justify-center gap-4 border-2 border-white/20 shadow-2xl`}
                style={{ transform: face.transform, backfaceVisibility: 'hidden' }}
              >
                <span className="text-7xl drop-shadow-2xl">{face.emoji}</span>
                <div className="text-center px-4">
                  <p className="text-white font-black text-lg leading-tight">{face.label}</p>
                  <p className="text-white/70 font-bold text-sm mt-1">From {face.price}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Bottom strip — product label */}
        <div className="absolute bottom-10 left-0 right-0 z-30 px-6 md:px-12 flex items-end justify-between max-w-7xl mx-auto">
          <div>
            <motion.p
              key={activeIdx}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="text-[9px] tracking-[0.5em] uppercase font-black mb-1"
              style={{ color: '#ff0f7b' }}
            >
              Now Showing
            </motion.p>
            <motion.p
              key={`title-${activeIdx}`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45 }}
              className="text-3xl md:text-4xl font-black text-white tracking-tight"
            >
              {FACES[Math.min(activeIdx, FACES.length - 1)].label}
            </motion.p>
          </div>

          <motion.a
            href="#catalog"
            className="cursor-hover flex flex-col items-center gap-2 text-white/40 hover:text-white transition-colors duration-500"
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
          >
            <span className="text-[8px] tracking-[0.5em] uppercase font-bold">Scroll</span>
            <div className="w-px h-12 bg-gradient-to-b from-white/40 to-transparent" />
          </motion.a>
        </div>

        {/* Progress dots — right rail */}
        <div className="absolute right-5 top-1/2 -translate-y-1/2 z-30 flex flex-col gap-2.5">
          {[0,1,2,3].map(i => (
            <motion.div
              key={i}
              animate={{
                height: i === activeIdx ? 24 : 6,
                backgroundColor: i === activeIdx ? '#ff0f7b' : 'rgba(255,255,255,0.2)',
              }}
              transition={{ duration: 0.4 }}
              className="w-1 rounded-full"
            />
          ))}
        </div>

        {/* Top brand tag */}
        <div className="absolute top-28 left-6 md:left-12 z-30 flex items-center gap-3 opacity-40">
          <div className="w-6 h-px bg-white" />
          <span className="text-[9px] tracking-[0.6em] uppercase font-bold text-white">
            SHOPPING SPREE · Live Catalog
          </span>
        </div>
      </motion.div>
    </motion.section>
  );
}
