import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const HEADLINE_WORDS = ['Craft.', 'Vision.', 'Impact.'];

function AnimatedWord({ word, delay }) {
  return (
    <span className="overflow-hidden inline-block leading-none">
      <motion.span
        className="inline-block"
        initial={{ y: '110%', skewY: 4 }}
        animate={{ y: '0%', skewY: 0 }}
        transition={{ duration: 1.1, delay, ease: [0.16, 1, 0.3, 1] }}
      >
        {word}
      </motion.span>
    </span>
  );
}

export default function Hero() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative h-screen flex flex-col items-start justify-end px-8 md:px-16 pb-16 overflow-hidden"
    >
      {/* Background ambient glow */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ scale }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
      >
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(255,255,255,0.025) 0%, transparent 70%)',
          }}
        />
      </motion.div>

      {/* Scroll-parallax text block */}
      <motion.div style={{ y: textY, opacity }} className="relative z-10 w-full">
        {/* Overline */}
        <motion.p
          className="text-[#555] text-xs tracking-[0.3em] uppercase mb-8 font-medium"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          Creative Studio — Est. 2024
        </motion.p>

        {/* Main headline */}
        <h1 className="text-[clamp(3.5rem,10vw,10rem)] font-light leading-[0.92] tracking-[-0.04em] text-white mb-10">
          {HEADLINE_WORDS.map((word, i) => (
            <span key={word} className="block">
              <AnimatedWord word={word} delay={0.4 + i * 0.12} />
            </span>
          ))}
        </h1>

        {/* Subline row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <motion.p
            className="max-w-sm text-[#666] text-sm leading-relaxed font-light"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            We design and build premium digital experiences for
            brands that refuse to be ordinary.
          </motion.p>

          <motion.div
            className="flex items-center gap-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.05, ease: [0.16, 1, 0.3, 1] }}
          >
            <a
              href="#work"
              className="group flex items-center gap-3 text-white text-xs tracking-[0.15em] uppercase"
            >
              <span className="relative overflow-hidden h-px w-10 bg-white/30">
                <span className="absolute inset-0 bg-white translate-x-[-101%] group-hover:translate-x-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]" />
              </span>
              View Work
            </a>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute right-8 md:right-16 bottom-16 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
      >
        <span className="text-[#444] text-[10px] tracking-[0.2em] uppercase [writing-mode:vertical-lr]">Scroll</span>
        <motion.div
          className="w-px h-12 bg-gradient-to-b from-white/40 to-transparent"
          animate={{ scaleY: [1, 0.5, 1], opacity: [0.4, 0.8, 0.4] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>

      {/* Bottom border line */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-px bg-[#1A1A1A]"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 1.2, duration: 1, ease: [0.16, 1, 0.3, 1] }}
        style={{ originX: 0 }}
      />
    </section>
  );
}
