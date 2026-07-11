import { useEffect } from 'react';
import { FiX, FiChevronLeft, FiChevronRight } from 'react-icons/fi';

const ImageModal = ({ image, caption, onClose, onPrev, onNext, hasPrev, hasNext }) => {
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <button
        onClick={onClose}
        className="absolute top-4 right-4 p-2 text-accent-purple-light hover:text-white transition-colors"
        aria-label="Close modal"
      >
        <FiX className="w-8 h-8" />
      </button>

      {hasPrev && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onPrev();
          }}
          className="absolute left-4 p-2 text-accent-purple-light hover:text-white transition-colors"
          aria-label="Previous image"
        >
          <FiChevronLeft className="w-8 h-8" />
        </button>
      )}

      {hasNext && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onNext();
          }}
          className="absolute right-4 p-2 text-accent-purple-light hover:text-white transition-colors"
          aria-label="Next image"
        >
          <FiChevronRight className="w-8 h-8" />
        </button>
      )}

      <div 
        className="flex flex-col items-center max-w-full max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={image}
          alt={caption || "Project visualization"}
          className="max-w-full max-h-[60vh] object-contain border-2 border-accent-purple-light/50 rounded-lg"
        />
        {caption && (
          <p className="mt-4 text-accent-purple-light text-sm uppercase tracking-wider font-semibold">
            {caption}
          </p>
        )}
      </div>
    </div>
  );
};

export default ImageModal;
