import { useState } from 'react';
import { FiExternalLink, FiImage } from 'react-icons/fi';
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
  } = project;

  const hasDemo = links?.demo && links.demo !== '' && links.demo !== '#';
  const demoLabel = links?.demoLabel || 'Live Demo';
  const hasScreenshots = screenshots && screenshots.length > 0;
  const galleryButtonLabel = galleryLabel || 'View App Previews';
  
  const [showGallery, setShowGallery] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const handleNextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % screenshots.length);
  };

  const handlePrevImage = () => {
    setCurrentImageIndex((prev) => 
      prev === 0 ? screenshots.length - 1 : prev - 1
    );
  };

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

        {hasScreenshots && !hasDemo && (
          <div className="laptop-showcase-actions laptop-showcase-actions--top">
            <button
              type="button"
              onClick={() => setShowGallery(true)}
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
            preview={preview}
            projectTitle={title}
            embedSrc={preview.embed ? links?.demo : undefined}
          />
        </div>

        {previewCaption && (
          <p className="laptop-showcase-caption">{previewCaption}</p>
        )}
      </div>

      {showGallery && hasScreenshots && (
        <ImageModal
          image={screenshots[currentImageIndex].src}
          caption={screenshots[currentImageIndex].caption}
          onClose={() => setShowGallery(false)}
          onPrev={handlePrevImage}
          onNext={handleNextImage}
          hasPrev={screenshots.length > 1}
          hasNext={screenshots.length > 1}
        />
      )}
    </div>
  );
};

export default LaptopShowcasePreview;
