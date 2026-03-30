import { useRef, useState } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';

const ease = [0.16, 1, 0.3, 1];

const projects = [
  {
    id: 1,
    title: 'Noir Collective',
    category: 'Brand Identity',
    year: '2024',
    index: '01',
    span: 'col-span-1 md:col-span-7',
    height: 'h-[400px] md:h-[560px]',
    description: 'A complete visual identity system for a luxury fashion collective redefining modern elegance.',
    accent: '#C8A97E',
    bg: '#0C0B09',
  },
  {
    id: 2,
    title: 'Forma Architecture',
    category: 'Web Experience',
    year: '2024',
    index: '02',
    span: 'col-span-1 md:col-span-5',
    height: 'h-[400px] md:h-[560px]',
    description: 'Immersive digital portfolio for a Scandinavian architecture firm.',
    accent: '#8B9EB7',
    bg: '#090B0D',
  },
  {
    id: 3,
    title: 'Lumière Films',
    category: 'Motion & Digital',
    year: '2023',
    index: '03',
    span: 'col-span-1 md:col-span-5',
    height: 'h-[400px] md:h-[480px]',
    description: 'Festival campaign and digital presence for an independent film production house.',
    accent: '#B07777',
    bg: '#0D0909',
  },
  {
    id: 4,
    title: 'Atlas Magazine',
    category: 'Editorial Design',
    year: '2023',
    index: '04',
    span: 'col-span-1 md:col-span-7',
    height: 'h-[400px] md:h-[480px]',
    description: 'Digital-first editorial design system for a global culture publication.',
    accent: '#7DAA8E',
    bg: '#090D0A',
  },
  {
    id: 5,
    title: 'Drift Spirits',
    category: 'Packaging & Brand',
    year: '2024',
    index: '05',
    span: 'col-span-1 md:col-span-12',
    height: 'h-[350px] md:h-[420px]',
    description: 'Premium packaging and brand world for an artisan craft spirits label.',
    accent: '#A08EC1',
    bg: '#0B090D',
  },
];

function ProjectCard({ project, index }) {
  const [isHovered, setIsHovered] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });
  const cardRef = useRef(null);
  const inView = useInView(cardRef, { once: true, margin: '-100px' });

  const handleMouseMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    setMousePos({
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
    });
  };

  return (
    <motion.article
      ref={cardRef}
      className={`relative overflow-hidden cursor-none group ${project.span}`}
      initial={{ opacity: 0, y: 80 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 1, delay: index * 0.12, ease }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onMouseMove={handleMouseMove}
      data-hover
    >
      <div
        className={`relative ${project.height} overflow-hidden flex flex-col justify-between p-6 md:p-8 border border-white/[0.04] transition-[border-color] duration-700`}
        style={{
          background: project.bg,
          borderColor: isHovered ? 'rgba(255,255,255,0.08)' : undefined,
        }}
      >
        {/* Radial hover glow */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.8 }}
          style={{
            background: `radial-gradient(600px circle at ${mousePos.x * 100}% ${mousePos.y * 100}%, ${project.accent}08 0%, transparent 60%)`,
          }}
        />

        {/* Edge highlight on hover */}
        <motion.div
          className="absolute top-0 left-0 right-0 h-px"
          style={{ background: `linear-gradient(90deg, transparent, ${project.accent}30, transparent)` }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.5 }}
        />

        {/* Noise texture */}
        <div
          className="absolute inset-0 opacity-[0.025] pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
            backgroundSize: '200px',
          }}
        />

        {/* Top row */}
        <div className="relative z-10 flex items-start justify-between">
          <div className="flex items-center gap-3">
            <span className="text-white/15 text-[10px] tracking-[0.2em] font-mono">{project.index}</span>
            <span className="w-4 h-px bg-white/10" />
            <span className="text-white/20 text-[9px] tracking-[0.2em] uppercase">{project.year}</span>
          </div>
          <motion.div
            className="w-9 h-9 rounded-full border border-white/[0.08] flex items-center justify-center"
            animate={isHovered
              ? { scale: 1.15, borderColor: 'rgba(255,255,255,0.25)', rotate: 0 }
              : { scale: 1, borderColor: 'rgba(255,255,255,0.08)', rotate: 0 }
            }
            transition={{ duration: 0.5, ease }}
          >
            <motion.svg
              width="10" height="10" viewBox="0 0 10 10" fill="none"
              animate={isHovered ? { x: 1, y: -1 } : { x: 0, y: 0 }}
              transition={{ duration: 0.4, ease }}
            >
              <path d="M1 9L9 1M9 1H3M9 1V7" stroke="white" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" opacity={isHovered ? 0.8 : 0.3} />
            </motion.svg>
          </motion.div>
        </div>

        {/* Bottom content */}
        <div className="relative z-10">
          <motion.div
            animate={isHovered ? { y: -8 } : { y: 0 }}
            transition={{ duration: 0.6, ease }}
          >
            <p className="text-white/20 text-[9px] tracking-[0.3em] uppercase mb-3 font-medium">
              {project.category}
            </p>
            <h3 className="text-white text-xl md:text-3xl lg:text-4xl font-extralight tracking-[-0.03em] leading-tight mb-3">
              {project.title}
            </h3>
            <motion.p
              className="text-white/20 text-[11px] leading-[1.7] max-w-sm font-light"
              animate={isHovered ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
              transition={{ duration: 0.5, delay: 0.05 }}
            >
              {project.description}
            </motion.p>
          </motion.div>
        </div>

        {/* Bottom accent line */}
        <motion.div
          className="absolute bottom-0 left-0 h-[2px]"
          style={{ background: `linear-gradient(90deg, ${project.accent}, transparent)` }}
          initial={{ width: '0%' }}
          animate={isHovered ? { width: '100%' } : { width: '0%' }}
          transition={{ duration: 0.8, ease }}
        />
      </div>
    </motion.article>
  );
}

