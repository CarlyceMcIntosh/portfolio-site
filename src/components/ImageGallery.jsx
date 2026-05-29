import { useState } from 'react';
import ImageModal from './ImageModal';

const ImageGallery = ({ images }) => {
  const [selectedImageIndex, setSelectedImageIndex] = useState(null);

  const openModal = (index) => setSelectedImageIndex(index);
  const closeModal = () => setSelectedImageIndex(null);
  const goToPrev = () => setSelectedImageIndex((prev) => Math.max(0, prev - 1));
  const goToNext = () => setSelectedImageIndex((prev) => Math.min(images.length - 1, prev + 1));

  const getImageSrc = (image) => {
    return typeof image === 'string' ? image : image.src;
  };

  const getImageCaption = (image) => {
    return typeof image === 'object' ? image.caption : null;
  };

  return (
    <>
      <div className="grid grid-cols-2 gap-4">
        {images.map((image, index) => {
          const src = getImageSrc(image);
          const caption = getImageCaption(image);
          
          return (
            <div key={index} className="flex flex-col">
              <button
                onClick={() => openModal(index)}
                className="bg-gray-200 dark:bg-gray-800 
                           border-2 border-gray-300 dark:border-gray-600
                           hover:border-cyber-cyan-dark dark:hover:border-cyber-cyan
                           transition-all duration-300 overflow-hidden
                           group relative h-48 flex items-center justify-center"
              >
                <img
                  src={src}
                  alt={caption || `Project visual ${index + 1}`}
                  className="max-h-full max-w-full object-contain group-hover:opacity-90 transition-opacity duration-300"
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/400x300?text=Image+Coming+Soon';
                  }}
                />
                <div className="absolute inset-0 bg-cyber-cyan/0 group-hover:bg-cyber-cyan/5 transition-colors duration-300" />
              </button>
              {caption && (
                <p className="mt-2 text-xs text-gray-600 dark:text-gray-400 text-center uppercase tracking-wide">
                  {caption}
                </p>
              )}
            </div>
          );
        })}
      </div>

      {selectedImageIndex !== null && (
        <ImageModal
          image={getImageSrc(images[selectedImageIndex])}
          caption={getImageCaption(images[selectedImageIndex])}
          onClose={closeModal}
          onPrev={goToPrev}
          onNext={goToNext}
          hasPrev={selectedImageIndex > 0}
          hasNext={selectedImageIndex < images.length - 1}
        />
      )}
    </>
  );
};

export default ImageGallery;
