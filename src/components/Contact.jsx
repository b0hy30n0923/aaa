import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section id="contact" ref={ref} className="bg-[#050505] py-40 px-8 md:px-16 border-b border-[#1A1A1A] overflow-hidden">
      <div className="max-w-5xl mx-auto text-center relative">
        {/* Large background text */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 1.5, delay: 0.2 }}
        >
          <span className="text-[clamp(6rem,20vw,18rem)] font-bold text-white/[0.015] leading-none tracking-[-0.05em] whitespace-nowrap">
            MAKES
          </span>
        </motion.div>

        <motion.p
          className="text-[#444] text-xs tracking-[0.3em] uppercase mb-8 font-medium"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8 }}
        >
          Get in Touch
        </motion.p>

        <div className="overflow-hidden mb-6">
          <motion.h2
            className="text-[clamp(2.5rem,6vw,7rem)] font-light leading-[1.0] tracking-[-0.04em] text-white"
            initial={{ y: '110%' }}
            animate={inView ? { y: '0%' } : {}}
            transition={{ duration: 1.1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            Ready to create
            <br />
            <em className="font-light not-italic text-[#555]">something great?</em>
          </motion.h2>
        </div>

        <motion.p
          className="text-[#555] text-sm leading-relaxed max-w-md mx-auto mb-14"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          We take on a limited number of projects each year.
          Reach out and let's see if we're the right fit.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <a
            href="mailto:hello@makesstudio.co"
            className="inline-flex items-center gap-3 bg-white text-black px-8 py-4 text-xs tracking-[0.2em] uppercase font-medium hover:bg-[#F5F5F5] transition-colors duration-300"
            data-hover
          >
            Send a Message
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M1 11L11 1M11 1H1M11 1V11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
          <a
            href="mailto:hello@makesstudio.co"
            className="text-[#555] text-xs tracking-[0.15em] uppercase hover:text-white transition-colors duration-300"
            data-hover
          >
            hello@makesstudio.co
          </a>
        </motion.div>
      </div>
    </section>
  );
}
