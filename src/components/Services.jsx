import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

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
      className="border-b border-[#1A1A1A]"
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
    >
      <button
        className="w-full flex items-center justify-between py-7 text-left group"
        onClick={() => setOpen(!open)}
        data-hover
      >
        <div className="flex items-baseline gap-6">
          <span className="text-[#333] text-xs font-mono">{service.number}</span>
          <span className="text-white text-lg md:text-2xl font-light tracking-[-0.02em] group-hover:text-[#F5F5F5] transition-colors duration-300">
            {service.title}
          </span>
        </div>
        <motion.div
          className="w-8 h-8 border border-white/10 rounded-full flex items-center justify-center flex-shrink-0"
          animate={open ? { rotate: 45 } : { rotate: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
            <path d="M5 1V9M1 5H9" stroke="white" strokeWidth="1.2" strokeLinecap="round"/>
          </svg>
        </motion.div>
      </button>

      <motion.div
        initial={false}
        animate={{ height: open ? 'auto' : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="overflow-hidden"
      >
        <div className="pb-7 pl-14 md:pl-16">
          <p className="text-[#666] text-sm leading-relaxed mb-5 max-w-xl">{service.description}</p>
          <div className="flex flex-wrap gap-2">
            {service.tags.map((tag) => (
              <span key={tag} className="text-[10px] tracking-[0.15em] uppercase text-[#444] border border-[#222] px-3 py-1.5">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Services() {
  return (
    <section id="process" className="bg-black py-32 px-8 md:px-16 border-b border-[#1A1A1A]">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <motion.p
              className="text-[#444] text-xs tracking-[0.3em] uppercase mb-4 font-medium"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              What We Do
            </motion.p>
            <div className="overflow-hidden">
              <motion.h2
                className="text-[clamp(2rem,5vw,4rem)] font-light leading-none tracking-[-0.04em] text-white"
                initial={{ y: '110%' }}
                whileInView={{ y: '0%' }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              >
                Services
              </motion.h2>
            </div>
          </div>
        </div>

        <div>
          {services.map((service, i) => (
            <ServiceRow key={service.number} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
