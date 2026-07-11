import { useRef, useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  SiReact, SiTypescript, SiTailwindcss, SiExpress,
  SiSupabase, SiMongodb, SiPython, SiJupyter,
} from 'react-icons/si';
import {
  FiArrowRight, FiGithub, FiExternalLink,
  FiChevronLeft, FiChevronRight,
} from 'react-icons/fi';
import { cardThemes } from '../data/heroPreviews';

const AUTO_SCROLL_PX = 1.4;
const MANUAL_RESUME_MS = 5000;

const techIconMap = {
  React: SiReact,
  TypeScript: SiTypescript,
  'Tailwind CSS': SiTailwindcss,
  Express: SiExpress,
  Supabase: SiSupabase,
  MongoDB: SiMongodb,
  Python: SiPython,
  Jupyter: SiJupyter,
};

const techColorMap = {
  React: '#61dafb',
  TypeScript: '#3178c6',
  'Tailwind CSS': '#06b6d4',
  Express: '#cccccc',
  Supabase: '#3fcf8e',
  MongoDB: '#47a248',
  Python: '#3776ab',
  Jupyter: '#f37626',
};

const iconPositions = [
  { top: '14px', left: '14px' },
  { top: '14px', right: '14px' },
  { bottom: '14px', left: '14px' },
  { bottom: '14px', right: '14px' },
];

