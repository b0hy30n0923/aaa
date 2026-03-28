import { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const navLinks = ['Work', 'Studio', 'Process', 'Contact'];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  useEffect(() => {
    const unsub = scrollY.on('change', (y) => setScrolled(y > 60));
    return unsub;
  }, [scrollY]);

  return (
    <>
      <motion.nav
        className="fixed top-0 left-0 right-0 z-50 px-8 md:px-16 py-6 flex items-center justify-between"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Backdrop blur border on scroll */}
        <motion.div
          className="absolute inset-0 border-b border-white/5"
          initial={{ opacity: 0 }}
          animate={{ opacity: scrolled ? 1 : 0 }}
          transition={{ duration: 0.4 }}
          style={{
            background: scrolled ? 'rgba(0,0,0,0.85)' : 'transparent',
            backdropFilter: scrolled ? 'blur(12px)' : 'none',
          }}
        />

        {/* Logo */}
        <a href="#" className="relative z-10 text-white font-semibold tracking-[0.2em] uppercase text-sm">
          Makes Studio
        </a>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-10 relative z-10">
          {navLinks.map((link, i) => (
            <motion.li
              key={link}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.07, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <a
                href={`#${link.toLowerCase()}`}
                className="text-[#888] hover:text-white text-xs tracking-[0.15em] uppercase transition-colors duration-300"
              >
                {link}
              </a>
            </motion.li>
          ))}
        </ul>

        {/* CTA */}
        <motion.a
          href="#contact"
          className="hidden md:flex relative z-10 text-xs tracking-[0.15em] uppercase border border-white/20 text-white px-5 py-2.5 hover:bg-white hover:text-black transition-all duration-300"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          Let's Talk
        </motion.a>

        {/* Mobile Hamburger */}
        <button
          className="relative z-10 md:hidden flex flex-col gap-1.5 p-1"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <motion.span
            className="block w-6 h-px bg-white origin-center"
            animate={menuOpen ? { rotate: 45, y: 5 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.3 }}
          />
          <motion.span
            className="block w-6 h-px bg-white origin-center"
            animate={menuOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.3 }}
          />
          <motion.span
            className="block w-6 h-px bg-white origin-center"
            animate={menuOpen ? { rotate: -45, y: -5 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.3 }}
          />
        </button>
      </motion.nav>

      {/* Mobile Menu */}
      <motion.div
        className="fixed inset-0 z-40 bg-black flex flex-col items-center justify-center md:hidden"
        initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
        animate={menuOpen
          ? { opacity: 1, clipPath: 'inset(0 0 0% 0)' }
          : { opacity: 0, clipPath: 'inset(0 0 100% 0)' }
        }
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <ul className="flex flex-col items-center gap-8">
          {navLinks.map((link, i) => (
            <motion.li
              key={link}
              initial={{ opacity: 0, y: 20 }}
              animate={menuOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ delay: menuOpen ? 0.1 + i * 0.07 : 0, duration: 0.5 }}
            >
              <a
                href={`#${link.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
                className="text-4xl font-light text-white tracking-widest uppercase"
              >
                {link}
              </a>
            </motion.li>
          ))}
        </ul>
      </motion.div>
    </>
  );
}
