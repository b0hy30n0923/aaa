import { useEffect } from 'react';
import { motion } from 'framer-motion';
import Cursor from './components/Cursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import ProjectGallery from './components/ProjectGallery';
import About from './components/About';
import Services from './components/Services';
import Contact from './components/Contact';
import Footer from './components/Footer';

// Page entrance animation
const pageVariants = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

// Intro loader overlay
function IntroLoader() {
  return (
    <motion.div
      className="fixed inset-0 z-[100] bg-black flex items-center justify-center"
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ duration: 0.8, delay: 1.5, ease: [0.16, 1, 0.3, 1] }}
      style={{ pointerEvents: 'none' }}
    >
      <motion.div className="overflow-hidden">
        <motion.p
          className="text-white text-xs tracking-[0.4em] uppercase font-light"
          initial={{ y: '100%' }}
          animate={{ y: '0%' }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          Makes Studio
        </motion.p>
      </motion.div>
    </motion.div>
  );
}

export default function App() {
  useEffect(() => {
    document.body.style.cursor = 'none';
    return () => { document.body.style.cursor = ''; };
  }, []);

  return (
    <>
      <IntroLoader />
      <Cursor />

      <motion.div
        variants={pageVariants}
        initial="initial"
        animate="animate"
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