function RevealHeading({ children }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  return (
    <div ref={ref} className="overflow-hidden">
      <motion.div
        initial={{ y: '110%', rotate: 2 }}
        animate={inView ? { y: '0%', rotate: 0 } : {}}
        transition={{ duration: 1.1, ease }}
      >
        {children}
      </motion.div>
    </div>
  );
}

export default function ProjectGallery() {
  const sectionRef = useRef(null);

  return (
    <section id="work" ref={sectionRef} className="bg-black pt-24 md:pt-32 pb-20 md:pb-32 px-6 md:px-12 lg:px-16">
      {/* Section header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-24 gap-6">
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
              Selected Work
            </p>
          </motion.div>
          <RevealHeading>
            <h2 className="text-[clamp(2.5rem,7vw,7rem)] font-extralight leading-[0.9] tracking-[-0.05em] text-white">
              Projects
            </h2>
          </RevealHeading>
        </div>

        <motion.div
          className="flex items-center gap-3 text-white/15 text-[10px] tracking-[0.15em]"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <span className="font-mono">{String(projects.length).padStart(2, '0')}</span>
          <span className="w-6 h-px bg-white/10" />
          <span className="uppercase">Selected</span>
        </motion.div>
      </div>

      {/* Asymmetric grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4">
        {projects.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}
      </div>

      {/* CTA */}
      <motion.div
        className="mt-20 md:mt-28 flex justify-center"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease }}
      >
        <a
          href="#contact"
          className="group inline-flex items-center gap-5 border border-white/[0.08] text-white/60 hover:text-white px-10 py-5 text-[10px] tracking-[0.25em] uppercase hover:bg-white hover:text-black transition-all duration-600"
          data-hover
        >
          Start a Project
          <motion.svg
            width="14" height="14" viewBox="0 0 14 14" fill="none"
            className="group-hover:translate-x-1 transition-transform duration-500"
          >
            <path d="M1 7H13M13 7L7 1M13 7L7 13" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
          </motion.svg>
        </a>
      </motion.div>
    </section>
  );
}
