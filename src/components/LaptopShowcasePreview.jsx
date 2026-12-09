import { useState, useEffect, useRef } from 'react';
import { FiExternalLink, FiImage, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import ProjectPreviewFrame from './ProjectPreviewFrame';
import ImageModal from './ImageModal';

const LaptopShowcasePreview = ({ project }) => {
  const {
    title,
    frame = 'laptop',
    preview,
    previewCaption,
    previewBackdrop = 'spotlight',
    links,
    screenshots,
    galleryLabel,
    enableSlideshow = false,
    autoAdvanceInterval = 4000, // Auto-advance every 4 seconds by default
  } = project;

  const hasDemo = links?.demo && links.demo !== '' && links.demo !== '#';
  const demoLabel = links?.demoLabel || 'Live Demo';
  const hasScreenshots = screenshots && screenshots.length > 0;
  const galleryButtonLabel = galleryLabel || 'View App Previews';
  
  const [showGallery, setShowGallery] = useState(false);
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const timerRef = useRef(null);

  // Auto-advance slideshow
  useEffect(() => {
    if (enableSlideshow && hasScreenshots && screenshots.length > 1 && autoAdvanceInterval > 0) {
      timerRef.current = setInterval(() => {
        setCurrentSlideIndex((prev) => (prev + 1) % screenshots.length);
      }, autoAdvanceInterval);

      return () => {
        if (timerRef.current) {
          clearInterval(timerRef.current);
        }
      };
    }
  }, [enableSlideshow, hasScreenshots, screenshots?.length, autoAdvanceInterval]);

  const handleNextSlide = () => {
    // Reset timer when manually navigating
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    setCurrentSlideIndex((prev) => (prev + 1) % screenshots.length);
    
    // Restart timer
    if (autoAdvanceInterval > 0) {
      timerRef.current = setInterval(() => {
        setCurrentSlideIndex((prev) => (prev + 1) % screenshots.length);
      }, autoAdvanceInterval);
    }
  };

  const handlePrevSlide = () => {
    // Reset timer when manually navigating
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    setCurrentSlideIndex((prev) => 
      prev === 0 ? screenshots.length - 1 : prev - 1
    );
    
    // Restart timer
    if (autoAdvanceInterval > 0) {
      timerRef.current = setInterval(() => {
        setCurrentSlideIndex((prev) => (prev + 1) % screenshots.length);
      }, autoAdvanceInterval);
    }
  };

  const handleOpenGallery = () => {
    setShowGallery(true);
  };

  const handleCloseGallery = () => {
    setShowGallery(false);
  };

  // Current preview based on slideshow mode
  const currentPreview = enableSlideshow && hasScreenshots
    ? {
        ...preview,
        image: screenshots[currentSlideIndex].src,
        poster: screenshots[currentSlideIndex].src,
        alt: screenshots[currentSlideIndex].caption || preview.alt,
      }
    : preview;

  const currentCaption = enableSlideshow && hasScreenshots
    ? screenshots[currentSlideIndex].caption
    : previewCaption;

  return (
    <div className="laptop-showcase-preview">
      <div className="laptop-showcase-group" aria-label={`${title} preview`}>
        <div
          className={`laptop-showcase-backdrop laptop-showcase-backdrop--${previewBackdrop}`}
          aria-hidden="true"
        />

        {hasDemo && (
          <div className="laptop-showcase-actions laptop-showcase-actions--top">
            <a
              href={links.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="featured-project-btn featured-project-btn--primary"
            >
              <FiExternalLink className="w-4 h-4" aria-hidden="true" />
              {demoLabel}
            </a>
          </div>
        )}

        {hasScreenshots && !hasDemo && !enableSlideshow && (
          <div className="laptop-showcase-actions laptop-showcase-actions--top">
            <button
              type="button"
              onClick={handleOpenGallery}
              className="featured-project-btn featured-project-btn--primary"
            >
              <FiImage className="w-4 h-4" aria-hidden="true" />
              {galleryButtonLabel}
            </button>
          </div>
        )}

        <div className="laptop-showcase-laptop">
          <ProjectPreviewFrame
            frame={frame}
            preview={currentPreview}
            projectTitle={title}
            embedSrc={currentPreview.embed ? links?.demo : undefined}
          />
        </div>

        {currentCaption && (
          <p className="laptop-showcase-caption">{currentCaption}</p>
        )}

        {/* Slideshow controls */}
        {enableSlideshow && hasScreenshots && screenshots.length > 1 && (
          <div className="laptop-slideshow-controls">
            <div className="laptop-slideshow-nav">
              <button
                type="button"
                onClick={handlePrevSlide}
                className="laptop-slideshow-btn"
                aria-label="Previous slide"
              >
                <FiChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={handleNextSlide}
                className="laptop-slideshow-btn"
                aria-label="Next slide"
              >
                <FiChevronRight className="w-5 h-5" />
              </button>
            </div>
            <p className="laptop-slideshow-indicator">
              {currentCaption} · {currentSlideIndex + 1} of {screenshots.length}
            </p>
            <button
              type="button"
              onClick={handleOpenGallery}
              className="laptop-slideshow-gallery-btn"
            >
              <FiImage className="w-4 h-4" aria-hidden="true" />
              {galleryButtonLabel}
            </button>
          </div>
        )}
      </div>

      {showGallery && hasScreenshots && (
        <ImageModal
          image={screenshots[currentSlideIndex].src}
          caption={screenshots[currentSlideIndex].caption}
          onClose={handleCloseGallery}
          onPrev={handlePrevSlide}
          onNext={handleNextSlide}
          hasPrev={screenshots.length > 1}
          hasNext={screenshots.length > 1}
        />
      )}
    </div>
  );
};

export default LaptopShowcasePreview;
