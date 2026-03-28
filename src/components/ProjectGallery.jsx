import { useRef, useState, useCallback } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';

const projects = [
  {
    id: 1,
    index: '01',
    title: 'Noir Collective',
    category: 'Brand Identity',
    year: '2024',
    tags: ['Identity', 'Visual System'],
    bg: 'linear-gradient(145deg, #060610 0%, #10102e 45%, #080818 100%)',
    accent: '#C8A97E',
    shape: 'circles',
  },
  {
    id: 2,
    index: '02',
    title: 'Forma Architecture',
    category: 'Web Experience',
    year: '2024',
    tags: ['Web', 'Motion'],
    bg: 'linear-gradient(145deg, #060e0c 0%, #0d2018 50%, #050f0a 100%)',
    accent: '#8BA89B',
    shape: 'lines',
  },
  {
    id: 3,
    index: '03',
    title: 'Lumière Films',
    category: 'Motion & Digital',
    year: '2023',
    tags: ['Film', 'Campaign'],
    bg: 'linear-gradient(145deg, #160606 0%, #2a0e0e 45%, #100404 100%)',
    accent: '#B07777',
    shape: 'arc',
  },
  {
    id: 4,
    index: '04',
    title: 'Atlas Magazine',
    category: 'Editorial Design',
    year: '2023',
    tags: ['Editorial', 'Print'],
    bg: 'linear-gradient(145deg, #080812 0%, #10103a 50%, #060610 100%)',
    accent: '#7B8EC4',
    shape: 'grid',
  },
  {
    id: 5,
    index: '05',
    title: 'Drift Spirits',
    category: 'Packaging & Brand',
    year: '2023',
    tags: ['Packaging', 'Brand'],
    bg: 'linear-gradient(145deg, #100816 0%, #1c0f2e 50%, #0c0610 100%)',
    accent: '#A08EC1',
    shape: 'wave',
  },
  {
    id: 6,
    index: '06',
    title: 'Veil Cosmetics',
    category: 'Brand & Packaging',
    year: '2022',
    tags: ['Beauty', 'Identity'],
    bg: 'linear-gradient(145deg, #140e08 0%, #281a0e 50%, #100a04 100%)',
    accent: '#C4A882',
    shape: 'rings',
  },
];

