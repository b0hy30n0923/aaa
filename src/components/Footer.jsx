import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const ease = [0.16, 1, 0.3, 1];

const socialLinks = [
  { label: 'Instagram', href: '#' },
  { label: 'Twitter', href: '#' },
  { label: 'LinkedIn', href: '#' },
  { label: 'Behance', href: '#' },
];

export default function Footer() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });

  return (
    <footer ref={ref} className="bg-black px-6 md:px-12 lg:px-16 pt-12 pb-8 border-t border-white/[0.04]">
      <div className="flex flex-col gap-12">
        {/* Top row */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          {/* Logo */}
          <motion.span
            className="text-white/80 font-semibold tracking-[0.25em] uppercase text-[11px]"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, ease }}
          >
            Makes<span className="text-white/20 ml-1">Studio</span>
          </motion.span>

          {/* Social links */}
          <ul className="flex items-center gap-8">
            {socialLinks.map((link, i) => (
              <motion.li
                key={link.label}
                initial={{ opacity: 0, y: 8 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.06, duration: 0.7, ease }}
              >
                <a
                  href={link.href}
                  className="text-white/15 hover:text-white/50 text-[10px] tracking-[0.2em] uppercase transition-colors duration-500"
                  data-hover
                >
                  {link.label}
                </a>
              </motion.li>
            ))}
          </ul>
        </div>

        {/* Divider */}
        <motion.div
          className="h-px bg-white/[0.04]"
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : {}}
          transition={{ duration: 1.2, ease }}
          style={{ originX: 0 }}
        />

        {/* Bottom row */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <p className="text-white/10 text-[10px] tracking-[0.15em]">
            &copy; {new Date().getFullYear()} Makes Studio. All rights reserved.
          </p>
          <p className="text-white/10 text-[10px] tracking-[0.15em]">
            Designed with intention.
          </p>
        </div>
      </div>
    </footer>
  );
}
