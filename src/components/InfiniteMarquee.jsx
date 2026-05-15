import { motion } from 'framer-motion';

export default function InfiniteMarquee() {
  return (
    <div className="w-full bg-[#00C9FF] text-black overflow-hidden py-4 border-y border-white/20 select-none flex whitespace-nowrap">
      <motion.div
        initial={{ x: "0%" }}
        animate={{ x: "-50%" }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: 15
        }}
        className="flex gap-10 items-center whitespace-nowrap"
      >
        {/* Duplicate content twice to ensure seamless looping */}
        {[...Array(12)].map((_, i) => (
          <div key={i} className="flex items-center gap-10">
            <span className="font-headings font-black text-2xl lg:text-4xl tracking-tighter uppercase">NEW CURATION</span>
            <span className="text-2xl">⚡</span>
            <span className="font-headings font-black text-2xl lg:text-4xl tracking-tighter uppercase font-outline">LIVE FEED</span>
            <span className="text-2xl">✱</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
