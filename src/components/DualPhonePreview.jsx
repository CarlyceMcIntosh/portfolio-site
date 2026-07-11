import { useState } from 'react';
import ProjectPreviewFrame from './ProjectPreviewFrame';

const BACKDROP_OPTIONS = [
  { id: 'spotlight', label: 'Spotlight' },
  { id: 'aurora', label: 'Aurora' },
  { id: 'twin', label: 'Twin glow' },
  { id: 'beam', label: 'Center beam' },
  { id: 'corners', label: 'Corners' },
];

const CORNER_POSITIONS = ['tl', 'tr', 'bl', 'br'];

const DualPhonePreview = ({ project }) => {
  const {
    previews,
    title,
    frame,
    previewBackdrop = 'spotlight',
    previewBackdropPicker = true,
    previewCaption,
  } = project;
  const [backdrop, setBackdrop] = useState(previewBackdrop);
  const [primary, secondary] = previews;

  const renderCaption = (preview) => {
    if (!preview.caption) return null;

    const position = preview.captionPosition === 'above' ? 'above' : 'below';

    return (
      <p className={`dual-phone-caption dual-phone-caption--${position}`}>
        {preview.caption}
      </p>
    );
  };

  const renderSlot = (preview, slotClassName, deviceClassName) => {
    const captionAbove = preview.captionPosition === 'above';

    return (
      <div className={`dual-phone-slot ${slotClassName}`}>
        {captionAbove && renderCaption(preview)}
        <div className={`dual-phone-device ${deviceClassName}`}>
          <ProjectPreviewFrame
            frame={frame}
            preview={preview}
            projectTitle={title}
            playVideo={Boolean(preview.video) && preview.animate !== false}
          />
        </div>
        {!captionAbove && renderCaption(preview)}
      </div>
    );
  };

  return (
    <div className="dual-phone-preview">
      {previewCaption && (
        <p className="dual-phone-shared-caption">{previewCaption}</p>
      )}
      <div className="dual-phone-group" aria-label={`${title} app screens`}>
        <div
          className={`dual-phone-backdrop dual-phone-backdrop--${backdrop}`}
          aria-hidden="true"
        />

        {backdrop === 'corners' && (
          <div className="dual-phone-corners" aria-hidden="true">
            {CORNER_POSITIONS.map((pos) => (
              <span key={pos} className={`dual-phone-corner dual-phone-corner--${pos}`} />
            ))}
          </div>
        )}

        {renderSlot(primary, 'dual-phone-slot--primary', 'dual-phone-device--primary')}
        {renderSlot(secondary, 'dual-phone-slot--secondary', 'dual-phone-device--secondary')}
      </div>

      {previewBackdropPicker && (
        <div
          className="dual-phone-backdrop-picker"
          role="tablist"
          aria-label="Preview backdrop style"
        >
          {BACKDROP_OPTIONS.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={backdrop === id}
              className={`dual-phone-backdrop-btn${
                backdrop === id ? ' dual-phone-backdrop-btn--active' : ''
              }`}
              onClick={() => setBackdrop(id)}
            >
              {label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default DualPhonePreview;
