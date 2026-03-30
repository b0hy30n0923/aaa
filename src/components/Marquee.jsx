import { motion } from 'framer-motion';

const items = [
  'Brand Identity',
  'Web Experiences',
  'Motion Design',
  'Art Direction',
  'Digital Strategy',
  'Editorial',
  'Packaging',
  'UI / UX',
];

export default function Marquee() {
  const doubled = [...items, ...items];

  return (
    <div className="py-6 border-y border-white/[0.04] overflow-hidden bg-black">
      <motion.div
        className="flex whitespace-nowrap"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 30, ease: 'linear', repeat: Infinity }}
      >
        {doubled.map((item, i) => (
          <span
            key={i}
            className="text-[10px] tracking-[0.3em] uppercase text-white/10 font-medium flex items-center shrink-0"
          >
            <span className="px-8 md:px-12">{item}</span>
            <span className="text-white/5 text-[6px]">&#9670;</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}
