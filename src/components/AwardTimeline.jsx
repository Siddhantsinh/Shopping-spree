import { useRef } from 'react';
import { motion } from 'framer-motion';

const timelineData = [
  { year: "2026", product: "LACONIC Solid Write", award: "ISOT Grand Prize", why: "Zero-gravity ink flow mechanism" },
  { year: "2025", product: "Pilot Vanishing Point", award: "ISOT Grand Prize", why: "Click mechanism perfection" },
  { year: "2024", product: "Kuru Toga Dive", award: "ISOT Grand Prize", why: "Auto-lead extension" },
  { year: "2023", product: "Rotring 800", award: "iF Design", why: "Full metal body retractable" },
];

export default function AwardTimeline() {
  const scrollRef = useRef(null);

  return (
    <section id="awards" className="py-24 bg-paper-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <h2 className="text-4xl font-headings text-oxford-blue mb-4">A History of Excellence</h2>
        <p className="text-gray-600 font-sans">Swipe to explore the legacy of stationery innovation.</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Scrollable Container */}
        <motion.div 
          ref={scrollRef}
          className="flex space-x-6 overflow-x-auto pb-8 snap-x snap-mandatory hide-scrollbar"
        >
          {timelineData.map((item, idx) => (
            <div key={idx} className="flex-none w-80 snap-center">
              <div className="bg-white border border-gray-100 p-8 rounded-3xl shadow-sm hover:shadow-lg transition-shadow">
                <div className="text-5xl font-headings font-black text-gray-200 mb-4">{item.year}</div>
                <h3 className="text-xl font-bold text-oxford-blue mb-2">{item.product}</h3>
                <div className="inline-block bg-scholar-gold/10 text-scholar-gold px-3 py-1 rounded-full text-sm font-bold mb-4">
                  {item.award}
                </div>
                <p className="text-gray-600 font-sans text-sm">" {item.why} "</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
