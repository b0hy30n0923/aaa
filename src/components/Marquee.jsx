import { motion } from 'framer-motion';

const items = [
  'Brand Identity', 'Web Experiences', 'Motion Design', 'Art Direction',
  'Digital Strategy', 'Editorial', 'Packaging', 'UI/UX',
];

export default function Marquee() {
  const doubledItems = [...items, ...items];

  return (
    <div className="py-8 border-y border-[#1A1A1A] overflow-hidden bg-black">
      <motion.div
        className="flex gap-16 whitespace-nowrap"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 20, ease: 'linear', repeat: Infinity }}
      >
        {doubledItems.map((item, i) => (
          <span
            key={i}
            className="text-xs tracking-[0.25em] uppercase text-[#333] font-medium flex items-center gap-16"
          >
            {item}
            <span className="text-[#222] mx-0">✦</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}
