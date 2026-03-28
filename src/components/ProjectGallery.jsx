import { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';

const projects = [
  {
    id: 1,
    title: 'Noir Collective',
    category: 'Brand Identity',
    year: '2024',
    index: '01',
    size: 'large',
    description: 'A complete visual identity system for a luxury fashion collective.',
    color: '#0D0D0D',
    accent: '#C8A97E',
  },
  {
    id: 2,
    title: 'Forma Architecture',
    category: 'Web Experience',
    year: '2024',
    index: '02',
    size: 'small',
    description: 'Immersive portfolio for a Scandinavian architecture firm.',
    color: '#0A0A0A',
    accent: '#8B9EB7',
  },
  {
    id: 3,
    title: 'Lumière Films',
    category: 'Motion & Digital',
    year: '2023',
    index: '03',
    size: 'small',
    description: 'Festival campaign for an independent film production house.',
    color: '#080808',
    accent: '#B07777',
  },
  {
    id: 4,
    title: 'Atlas Magazine',
    category: 'Editorial Design',
    year: '2023',
    index: '04',
    size: 'large',
    description: 'Digital-first editorial design system for a culture publication.',
    color: '#0C0C0C',
    accent: '#7DAA8E',
  },
  {
    id: 5,
    title: 'Drift Spirits',
    category: 'Packaging & Brand',
    year: '2023',
    index: '05',
    size: 'small',
    description: 'Premium packaging and brand world for a craft spirits label.',
    color: '#0B0B0B',
    accent: '#A08EC1',
  },
];

function ProjectCard({ project, index }) {
  const [isHovered, setIsHovered] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const cardRef = useRef(null);
  const inView = useInView(cardRef, { once: true, margin: '-80px' });

  const handleMouseMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    setMousePos({
      x: ((e.clientX - rect.left) / rect.width - 0.5) * 20,
      y: ((e.clientY - rect.top) / rect.height - 0.5) * 20,
    });
  };

  const isLarge = project.size === 'large';

  return (
    <motion.article
      ref={cardRef}
      className={`relative overflow-hidden cursor-none group border border-[#1A1A1A] ${
        isLarge ? 'md:col-span-2' : 'md:col-span-1'
      }`}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onMouseMove={handleMouseMove}
      data-hover
    >
      {/* Card body */}
      <div
        className="relative h-[320px] md:h-[440px] overflow-hidden flex flex-col justify-between p-8"
        style={{ background: project.color }}
      >
        {/* Subtle gradient mesh */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          animate={isHovered ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6 }}
          style={{
            background: `radial-gradient(ellipse at ${50 + mousePos.x}% ${50 + mousePos.y}%, ${project.accent}15 0%, transparent 60%)`,
          }}
        />

        {/* Noise texture overlay */}
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
            backgroundSize: '200px 200px',
          }}
        />

        {/* Top row */}
        <div className="relative z-10 flex items-start justify-between">
          <span className="text-[#444] text-xs tracking-[0.2em] font-mono">{project.index}</span>
          <motion.div
            className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center"
            animate={isHovered ? { scale: 1.2, borderColor: 'rgba(255,255,255,0.4)' } : { scale: 1 }}
            transition={{ duration: 0.4 }}
          >
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
              <path d="M1 9L9 1M9 1H1M9 1V9" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </motion.div>
        </div>

        {/* Accent stripe */}
        <motion.div
          className="absolute bottom-0 left-0 h-0.5"
          style={{ background: project.accent }}
          initial={{ width: '0%' }}
          animate={isHovered ? { width: '100%' } : { width: '0%' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        />

        {/* Project info */}
        <div className="relative z-10">
          <motion.div
            animate={isHovered ? { y: -4 } : { y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-[#555] text-[10px] tracking-[0.25em] uppercase mb-3 font-medium">
              {project.category} — {project.year}
            </p>
            <h3 className="text-white text-2xl md:text-3xl font-light tracking-[-0.02em] leading-tight mb-3">
              {project.title}
            </h3>
            <motion.p
              className="text-[#555] text-xs leading-relaxed max-w-xs"
              initial={{ opacity: 0, y: 8 }}
              animate={isHovered ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
              transition={{ duration: 0.4, delay: 0.05 }}
            >
              {project.description}
            </motion.p>
          </motion.div>
        </div>
      </div>
    </motion.article>
  );
}

function SectionTitle({ children }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  return (
    <div ref={ref} className="overflow-hidden">
      <motion.div
        initial={{ y: '100%' }}
        animate={inView ? { y: '0%' } : {}}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
}

export default function ProjectGallery() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['-3%', '3%']);

  return (
    <section id="work" ref={sectionRef} className="bg-black py-32 px-8 md:px-16">
      {/* Section header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6">
        <div>
          <motion.p
            className="text-[#444] text-xs tracking-[0.3em] uppercase mb-4 font-medium"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            Selected Work
          </motion.p>
          <SectionTitle>
            <h2 className="text-[clamp(2.5rem,6vw,6rem)] font-light leading-none tracking-[-0.04em] text-white">
              Projects
            </h2>
          </SectionTitle>
        </div>

        <motion.div
          className="flex items-center gap-2 text-[#444] text-xs tracking-[0.1em]"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <span className="font-mono">{String(projects.length).padStart(2, '0')}</span>
          <span className="w-8 h-px bg-[#333]" />
          <span>Projects</span>
        </motion.div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#111]">
        {projects.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}
      </div>

      {/* CTA row */}
      <motion.div
        className="mt-20 flex justify-center"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <a
          href="#contact"
          className="group flex items-center gap-4 border border-white/10 text-white px-8 py-4 text-xs tracking-[0.2em] uppercase hover:bg-white hover:text-black transition-all duration-500"
          data-hover
        >
          Start a Project
          <motion.svg
            width="14" height="14" viewBox="0 0 14 14" fill="none"
            className="group-hover:translate-x-1 transition-transform duration-300"
          >
            <path d="M1 7H13M13 7L7 1M13 7L7 13" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
          </motion.svg>
        </a>
      </motion.div>
    </section>
  );
}
