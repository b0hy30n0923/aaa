import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Cursor from './components/Cursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import ProjectGallery from './components/ProjectGallery';
import About from './components/About';
import Services from './components/Services';
import Contact from './components/Contact';
import Footer from './components/Footer';

const ease = [0.16, 1, 0.3, 1];

function IntroLoader({ onComplete }) {
  return (
    <motion.div
      className="fixed inset-0 z-[100] bg-black flex items-center justify-center"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, delay: 0.1, ease }}
    >
      {/* Horizontal lines */}
      <motion.div
        className="absolute top-1/2 left-0 right-0 h-px bg-white/5"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.2, delay: 0.1, ease }}
        style={{ originX: 0 }}
      />

      <div className="relative flex flex-col items-center gap-6">
        {/* Studio name reveal */}
        <div className="overflow-hidden">
          <motion.h1
            className="text-white text-[clamp(1.5rem,4vw,3rem)] font-extralight tracking-[0.3em] uppercase"
            initial={{ y: '120%' }}
            animate={{ y: '0%' }}
            transition={{ duration: 1, delay: 0.3, ease }}
          >
            Makes
          </motion.h1>
        </div>

        <div className="overflow-hidden">
          <motion.p
            className="text-white/40 text-[10px] tracking-[0.5em] uppercase font-light"
            initial={{ y: '120%' }}
            animate={{ y: '0%' }}
            transition={{ duration: 1, delay: 0.5, ease }}
          >
            Creative Studio
          </motion.p>
        </div>

        {/* Loading bar */}
        <motion.div
          className="w-24 h-px bg-white/10 mt-4 overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.4 }}
        >
          <motion.div
            className="h-full bg-white/50"
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: 1.2, delay: 0.8, ease: [0.4, 0, 0.2, 1] }}
            onAnimationComplete={onComplete}
          />
        </motion.div>
      </div>
    </motion.div>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Hide default cursor on desktop
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (mq.matches) {
      document.body.style.cursor = 'none';
    }
    return () => { document.body.style.cursor = ''; };
  }, []);

  return (
    <>
      <AnimatePresence mode="wait">
        {loading && <IntroLoader onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      <Cursor />

      {/* Film grain overlay */}
      <div className="noise-overlay" />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: loading ? 0 : 1 }}
        transition={{ duration: 1, delay: 0.2, ease }}
        className="min-h-screen bg-black"
      >
        <Navbar />

        <main>
          <Hero />
          <Marquee />
          <ProjectGallery />
          <About />
          <Services />
          <Contact />
        </main>

        <Footer />
      </motion.div>
    </>
  );
}
