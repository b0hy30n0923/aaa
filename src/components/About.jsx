import { useRef } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';

const stats = [
  { value: '08+', label: 'Years of practice' },
  { value: '120+', label: 'Projects delivered' },
  { value: '40+', label: 'Global clients' },
];

function RevealText({ children, delay = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  return (
    <div ref={ref} className="overflow-hidden">
      <motion.div
        initial={{ y: '110%', skewY: 2 }}
        animate={inView ? { y: '0%', skewY: 0 } : {}}
        transition={{ duration: 1, delay, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
}

export default function About() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const x = useTransform(scrollYProgress, [0, 1], ['3%', '-3%']);

  return (
    <section id="studio" ref={sectionRef} className="bg-[#0a0a0a] py-32 px-8 md:px-16 border-b border-[#1A1A1A]">
      <div className="grid md:grid-cols-2 gap-16 md:gap-32 items-center">
        {/* Left column */}
        <div>
          <motion.p
            className="text-[#444] text-xs tracking-[0.3em] uppercase mb-8 font-medium"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            About the Studio
          </motion.p>

          <RevealText>
            <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-light leading-[1.1] tracking-[-0.03em] text-white mb-8">
              We craft experiences that leave a mark.
            </h2>
          </RevealText>

          <motion.p
            className="text-[#666] text-sm leading-[1.8] font-light mb-10"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Makes Studio is a multidisciplinary creative studio working at the
            intersection of design, technology, and culture. We partner with
            forward-thinking brands to build identities, digital experiences,
            and visual systems that endure.
          </motion.p>

          <motion.a
            href="#contact"
            className="group inline-flex items-center gap-3 text-xs tracking-[0.15em] uppercase text-white"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5 }}
            data-hover
          >
            <span className="relative overflow-hidden h-px w-10 bg-white/20">
              <span className="absolute inset-0 bg-white translate-x-[-101%] group-hover:translate-x-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]" />
            </span>
            Our Process
          </motion.a>
        </div>

        {/* Right column — stats */}
        <div className="flex flex-col gap-0 border-l border-[#1A1A1A] pl-10 md:pl-16">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="py-8 border-b border-[#1A1A1A] last:border-none"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="text-[clamp(2.5rem,5vw,5rem)] font-extralight text-white tracking-[-0.04em] leading-none mb-2">
                {stat.value}
              </p>
              <p className="text-[#444] text-xs tracking-[0.2em] uppercase">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
