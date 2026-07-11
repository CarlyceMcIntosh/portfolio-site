import { useState, useEffect, useRef } from 'react';
import { FiArrowRight, FiExternalLink } from 'react-icons/fi';
import { heroPreviewProjects, cardThemes } from '../data/heroPreviews';

const MOBILE_EMBED_MQ = '(min-width: 640px)';

const HeroPreviewFrame = ({ project }) => {
  const image = project.images[0];
  const shellRef = useRef(null);
  const [scale, setScale] = useState(0.3);
  const [showEmbed, setShowEmbed] = useState(false);

  useEffect(() => {
    if (!project.embed) return;

    const widthMq = window.matchMedia(MOBILE_EMBED_MQ);
    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)');

    const update = () => {
      setShowEmbed(widthMq.matches && !motionMq.matches);
    };

    update();
    widthMq.addEventListener('change', update);
    motionMq.addEventListener('change', update);
    return () => {
      widthMq.removeEventListener('change', update);
      motionMq.removeEventListener('change', update);
    };
  }, [project.embed]);

  useEffect(() => {
    if (!showEmbed || !shellRef.current) return;

    const el = shellRef.current;
    const embedWidth = project.embedWidth ?? 1280;

    const updateScale = () => {
      setScale(el.clientWidth / embedWidth);
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(el);
    return () => observer.disconnect();
  }, [showEmbed, project.embedWidth]);

  const useLiveEmbed = project.embed && project.demo && showEmbed;

  return (
    <a
      href={project.demo}
      target="_blank"
      rel="noopener noreferrer"
      className="hero-card-preview-inner block group/preview cursor-pointer"
      aria-label={`Visit live site: ${project.label}`}
    >
      {useLiveEmbed ? (
        <div ref={shellRef} className="hero-preview-embed-shell absolute inset-0 pointer-events-none">
          <iframe
            src={project.demo}
            title={`${project.label} live preview`}
            className="hero-preview-embed pointer-events-none"
            style={{
              width: project.embedWidth ?? 1280,
              height: project.embedHeight ?? 800,
              transform: `scale(${scale})`,
            }}
            loading="lazy"
            tabIndex={-1}
          />
        </div>
      ) : (
        <img
          src={image.src}
          alt={image.alt}
          className="absolute inset-0 w-full h-full object-cover object-center opacity-95 pointer-events-none"
        />
      )}

      <div className="hero-browser-chrome pointer-events-none" aria-hidden="true">
        <span className="hero-browser-dot" />
        <span className="hero-browser-dot" />
        <span className="hero-browser-dot" />
      </div>

      <span className="hero-preview-visit-badge pointer-events-none">
        Visit live site <FiExternalLink className="w-3 h-3" />
      </span>
    </a>
  );
};

const HeroProjectCards = ({ ready = false }) => {
  const project = heroPreviewProjects[0];
  const theme = cardThemes[project.id];
  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div
      className={`w-full max-w-sm sm:max-w-md lg:max-w-lg mx-auto lg:mx-0 lg:ml-auto ${
        ready ? 'fade-up' : 'opacity-0'
      }`}
      style={ready ? { animationDelay: '0.55s' } : undefined}
    >
      <p className="hero-preview-label">Recent Work</p>

      <div className="hero-glass-card hero-float overflow-hidden" style={{ '--float-delay': '0s' }}>
        <div className="hero-card-preview hero-card-preview--framed hero-card-preview--browser">
          <HeroPreviewFrame project={project} />
        </div>

        <div className="p-4 sm:p-5">
          <p className="hero-preview-caption-line mb-3">{project.caption}</p>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium
                         hover:opacity-80 transition-opacity"
              style={{ color: theme.accent }}
            >
              Visit live site
              <FiExternalLink className="w-3.5 h-3.5" />
            </a>
            <button
              type="button"
              onClick={scrollToProjects}
              className="hero-preview-cta inline-flex items-center gap-1.5 text-xs font-medium transition-colors"
            >
              View all projects
              <FiArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroProjectCards;
