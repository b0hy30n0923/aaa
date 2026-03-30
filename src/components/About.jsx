import { useRef } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';

const ease = [0.16, 1, 0.3, 1];

const stats = [
  { value: '08', suffix: '+', label: 'Years of Practice' },
  { value: '120', suffix: '+', label: 'Projects Delivered' },
  { value: '40', suffix: '+', label: 'Global Clients' },
];

function RevealText({ children, delay = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  return (
    <div ref={ref} className="overflow-hidden">
      <motion.div
        initial={{ y: '120%', rotate: 2 }}
        animate={inView ? { y: '0%', rotate: 0 } : {}}
        transition={{ duration: 1.1, delay, ease }}
      >
        {children}
      </motion.div>
    </div>
  );
}

function StatItem({ stat, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });

  return (
    <motion.div
      ref={ref}
      className="py-8 md:py-10 border-b border-white/[0.04] last:border-none"
      initial={{ opacity: 0, x: 40 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.12, ease }}
    >
      <div className="flex items-baseline gap-1 mb-2">
        <span className="text-[clamp(2.5rem,5vw,5rem)] font-extralight text-white tracking-[-0.05em] leading-none">
          {stat.value}
        </span>
        <span className="text-white/30 text-xl md:text-2xl font-extralight">{stat.suffix}</span>
      </div>
      <p className="text-white/20 text-[9px] tracking-[0.25em] uppercase font-medium">{stat.label}</p>
    </motion.div>
  );
}

export default function About() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const bgOpacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  return (
    <section
      id="studio"
      ref={sectionRef}
      className="relative bg-black py-32 md:py-44 px-6 md:px-12 lg:px-16 border-y border-white/[0.04]"
    >
      {/* Subtle background shift */}
      <motion.div
        className="absolute inset-0 bg-[#050505] pointer-events-none"
        style={{ opacity: bgOpacity }}
      />

      <div className="relative z-10 grid md:grid-cols-2 gap-16 md:gap-24 lg:gap-32 items-start">
        {/* Left column */}
        <div>
          <motion.div
            className="flex items-center gap-3 mb-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="w-6 h-px bg-white/15" />
            <p className="text-white/25 text-[10px] tracking-[0.35em] uppercase font-medium">
              About the Studio
            </p>
          </motion.div>

          <RevealText>
            <h2 className="text-[clamp(2rem,4.5vw,4rem)] font-extralight leading-[1.05] tracking-[-0.04em] text-white mb-8">
              We craft experiences
              <br />
              <span className="text-white/40 italic">that leave a mark.</span>
            </h2>
          </RevealText>

          <motion.p
            className="text-white/25 text-[13px] leading-[2] font-light mb-10 max-w-lg"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.3, ease }}
          >
            Makes Studio is a multidisciplinary creative studio working at the
            intersection of design, technology, and culture. We partner with
            forward-thinking brands to build identities, digital experiences,
            and visual systems that endure.
          </motion.p>

          <motion.a
            href="#services"
            className="group inline-flex items-center gap-4 text-[10px] tracking-[0.2em] uppercase text-white/40 hover:text-white transition-colors duration-500"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5 }}
            data-hover
          >
            <span className="relative overflow-hidden h-px w-10 bg-white/10">
              <span className="absolute inset-0 bg-white translate-x-[-101%] group-hover:translate-x-0 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]" />
            </span>
            Our Process
          </motion.a>
        </div>

        {/* Right column — stats */}
        <div className="border-l border-white/[0.06] pl-8 md:pl-12 lg:pl-16">
          {stats.map((stat, i) => (
            <StatItem key={stat.label} stat={stat} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
