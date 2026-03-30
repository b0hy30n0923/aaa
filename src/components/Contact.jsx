import { useRef } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';

const ease = [0.16, 1, 0.3, 1];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '-8%']);

  return (
    <section
      id="contact"
      ref={ref}
      className="relative bg-black py-40 md:py-52 px-6 md:px-12 lg:px-16 border-t border-white/[0.04] overflow-hidden"
    >
      {/* Massive background text */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
        style={{ y: bgY }}
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 2, delay: 0.3 }}
      >
        <span className="text-[clamp(8rem,25vw,24rem)] font-black text-white/[0.012] leading-none tracking-[-0.06em] whitespace-nowrap">
          MAKES
        </span>
      </motion.div>

      <div className="max-w-5xl mx-auto text-center relative z-10">
        <motion.div
          className="flex items-center gap-3 justify-center mb-8"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className="w-6 h-px bg-white/15" />
          <p className="text-white/25 text-[10px] tracking-[0.35em] uppercase font-medium">
            Get in Touch
          </p>
          <span className="w-6 h-px bg-white/15" />
        </motion.div>

        <div className="overflow-hidden mb-6">
          <motion.h2
            className="text-[clamp(2.5rem,7vw,8rem)] font-extralight leading-[0.95] tracking-[-0.05em] text-white"
            initial={{ y: '120%' }}
            animate={inView ? { y: '0%' } : {}}
            transition={{ duration: 1.2, delay: 0.1, ease }}
          >
            Ready to create
          </motion.h2>
        </div>
        <div className="overflow-hidden mb-10">
          <motion.h2
            className="text-[clamp(2.5rem,7vw,8rem)] font-extralight leading-[0.95] tracking-[-0.05em] text-white/30 italic"
            initial={{ y: '120%' }}
            animate={inView ? { y: '0%' } : {}}
            transition={{ duration: 1.2, delay: 0.18, ease }}
          >
            something great?
          </motion.h2>
        </div>

        <motion.p
          className="text-white/20 text-[13px] leading-[1.9] max-w-md mx-auto mb-14 font-light"
          initial={{ opacity: 0, y: 25 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.4, ease }}
        >
          We take on a limited number of projects each year.
          Reach out and let's see if we're the right fit.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-5"
          initial={{ opacity: 0, y: 25 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.6, ease }}
        >
          <a
            href="mailto:hello@makesstudio.co"
            className="group inline-flex items-center gap-3 bg-white text-black px-8 py-4 text-[10px] tracking-[0.25em] uppercase font-medium hover:bg-white/90 transition-all duration-500"
            data-hover
          >
            Send a Message
            <svg
              width="12" height="12" viewBox="0 0 12 12" fill="none"
              className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-400"
            >
              <path d="M1 11L11 1M11 1H3M11 1V9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
          <a
            href="mailto:hello@makesstudio.co"
            className="text-white/20 hover:text-white/50 text-[10px] tracking-[0.2em] uppercase transition-colors duration-500"
            data-hover
          >
            hello@makesstudio.co
          </a>
        </motion.div>
      </div>
    </section>
  );
}