// Abstract SVG art for each project's preview thumbnail
function PreviewArt({ shape, accent }) {
  if (shape === 'circles') return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 220 290" fill="none">
      <defs>
        <radialGradient id="rc1" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={accent} stopOpacity="0.1" />
          <stop offset="100%" stopColor={accent} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="110" cy="145" r="100" fill="url(#rc1)" />
      <circle cx="110" cy="145" r="88" stroke={accent} strokeWidth="0.4" opacity="0.22" />
      <circle cx="110" cy="145" r="56" stroke={accent} strokeWidth="0.4" opacity="0.18" />
      <circle cx="110" cy="145" r="24" stroke={accent} strokeWidth="0.4" opacity="0.28" />
      <circle cx="175" cy="58" r="22" stroke={accent} strokeWidth="0.3" opacity="0.12" />
      <line x1="0" y1="145" x2="220" y2="145" stroke={accent} strokeWidth="0.3" opacity="0.12" />
      <line x1="110" y1="30" x2="110" y2="260" stroke={accent} strokeWidth="0.3" opacity="0.12" />
    </svg>
  );
  if (shape === 'lines') return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 220 290" fill="none">
      {[0,1,2,3,4,5].map((i) => (
        <line key={i} x1={22 + i * 36} y1="24" x2={22 + i * 36} y2="266" stroke={accent} strokeWidth="0.4" opacity={0.08 + i * 0.025} />
      ))}
      <line x1="0" y1="96" x2="220" y2="194" stroke={accent} strokeWidth="0.45" opacity="0.2" />
      <line x1="0" y1="194" x2="220" y2="96" stroke={accent} strokeWidth="0.3" opacity="0.1" />
      <rect x="62" y="88" width="96" height="114" stroke={accent} strokeWidth="0.4" opacity="0.2" />
    </svg>
  );
  if (shape === 'arc') return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 220 290" fill="none">
      <path d="M 20 270 Q 110 58 200 270" stroke={accent} strokeWidth="0.5" opacity="0.28" fill="none" />
      <path d="M 46 270 Q 110 90 174 270" stroke={accent} strokeWidth="0.4" opacity="0.2" fill="none" />
      <path d="M 72 270 Q 110 122 148 270" stroke={accent} strokeWidth="0.35" opacity="0.14" fill="none" />
      <circle cx="110" cy="58" r="5" fill={accent} opacity="0.3" />
      <circle cx="110" cy="58" r="16" stroke={accent} strokeWidth="0.4" opacity="0.15" />
    </svg>
  );
  if (shape === 'grid') return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 220 290" fill="none">
      {[0,1,2,3,4].map((row) =>
        [0,1,2,3,4,5].map((col) => (
          <circle key={`${row}-${col}`} cx={22 + col * 36} cy={34 + row * 56} r="1.2" fill={accent} opacity="0.18" />
        ))
      )}
      <rect x="58" y="78" width="104" height="134" stroke={accent} strokeWidth="0.4" opacity="0.2" />
      <line x1="58" y1="145" x2="162" y2="145" stroke={accent} strokeWidth="0.4" opacity="0.28" />
    </svg>
  );
  if (shape === 'wave') return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 220 290" fill="none">
      {[90,120,150,180,210].map((y, i) => (
        <path key={y} d={`M 0 ${y} C 55 ${y - 32}, 110 ${y + 32}, 220 ${y}`} stroke={accent} strokeWidth="0.45" opacity={0.22 - i * 0.03} fill="none" />
      ))}
      <circle cx="110" cy="145" r="36" stroke={accent} strokeWidth="0.4" opacity="0.18" />
    </svg>
  );
  // rings
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 220 290" fill="none">
      <defs>
        <radialGradient id="rr1" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={accent} stopOpacity="0.08" />
          <stop offset="100%" stopColor={accent} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="110" cy="145" r="108" fill="url(#rr1)" />
      {[96, 72, 48, 28, 11].map((r, i) => (
        <circle key={r} cx="110" cy="145" r={r} stroke={accent} strokeWidth="0.4" opacity={0.08 + i * 0.04} />
      ))}
      <line x1="110" y1="37" x2="110" y2="253" stroke={accent} strokeWidth="0.3" opacity="0.1" />
      <line x1="2" y1="145" x2="218" y2="145" stroke={accent} strokeWidth="0.3" opacity="0.1" />
    </svg>
  );
}

// Floating thumbnail that follows the cursor
function CursorPreview({ project, cursorPos }) {
  return (
    <motion.div
      className="fixed pointer-events-none z-50 hidden md:block"
      style={{ left: cursorPos.x + 28, top: cursorPos.y - 140 }}
      initial={{ opacity: 0, scale: 0.86, y: 14 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.92, y: -10 }}
      transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
    >
      <div
        className="relative w-[200px] h-[260px] overflow-hidden"
        style={{ background: project.bg }}
      >
        {/* Noise grain */}
        <div className="absolute inset-0 noise-overlay" />

        {/* Abstract art */}
        <PreviewArt shape={project.shape} accent={project.accent} />

        {/* Bottom metadata strip */}
        <div
          className="absolute bottom-0 left-0 right-0 px-4 py-3"
          style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.65) 0%, transparent 100%)' }}
        >
          <p className="text-[9px] tracking-[0.22em] uppercase font-mono" style={{ color: project.accent }}>
            {project.category}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

