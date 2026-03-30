import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const ease = [0.16, 1, 0.3, 1];

function SplitReveal({ children, delay = 0, className = '' }) {
  return (
    <span className="overflow-hidden inline-block leading-none">
      <motion.span
        className={`inline-block ${className}`}
        initial={{ y: '120%', rotate: 3 }}
        animate={{ y: '0%', rotate: 0 }}
        transition={{ duration: 1.2, delay, ease }}
      >
        {children}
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

  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '40%']);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const lineScale = useTransform(scrollYProgress, [0, 0.5], [1, 0.3]);

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative h-screen flex flex-col justify-end px-6 md:px-12 lg:px-16 pb-12 md:pb-16 overflow-hidden"
    >
      {/* Ambient radial glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[1200px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(255,255,255,0.02) 0%, transparent 60%)',
          }}
        />
      </div>

      {/* Large decorative year */}
      <motion.div
        className="absolute top-1/2 right-6 md:right-16 -translate-y-1/2 pointer-events-none select-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2, delay: 1.2 }}
      >
        <span className="text-[clamp(8rem,20vw,22rem)] font-black text-white/[0.015] leading-none tracking-[-0.05em] [writing-mode:vertical-lr]">
          '24
        </span>
      </motion.div>

      {/* Main content */}
      <motion.div style={{ y: textY, opacity }} className="relative z-10 w-full max-w-[90vw]">
        {/* Overline */}
        <motion.div
          className="flex items-center gap-4 mb-8 md:mb-12"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.3, ease }}
        >
          <motion.span
            className="w-8 md:w-12 h-px bg-white/20"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, delay: 0.5, ease }}
            style={{ originX: 0 }}
          />
          <p className="text-white/30 text-[10px] md:text-[11px] tracking-[0.4em] uppercase font-medium">
            Creative Studio — Est. 2024
          </p>
        </motion.div>

        {/* Headline */}
        <h1 className="text-[clamp(3rem,11vw,12rem)] font-extralight leading-[0.88] tracking-[-0.05em] text-white mb-8 md:mb-14">
          <span className="block">
            <SplitReveal delay={0.5}>We</SplitReveal>{' '}
            <SplitReveal delay={0.57}>design</SplitReveal>
          </span>
          <span className="block">
            <SplitReveal delay={0.64} className="font-light italic text-white/60">
              experiences
            </SplitReveal>
          </span>
          <span className="block">
            <SplitReveal delay={0.71}>that</SplitReveal>{' '}
            <SplitReveal delay={0.78}>endure</SplitReveal>
            <SplitReveal delay={0.85} className="text-white/20">.</SplitReveal>
          </span>
        </h1>

        {/* Bottom row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <motion.p
            className="max-w-sm text-white/25 text-[13px] leading-[1.8] font-light"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1, ease }}
          >
            Multidisciplinary studio crafting premium digital
            identities and immersive brand worlds for those who
            refuse the ordinary.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.1, ease }}
          >
            <a
              href="#work"
              className="group inline-flex items-center gap-4 text-white/50 hover:text-white text-[10px] tracking-[0.25em] uppercase transition-colors duration-500"
              data-hover
            >
              <span className="relative overflow-hidden h-px w-10 bg-white/15">
                <span className="absolute inset-0 bg-white translate-x-[-101%] group-hover:translate-x-0 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]" />
              </span>
              Explore Work
            </a>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute right-6 md:right-12 lg:right-16 bottom-12 md:bottom-16 flex flex-col items-center gap-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <span className="text-white/15 text-[9px] tracking-[0.25em] uppercase [writing-mode:vertical-lr]">
          Scroll
        </span>
        <motion.div
          className="w-px h-16 bg-gradient-to-b from-white/20 to-transparent origin-top"
          animate={{ scaleY: [1, 0.4, 1], opacity: [0.3, 0.7, 0.3] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>

      {/* Bottom border */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-px bg-white/[0.06]"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 1.3, duration: 1.2, ease }}
        style={{ originX: 0 }}
      />
    </section>
  );
}
