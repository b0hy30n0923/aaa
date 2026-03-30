import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = ['Work', 'Studio', 'Services', 'Contact'];
const ease = [0.16, 1, 0.3, 1];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  return (
    <>
      <motion.nav
        className="fixed top-0 left-0 right-0 z-50 px-6 md:px-12 lg:px-16 py-5 flex items-center justify-between"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.2, ease }}
      >
        {/* Backdrop */}
        <motion.div
          className="absolute inset-0 border-b border-white/[0.04]"
          animate={{
            backgroundColor: scrolled ? 'rgba(0,0,0,0.9)' : 'transparent',
            backdropFilter: scrolled ? 'blur(20px)' : 'blur(0px)',
          }}
          transition={{ duration: 0.5 }}
        />

        {/* Logo */}
        <a
          href="#"
          className="relative z-10 text-white font-semibold tracking-[0.25em] uppercase text-[11px]"
          data-hover
        >
          Makes<span className="text-white/30 ml-1">Studio</span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-10 relative z-10">
          {navLinks.map((link, i) => (
            <motion.li
              key={link}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.06, duration: 0.7, ease }}
            >
              <a
                href={`#${link.toLowerCase()}`}
                className="relative text-white/40 hover:text-white text-[10px] tracking-[0.2em] uppercase transition-colors duration-500 group"
                data-hover
              >
                {link}
                <span className="absolute -bottom-1 left-0 w-full h-px bg-white scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              </a>
            </motion.li>
          ))}
        </ul>

        {/* CTA */}
        <motion.a
          href="#contact"
          className="hidden md:flex relative z-10 text-[10px] tracking-[0.2em] uppercase border border-white/15 text-white/80 px-6 py-2.5 hover:bg-white hover:text-black transition-all duration-500"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.7 }}
          data-hover
        >
          Let's Talk
        </motion.a>

        {/* Mobile Hamburger */}
        <button
          className="relative z-10 md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <motion.span
            className="block w-5 h-px bg-white origin-center"
            animate={menuOpen ? { rotate: 45, y: 4 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.4, ease }}
          />
          <motion.span
            className="block w-5 h-px bg-white origin-center"
            animate={menuOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.3 }}
          />
          <motion.span
            className="block w-5 h-px bg-white origin-center"
            animate={menuOpen ? { rotate: -45, y: -4 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.4, ease }}
          />
        </button>
      </motion.nav>

      {/* Full-screen Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-black flex flex-col items-center justify-center md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease }}
          >
            <ul className="flex flex-col items-center gap-10">
              {navLinks.map((link, i) => (
                <div key={link} className="overflow-hidden">
                  <motion.li
                    initial={{ y: '100%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    exit={{ y: '-100%', opacity: 0 }}
                    transition={{ delay: 0.05 + i * 0.06, duration: 0.7, ease }}
                  >
                    <a
                      href={`#${link.toLowerCase()}`}
                      onClick={() => setMenuOpen(false)}
                      className="text-5xl font-extralight text-white tracking-[0.1em] uppercase"
                      data-hover
                    >
                      {link}
                    </a>
                  </motion.li>
                </div>
              ))}
            </ul>

            <motion.div
              className="absolute bottom-12 flex flex-col items-center gap-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              <a
                href="mailto:hello@makesstudio.co"
                className="text-white/30 text-[10px] tracking-[0.2em] uppercase"
              >
                hello@makesstudio.co
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