const CarouselCard = ({ card }) => {
  const navigate = useNavigate();
  const theme = cardThemes[card.id] || cardThemes.balance;
  const hasGithub = card.github && card.github !== '#';
  const hasDemo = card.demo && card.demo !== '#';
  const isInDev = !card.isGIS && !hasGithub && !hasDemo;

  return (
    <div
      data-carousel-card
      className="rounded-2xl overflow-hidden border flex flex-col h-full w-[300px] sm:w-[320px] md:w-[360px]
                 bg-white dark:bg-[#14141e] border-gray-200 dark:border-gray-800
                 hover:border-sky-400/30 hover:shadow-[0_8px_40px_rgba(56,189,248,0.12)]
                 transition-shadow duration-300 select-none"
    >
      <div className={`relative h-48 bg-gradient-to-br ${theme.gradient} flex-shrink-0 overflow-hidden`}>
        {theme.previewImage ? (
          <img
            src={theme.previewImage}
            alt={card.title}
            className="w-full h-full object-cover opacity-50 pointer-events-none"
            draggable={false}
          />
        ) : (
          <>
            {theme.previewIcons?.slice(0, 4).map((tech, i) => {
              const Icon = techIconMap[tech];
              if (!Icon) return null;
              return (
                <div key={tech} style={{ position: 'absolute', opacity: 0.18, ...iconPositions[i] }}>
                  <Icon size={34} color={techColorMap[tech] || '#ffffff'} />
                </div>
              );
            })}
            {(() => {
              const mainTech = theme.previewIcons?.[0];
              const Icon = mainTech ? techIconMap[mainTech] : null;
              return Icon ? (
                <div className="absolute inset-0 flex items-center justify-center">
                  <Icon size={80} color={theme.accent} style={{ opacity: 0.12 }} />
                </div>
              ) : null;
            })()}
          </>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-gray-950/85 to-transparent pointer-events-none" />
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
          <span className="text-xs px-2 py-0.5 rounded-full bg-black/40 text-gray-300 backdrop-blur-sm tracking-wide">
            {theme.category}
          </span>
          {isInDev && (
            <span className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-black/40 text-accent-purple-light backdrop-blur-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-purple animate-pulse" />
              In Dev
            </span>
          )}
        </div>
      </div>

      <div className="p-5 flex flex-col flex-1">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 leading-snug">
          {card.title}
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-4 flex-1 line-clamp-3">
          {card.description}
        </p>
        <div className="flex flex-wrap gap-1.5 mb-5">
          {card.stack?.map((tech) => {
            const Icon = techIconMap[tech];
            return (
              <span
                key={tech}
                className="inline-flex items-center gap-1 px-2 py-1 rounded-md
                           bg-gray-100 dark:bg-gray-800 text-xs text-gray-600 dark:text-gray-300"
              >
                {Icon && <Icon size={11} color={techColorMap[tech] || 'currentColor'} />}
                {tech}
              </span>
            );
          })}
        </div>
        {card.isGIS ? (
          <button
            type="button"
            onClick={() => navigate('/gis')}
            className="inline-flex items-center gap-1.5 text-sm font-medium
                       text-emerald-600 dark:text-emerald-400 hover:text-emerald-300 transition-colors"
          >
            View All GIS Work <FiArrowRight className="w-4 h-4" />
          </button>
        ) : hasDemo ? (
          <a
            href={card.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-sky-600 dark:text-sky-400 hover:text-sky-500 dark:hover:text-sky-300 transition-colors"
          >
            Live Demo <FiExternalLink className="w-4 h-4" />
          </a>
        ) : hasGithub ? (
          <a
            href={card.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-sky-600 dark:text-sky-400 hover:text-sky-500 dark:hover:text-sky-300 transition-colors"
          >
            View Code <FiGithub className="w-4 h-4" />
          </a>
        ) : null}
      </div>
    </div>
  );
};

const NavButton = ({ onClick, label, children }) => (
  <button
    type="button"
    onClick={onClick}
    aria-label={label}
    className="flex-shrink-0 w-10 h-10 rounded-full border border-gray-200 dark:border-gray-700
               flex items-center justify-center text-gray-500 dark:text-gray-400
               hover:border-sky-400 hover:text-sky-500 dark:hover:text-sky-400 transition-all"
  >
    {children}
  </button>
);

const ProjectCarousel = ({ cards }) => {
  const loop = [...cards, ...cards];
  const trackRef = useRef(null);
  const dragRef = useRef({ active: false, startX: 0, startScroll: 0, moved: false });
  const resumeTimerRef = useRef(null);

  const [hovered, setHovered] = useState(false);
  const [manualPause, setManualPause] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduceMotion(mq.matches);
    const handler = (e) => setReduceMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const normalizeScroll = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const half = el.scrollWidth / 2;
    if (half <= 0) return;
    if (el.scrollLeft >= half) el.scrollLeft -= half;
    if (el.scrollLeft < 0) el.scrollLeft += half;
  }, []);

  const pauseForManual = useCallback(() => {
    setManualPause(true);
    clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = setTimeout(() => setManualPause(false), MANUAL_RESUME_MS);
  }, []);

  const getScrollStep = useCallback(() => {
    const el = trackRef.current;
    if (!el) return 380;
    const card = el.querySelector('[data-carousel-card]');
    const gap = 24;
    return (card?.offsetWidth ?? 360) + gap;
  }, []);

  const scrollByStep = useCallback((direction) => {
    const el = trackRef.current;
    if (!el) return;
    pauseForManual();
    el.scrollBy({ left: direction * getScrollStep(), behavior: 'smooth' });
    setTimeout(normalizeScroll, 400);
  }, [getScrollStep, normalizeScroll, pauseForManual]);

  const autoPaused = hovered || manualPause || isDragging || reduceMotion;

  useEffect(() => {
    if (autoPaused) return;

    let frameId;
    const tick = () => {
      const el = trackRef.current;
      if (el) {
        el.scrollLeft += AUTO_SCROLL_PX;
        normalizeScroll();
      }
      frameId = requestAnimationFrame(tick);
    };
    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [autoPaused, normalizeScroll]);

  useEffect(() => () => clearTimeout(resumeTimerRef.current), []);

  const onPointerDown = (e) => {
    if (e.button !== 0 || e.target.closest('a, button')) return;
    const el = trackRef.current;
    if (!el) return;

    dragRef.current = {
      active: true,
      startX: e.clientX,
      startScroll: el.scrollLeft,
      moved: false,
      pointerId: e.pointerId,
    };
    setIsDragging(true);
    pauseForManual();
    el.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e) => {
    if (!dragRef.current.active) return;
    const el = trackRef.current;
    if (!el) return;

    const dx = e.clientX - dragRef.current.startX;
    if (Math.abs(dx) > 4) dragRef.current.moved = true;
    el.scrollLeft = dragRef.current.startScroll - dx;
    normalizeScroll();
  };

  const endDrag = (e) => {
    if (!dragRef.current.active) return;
    const el = trackRef.current;
    if (el?.hasPointerCapture?.(dragRef.current.pointerId)) {
      el.releasePointerCapture(dragRef.current.pointerId);
    }
    dragRef.current.active = false;
    setIsDragging(false);
    normalizeScroll();
    if (dragRef.current.moved) pauseForManual();
  };

  return (
    <div
      className="relative -mx-6"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="flex items-center gap-3 md:gap-4 px-6">
        <NavButton onClick={() => scrollByStep(-1)} label="Previous project">
          <FiChevronLeft className="w-5 h-5" />
        </NavButton>

        <div className="relative flex-1 min-w-0">
          <div
            className="absolute inset-y-0 left-0 w-10 md:w-16 z-10 pointer-events-none
                       bg-gradient-to-r from-white dark:from-site-bg to-transparent"
            aria-hidden
          />
          <div
            className="absolute inset-y-0 right-0 w-10 md:w-16 z-10 pointer-events-none
                       bg-gradient-to-l from-white dark:from-site-bg to-transparent"
            aria-hidden
          />

          <div
            ref={trackRef}
            role="region"
            aria-label="Project carousel"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'ArrowLeft') {
                e.preventDefault();
                scrollByStep(-1);
              }
              if (e.key === 'ArrowRight') {
                e.preventDefault();
                scrollByStep(1);
              }
            }}
            className={`overflow-x-auto scrollbar-hide py-2 touch-pan-x
              ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}
              focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/50 rounded-xl`}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            onScroll={normalizeScroll}
          >
            <div className="flex gap-5 md:gap-6 w-max items-stretch">
              {loop.map((card, i) => (
                <div key={`${card.id}-${i}`} className="flex-shrink-0">
                  <CarouselCard card={card} />
                </div>
              ))}
            </div>
          </div>
        </div>

        <NavButton onClick={() => scrollByStep(1)} label="Next project">
          <FiChevronRight className="w-5 h-5" />
        </NavButton>
      </div>

      <p className="text-center text-xs text-gray-400 dark:text-gray-600 mt-5 px-6">
        {reduceMotion
          ? 'Use arrows or drag to browse projects'
          : 'Drag or use arrows to browse · auto-scrolls · hover to pause'}
      </p>
    </div>
  );
};

export default ProjectCarousel;