function ProjectRow({ project, onHover, onLeave, isHovered }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-20px' });

  return (
    <motion.a
      ref={ref}
      href="#"
      className="group relative flex items-center justify-between py-7 md:py-9 border-b border-[#111] overflow-hidden cursor-none"
      initial={{ opacity: 0, y: 22 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      data-hover
    >
      {/* Hover background wash */}
      <motion.div
        className="absolute inset-0"
        style={{ background: project.bg, originX: 0 }}
        animate={{ scaleX: isHovered ? 1 : 0, opacity: isHovered ? 0.32 : 0 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      />

      {/* Left: index + title */}
      <div className="relative z-10 flex items-center gap-5 md:gap-10 flex-1 min-w-0">
        <span className="text-[#1C1C1C] text-[11px] font-mono w-7 flex-shrink-0 group-hover:text-[#505050] transition-colors duration-500">
          {project.index}
        </span>

        <motion.h3
          className="text-[#E0E0E0] text-[clamp(1.5rem,2.8vw,3rem)] font-light tracking-[-0.025em] leading-none"
          animate={{ x: isHovered ? 10 : 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          {project.title}
        </motion.h3>
      </div>

      {/* Right: meta */}
      <div className="relative z-10 flex items-center gap-6 md:gap-10 flex-shrink-0 ml-6">
        {/* Tags — large screens only */}
        <div className="hidden lg:flex gap-3">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] tracking-[0.14em] uppercase text-[#242424] group-hover:text-[#585858] transition-colors duration-500"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Category */}
        <span className="hidden md:block text-[#242424] text-xs tracking-[0.06em] group-hover:text-[#505050] transition-colors duration-500 w-40 text-right">
          {project.category}
        </span>

        {/* Year */}
        <span className="text-[#1A1A1A] text-[11px] font-mono group-hover:text-[#484848] transition-colors duration-500 w-10 text-right">
          {project.year}
        </span>

        {/* Arrow */}
        <motion.div
          className="w-7 h-7 border border-[#181818] flex items-center justify-center group-hover:border-white/20 transition-colors duration-400"
          animate={{ rotate: isHovered ? -45 : 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <svg width="9" height="9" viewBox="0 0 9 9" fill="none">
            <path
              d="M1 8L8 1M8 1H1M8 1V8"
              stroke="white"
              strokeWidth="1"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.3"
            />
          </svg>
        </motion.div>
      </div>
    </motion.a>
  );
}

export default function ProjectGallery() {
  const [hoveredId, setHoveredId] = useState(null);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });

  const hoveredProject = projects.find((p) => p.id === hoveredId) ?? null;

  const handleMouseMove = useCallback((e) => {
    setCursorPos({ x: e.clientX, y: e.clientY });
  }, []);

  return (
    <section
      id="work"
      className="bg-black py-24 md:py-32 px-8 md:px-16"
      onMouseMove={handleMouseMove}
    >
      {/* Section header */}
      <div className="flex items-end justify-between mb-12 md:mb-16 border-b border-[#111] pb-8">
        <div>
          <motion.p
            className="text-[#2C2C2C] text-[10px] tracking-[0.38em] uppercase mb-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            Selected Work
          </motion.p>
          <div className="overflow-hidden">
            <motion.h2
              className="text-[clamp(2.2rem,5.5vw,5.5rem)] font-extralight tracking-[-0.045em] text-white leading-none"
              initial={{ y: '110%' }}
              whileInView={{ y: '0%' }}
              viewport={{ once: true }}
              transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
            >
              Projects
            </motion.h2>
          </div>
        </div>

        <motion.span
          className="text-[#1A1A1A] text-[11px] font-mono tracking-widest"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          {String(projects.length).padStart(2, '0')}
        </motion.span>
      </div>

      {/* Project rows */}
      <div>
        {projects.map((project) => (
          <ProjectRow
            key={project.id}
            project={project}
            isHovered={hoveredId === project.id}
            onHover={() => setHoveredId(project.id)}
            onLeave={() => setHoveredId(null)}
          />
        ))}
      </div>

      {/* Footer CTA */}
      <motion.div
        className="mt-16 flex justify-end"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <a
          href="#contact"
          className="group flex items-center gap-4 text-[#444] text-[11px] tracking-[0.22em] uppercase hover:text-[#E0E0E0] transition-colors duration-500"
          data-hover
        >
          Start a Project
          <svg
            width="11"
            height="11"
            viewBox="0 0 11 11"
            fill="none"
            className="group-hover:translate-x-1 transition-transform duration-400"
          >
            <path
              d="M1 10L10 1M10 1H1M10 1V10"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
      </motion.div>

      {/* Cursor-following preview */}
      <AnimatePresence>
        {hoveredProject && (
          <CursorPreview
            key={hoveredProject.id}
            project={hoveredProject}
            cursorPos={cursorPos}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
