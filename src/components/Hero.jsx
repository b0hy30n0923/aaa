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
      {/* Noise grain overlay */}
      <div className="absolute inset-0 noise-overlay pointer-events-none" />

      {/* Large background watermark */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 3, delay: 0.6 }}
      >
        <motion.span
          className="text-[clamp(12rem,36vw,34rem)] font-bold leading-none tracking-[-0.06em] text-white select-none"
          style={{ opacity: 0.018, scale }}
        >
          MAKES
        </motion.span>
      </motion.div>

      {/* Ambient radial glow */}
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
            background: 'radial-gradient(circle, rgba(255,255,255,0.022) 0%, transparent 70%)',
          }}
        />
      </motion.div>

      {/* Horizontal mid-divider */}
      <motion.div
        className="absolute left-8 md:left-16 right-8 md:right-16 h-px bg-[#111] pointer-events-none"
        style={{ top: '50%' }}
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: 1, opacity: 1 }}
        transition={{ duration: 1.6, delay: 1.0, ease: [0.16, 1, 0.3, 1], originX: 0 }}
      />

      {/* Top-right year detail */}
      <motion.div
        className="absolute top-[calc(50%+12px)] right-8 md:right-16 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
      >
        <span className="text-[#1C1C1C] text-[10px] font-mono tracking-[0.3em]">
          2024 — 2026
        </span>
      </motion.div>

      {/* Scroll-parallax text block */}
      <motion.div style={{ y: textY, opacity }} className="relative z-10 w-full">
        {/* Overline */}
        <motion.p
          className="text-[#444] text-[10px] tracking-[0.38em] uppercase mb-8 font-medium"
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
            className="max-w-sm text-[#555] text-sm leading-relaxed font-light"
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
              data-hover
            >
              <span className="relative overflow-hidden h-px w-10 bg-white/20">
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
        <span className="text-[#333] text-[10px] tracking-[0.2em] uppercase [writing-mode:vertical-lr]">Scroll</span>
        <motion.div
          className="w-px h-12 bg-gradient-to-b from-white/30 to-transparent"
          animate={{ scaleY: [1, 0.5, 1], opacity: [0.3, 0.7, 0.3] }}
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
