import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';

const ease = [0.16, 1, 0.3, 1];

const services = [
  {
    number: '01',
    title: 'Brand Identity',
    description: 'Strategy, visual systems, and narrative that define who you are across every touchpoint.',
    tags: ['Logo Design', 'Visual Identity', 'Brand Strategy', 'Guidelines'],
  },
  {
    number: '02',
    title: 'Web Experience',
    description: 'Bespoke digital environments — immersive, fast, and built to perform at the highest level.',
    tags: ['UX/UI Design', 'Development', 'Motion', 'CMS Integration'],
  },
  {
    number: '03',
    title: 'Art Direction',
    description: 'Conceptual direction for campaigns, editorial shoots, and content across all media.',
    tags: ['Photography', 'Campaign Direction', 'Editorial', 'Styling'],
  },
  {
    number: '04',
    title: 'Motion & Film',
    description: 'Animated sequences, title design, and film production for brands with something to say.',
    tags: ['Animation', 'Title Design', 'Video Production', '3D'],
  },
];

function ServiceRow({ service, index }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });

  return (
    <motion.div
      ref={ref}
      className="border-b border-white/[0.04]"
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.08, ease }}
    >
      <button
        className="w-full flex items-center justify-between py-7 md:py-9 text-left group"
        onClick={() => setOpen(!open)}
        data-hover
      >
        <div className="flex items-baseline gap-5 md:gap-8">
          <span className="text-white/10 text-[10px] font-mono tracking-wider">{service.number}</span>
          <span className="text-white/80 group-hover:text-white text-lg md:text-2xl lg:text-3xl font-extralight tracking-[-0.02em] transition-colors duration-500">
            {service.title}
          </span>
        </div>
        <motion.div
          className="w-8 h-8 md:w-9 md:h-9 border border-white/[0.08] rounded-full flex items-center justify-center flex-shrink-0"
          animate={{
            rotate: open ? 45 : 0,
            borderColor: open ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.08)',
          }}
          transition={{ duration: 0.5, ease }}
        >
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
            <path d="M5 1V9M1 5H9" stroke="white" strokeWidth="1" strokeLinecap="round" opacity="0.5" />
          </svg>
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.6, ease }}
            className="overflow-hidden"
          >
            <div className="pb-8 pl-12 md:pl-20">
              <p className="text-white/25 text-[13px] leading-[1.8] mb-6 max-w-xl font-light">
                {service.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[9px] tracking-[0.2em] uppercase text-white/20 border border-white/[0.06] px-3 py-1.5"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function Services() {
  return (
    <section id="services" className="bg-black py-32 md:py-40 px-6 md:px-12 lg:px-16">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-20 gap-6">
          <div>
            <motion.div
              className="flex items-center gap-3 mb-5"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="w-6 h-px bg-white/15" />
              <p className="text-white/25 text-[10px] tracking-[0.35em] uppercase font-medium">
                What We Do
              </p>
            </motion.div>
            <div className="overflow-hidden">
              <motion.h2
                className="text-[clamp(2rem,5vw,4.5rem)] font-extralight leading-[0.9] tracking-[-0.05em] text-white"
                initial={{ y: '120%' }}
                whileInView={{ y: '0%' }}
                viewport={{ once: true }}
                transition={{ duration: 1.1, ease }}
              >
                Services
              </motion.h2>
            </div>
          </div>
        </div>

        {/* Top divider */}
        <motion.div
          className="h-px bg-white/[0.06] mb-0"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease }}
          style={{ originX: 0 }}
        />

        <div>
          {services.map((service, i) => (
            <ServiceRow key={service.number} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
