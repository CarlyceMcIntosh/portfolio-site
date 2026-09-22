import { useEffect } from 'react';
import { FiX } from 'react-icons/fi';

const ResumeModal = ({ onClose }) => {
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
      className="fixed inset-0 z-[110] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Resume preview"
    >
      <div
        className="relative flex h-[min(90vh,52rem)] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-accent-purple/25 bg-white shadow-2xl dark:border-accent-purple/30 dark:bg-site-surface"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-accent-purple/15 px-4 py-3 dark:border-accent-purple/20">
          <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-accent-purple-dark dark:text-accent-purple-light">
            Resume
          </h2>
          <button
            onClick={onClose}
            className="rounded-lg p-2 text-gray-500 transition-colors hover:bg-accent-purple/10 hover:text-accent-purple-dark dark:text-gray-400 dark:hover:bg-accent-purple/15 dark:hover:text-accent-purple-light"
            aria-label="Close resume"
          >
            <FiX className="h-5 w-5" />
          </button>
        </div>

        <iframe
          src="/Carlyce_McIntosh_Resume.pdf"
          title="Carlyce McIntosh Resume"
          className="h-full w-full flex-1 bg-white"
        />
      </div>
    </div>
  );
};

export default ResumeModal;
