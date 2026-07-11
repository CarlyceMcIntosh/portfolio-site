import { useEffect, useRef, useState } from 'react';
import { getDeviceFrame } from '../data/deviceFrames';

const EMBED_MIN_WIDTH_MQ = '(min-width: 640px)';

const ProjectPreviewFrame = ({
  frame,
  preview,
  projectTitle,
  playVideo = true,
  embedSrc,
}) => {
  const deviceFrame = getDeviceFrame(frame);
  const embedShellRef = useRef(null);
  const [videoFailed, setVideoFailed] = useState(false);
  const [embedScale, setEmbedScale] = useState(0.3);
  const [embedOffset, setEmbedOffset] = useState({ x: 0, y: 0 });
  const [showEmbed, setShowEmbed] = useState(false);
  const showVideo = playVideo && Boolean(preview.video) && !videoFailed;
  const contentFit = preview.contentFit || deviceFrame.contentFit;
  const objectPosition = preview.objectPosition;
  const fallbackImage = preview.poster || preview.image;
  const mediaStyle = objectPosition ? { objectPosition } : undefined;
  const liveEmbedUrl = embedSrc || preview.embedUrl;
  const useLiveEmbed = Boolean(preview.embed && liveEmbedUrl && showEmbed);

  useEffect(() => {
    setVideoFailed(false);
  }, [preview.video]);

  useEffect(() => {
    if (!preview.embed || !liveEmbedUrl) return;

    const widthMq = window.matchMedia(EMBED_MIN_WIDTH_MQ);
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
  }, [preview.embed, liveEmbedUrl]);

  useEffect(() => {
    if (!useLiveEmbed || !embedShellRef.current) return;

    const el = embedShellRef.current;
    const embedWidth = preview.embedWidth ?? 1280;
    const embedHeight = preview.embedHeight ?? 800;

    const updateScale = () => {
      const scaleX = el.clientWidth / embedWidth;
      const scaleY = el.clientHeight / embedHeight;
      const scale = Math.max(scaleX, scaleY);
      const scaledWidth = embedWidth * scale;
      const scaledHeight = embedHeight * scale;

      setEmbedScale(scale);
      setEmbedOffset({
        x: (el.clientWidth - scaledWidth) / 2,
        y: 0,
      });
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(el);
    return () => observer.disconnect();
  }, [useLiveEmbed, preview.embedWidth, preview.embedHeight]);

  const renderScreenContent = () => {
    if (preview.empty) {
      return null;
    }

    if (showVideo) {
      const playbackRate = preview.playbackRate ?? 1;

      return (
        <video
          className="device-mockup-media"
          style={mediaStyle}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={fallbackImage || undefined}
          onLoadedMetadata={(event) => {
            event.currentTarget.playbackRate = playbackRate;
            event.currentTarget.play().catch(() => {});
          }}
          onError={() => setVideoFailed(true)}
        >
          <source src={preview.video} type="video/mp4" />
        </video>
      );
    }

    if (useLiveEmbed) {
      return (
        <div ref={embedShellRef} className="device-mockup-embed-shell">
          <iframe
            src={liveEmbedUrl}
            title={preview.alt || `${projectTitle} live preview`}
            className="device-mockup-embed"
            style={{
              width: preview.embedWidth ?? 1280,
              height: preview.embedHeight ?? 800,
              transform: `translate(${embedOffset.x}px, ${embedOffset.y}px) scale(${embedScale})`,
            }}
            loading="lazy"
            tabIndex={-1}
          />
        </div>
      );
    }

    if (fallbackImage) {
      return (
        <img
          src={fallbackImage}
          alt={preview.alt}
          className="device-mockup-media"
          style={mediaStyle}
          loading="lazy"
        />
      );
    }

    const placeholder = preview.placeholder || {
      label: projectTitle,
      hint: 'Preview coming soon',
    };

    return (
      <div className="device-mockup-placeholder" aria-hidden="true">
        <div className="device-mockup-placeholder-glow" />
        <p className="device-mockup-placeholder-title">{placeholder.label}</p>
        <p className="device-mockup-placeholder-hint">{placeholder.hint}</p>
      </div>
    );
  };

  const insetX = deviceFrame.screenInsetX ?? 0;
  const insetY = deviceFrame.screenInsetY ?? 0;
  const screenWidth = deviceFrame.screenWidth - insetX * 2;
  const screenHeight = deviceFrame.screenHeight - insetY * 2;
  const screenPixelWidth = screenWidth * deviceFrame.width;
  const screenPixelHeight = screenHeight * deviceFrame.height;
  const screenRadiusY =
    deviceFrame.screenRadius * (screenPixelWidth / screenPixelHeight);

  const screenStyle = {
    left: `${(deviceFrame.screenLeft + insetX) * 100}%`,
    top: `${(deviceFrame.screenTop + insetY) * 100}%`,
    width: `${screenWidth * 100}%`,
    height: `${screenHeight * 100}%`,
    borderRadius: `${deviceFrame.screenRadius * 100}% / ${screenRadiusY * 100}%`,
  };

  const hasScreenContent =
    !preview.empty &&
    (showVideo ||
      useLiveEmbed ||
      Boolean(fallbackImage) ||
      Boolean(preview.placeholder) ||
      (preview.embed && liveEmbedUrl));

  return (
    <div className={`device-mockup device-mockup--${frame}`}>
      <div className="device-mockup-inner">
        <div className="device-mockup-stage">
          {hasScreenContent && (
            <div className="device-mockup-screen" style={screenStyle}>
              <div
                className="device-mockup-screen-clip"
                data-fit={useLiveEmbed ? 'embed' : contentFit}
              >
                {renderScreenContent()}
              </div>
            </div>
          )}
          <img
            src={deviceFrame.src}
            alt={deviceFrame.alt}
            className="device-mockup-frame"
            loading="lazy"
            decoding="async"
            draggable={false}
          />
        </div>
      </div>
    </div>
  );
};

export default ProjectPreviewFrame;
